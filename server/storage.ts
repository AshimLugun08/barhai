import { db } from "./db";
import { users, busRegistrations, contactMessages, type User, type InsertUser, type InsertBusRegistration, type BusRegistration, type InsertContactMessage, type ContactMessage } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Bus Registrations
  createBusRegistration(registration: InsertBusRegistration): Promise<BusRegistration>;
  getBusRegistrations(): Promise<BusRegistration[]>;
  getBusRegistrationsByOwner(ownerName: string): Promise<BusRegistration[]>; // Simplified for MVP

  // Contact
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createBusRegistration(registration: InsertBusRegistration): Promise<BusRegistration> {
    const [reg] = await db.insert(busRegistrations).values(registration).returning();
    return reg;
  }

  async getBusRegistrations(): Promise<BusRegistration[]> {
    return await db.select().from(busRegistrations);
  }

  async getBusRegistrationsByOwner(ownerName: string): Promise<BusRegistration[]> {
    return await db.select().from(busRegistrations).where(eq(busRegistrations.ownerName, ownerName));
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [msg] = await db.insert(contactMessages).values(message).returning();
    return msg;
  }
}

class InMemoryStorage implements IStorage {
  private users: User[] = [];
  private busRegs: BusRegistration[] = [];
  private contacts: ContactMessage[] = [];
  private nextId = 1;

  async getUser(id: number): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find((u) => u.username === username);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = { id: this.nextId++, ...user } as User;
    this.users.push(newUser);
    return newUser;
  }

  async createBusRegistration(registration: InsertBusRegistration): Promise<BusRegistration> {
    const reg: BusRegistration = { id: this.nextId++, ...registration } as BusRegistration;
    this.busRegs.push(reg);
    return reg;
  }

  async getBusRegistrations(): Promise<BusRegistration[]> {
    return this.busRegs;
  }

  async getBusRegistrationsByOwner(ownerName: string): Promise<BusRegistration[]> {
    return this.busRegs.filter((r) => r.ownerName === ownerName);
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const msg: ContactMessage = { id: this.nextId++, ...message } as ContactMessage;
    this.contacts.push(msg);
    return msg;
  }
}

export const storage = db ? new DatabaseStorage() : new InMemoryStorage();
