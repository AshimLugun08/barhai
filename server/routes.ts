import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import { users } from "@shared/schema";
import { db } from "./db";

declare module "express-session" {
  interface SessionData {
    userId: number;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session setup
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "bargahi_secret",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
      },
    })
  );

  // Auth Routes
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const { username, password, otp, type } = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByUsername(username);

      if (!user || user.role !== type) {
        // For MVP, if user doesn't exist, we might want to auto-create for bus owners? 
        // Or just fail. Let's fail for now, require registration.
        // Wait, specification says: Bus Owner Login -> Mobile + OTP.
        // Admin -> Email + Password.
        
        // Mock OTP check for Bus Owner
        if (type === "bus_owner") {
            // In a real app, we'd check OTP here. 
            // For MVP, we'll accept any OTP '1234' or auto-login if user exists.
            // If user DOES NOT exist, maybe auto-register?
            // Let's stick to standard flow: Register first.
            return res.status(401).json({ message: "Invalid credentials or user not found" });
        }
        
        // Admin password check (simple for MVP)
        if (type === "admin") {
            return res.status(401).json({ message: "Invalid credentials" });
        }
      }

      // Verify password/OTP
      if (type === "admin") {
        if (user!.password !== password) {
             return res.status(401).json({ message: "Invalid password" });
        }
      } else if (type === "bus_owner") {
        // Mock OTP validation
        if (otp !== "1234") {
             return res.status(401).json({ message: "Invalid OTP (use 1234)" });
        }
      }

      req.session.userId = user!.id;
      res.json(user);
    } catch (err) {
       res.status(400).json({ message: "Login failed" });
    }
  });

  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      
      // Check if user exists
      const existing = await storage.getUserByUsername(input.username);
      if (existing) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await storage.createUser(input);
      req.session.userId = user.id;
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy(() => {
      res.sendStatus(200);
    });
  });

  app.get(api.auth.me.path, async (req, res) => {
    if (!req.session.userId) {
      return res.json(null);
    }
    const user = await storage.getUser(req.session.userId);
    res.json(user || null);
  });

  // Bus Registration Routes
  app.post(api.busRegistrations.create.path, async (req, res) => {
    try {
      const input = api.busRegistrations.create.input.parse(req.body);
      const reg = await storage.createBusRegistration(input);
      res.status(201).json(reg);
    } catch (err) {
      if (err instanceof z.ZodError) {
          return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create registration" });
    }
  });

  app.get(api.busRegistrations.list.path, async (req, res) => {
    const regs = await storage.getBusRegistrations();
    res.json(regs);
  });

  // Contact Route
  app.post(api.contact.create.path, async (req, res) => {
     try {
       const input = api.contact.create.input.parse(req.body);
       const msg = await storage.createContactMessage(input);
       res.status(201).json(msg);
     } catch (err) {
       res.status(400).json({ message: "Failed to send message" });
     }
  });

  // Seed Admin User if not exists
  const admin = await storage.getUserByUsername("admin@bargahi.com");
  if (!admin) {
    await storage.createUser({
      username: "admin@bargahi.com",
      password: "admin123", // Default admin password
      role: "admin",
      name: "Super Admin"
    });
    console.log("Seeded admin user");
  }

  return httpServer;
}
