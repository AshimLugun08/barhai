import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(), // Phone for owner, Email for admin
  password: text("password").notNull(),
  role: text("role", { enum: ["admin", "bus_owner", "student"] }).notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const busRegistrations = pgTable("bus_registrations", {
  id: serial("id").primaryKey(),
  ownerName: text("owner_name").notNull(),
  mobileNumber: text("mobile_number").notNull(),
  busNumber: text("bus_number").notNull(),
  routeInfo: text("route_info").notNull(),
  status: text("status", { enum: ["pending", "approved", "rejected"] }).default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertBusRegistrationSchema = createInsertSchema(busRegistrations).omit({ id: true, createdAt: true, status: true });
export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type BusRegistration = typeof busRegistrations.$inferSelect;
export type InsertBusRegistration = z.infer<typeof insertBusRegistrationSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;

export type CreateUserRequest = InsertUser;
export type LoginRequest = { username: string; password?: string; otp?: string; type: "admin" | "bus_owner" };
