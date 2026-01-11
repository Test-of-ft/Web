import { users, ranks, transactions, type User, type InsertUser, type Rank, type InsertRank, type Transaction, type InsertTransaction } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Auth methods (reusing auth storage logic or implementing here)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Rank methods
  getRanks(): Promise<Rank[]>;
  getRank(id: number): Promise<Rank | undefined>;
  createRank(rank: InsertRank): Promise<Rank>;
  deleteRank(id: number): Promise<void>;

  // Transaction methods
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactions(): Promise<(Transaction & { rankName: string })[]>;
  getTransaction(id: number): Promise<Transaction | undefined>;
  updateTransactionStatus(id: number, status: "approved" | "rejected"): Promise<Transaction>;
}

export class DatabaseStorage implements IStorage {
  // Auth methods implementation (simple wrappers or direct DB calls)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    // Note: Replit Auth users don't have a username field by default, they have email/names.
    // The `users` table from shared/models/auth.ts has email.
    // We might not need this method if we rely on Replit Auth.
    // But for compatibility with existing interfaces:
    return undefined; 
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // This is handled by Replit Auth integration usually
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Rank methods
  async getRanks(): Promise<Rank[]> {
    return await db.select().from(ranks).orderBy(ranks.price);
  }

  async getRank(id: number): Promise<Rank | undefined> {
    const [rank] = await db.select().from(ranks).where(eq(ranks.id, id));
    return rank;
  }

  async createRank(insertRank: InsertRank): Promise<Rank> {
    const [rank] = await db.insert(ranks).values(insertRank).returning();
    return rank;
  }

  async deleteRank(id: number): Promise<void> {
    await db.delete(ranks).where(eq(ranks.id, id));
  }

  // Transaction methods
  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(insertTransaction).returning();
    return transaction;
  }

  async getTransactions(): Promise<(Transaction & { rankName: string })[]> {
    // Join with ranks to get rank name
    const result = await db
      .select({
        ...transactions,
        rankName: ranks.name,
      })
      .from(transactions)
      .innerJoin(ranks, eq(transactions.rankId, ranks.id))
      .orderBy(desc(transactions.createdAt));
    return result;
  }

  async getTransaction(id: number): Promise<Transaction | undefined> {
    const [transaction] = await db.select().from(transactions).where(eq(transactions.id, id));
    return transaction;
  }

  async updateTransactionStatus(id: number, status: "approved" | "rejected"): Promise<Transaction> {
    const [transaction] = await db
      .update(transactions)
      .set({ status })
      .where(eq(transactions.id, id))
      .returning();
    return transaction;
  }
}

export const storage = new DatabaseStorage();
