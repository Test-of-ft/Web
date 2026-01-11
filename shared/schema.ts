import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

export const ranks = pgTable("ranks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  price: integer("price").notNull(), // in INR
  perks: jsonb("perks").$type<string[]>().notNull(),
  kitName: text("kit_name").notNull(),
  vaults: integer("vaults").notNull(),
  description: text("description"),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  gamertag: text("gamertag").notNull(),
  rankId: integer("rank_id").notNull(),
  amount: integer("amount").notNull(),
  upiTransactionId: text("upi_transaction_id").notNull(),
  status: text("status", { enum: ["pending", "approved", "rejected"] }).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRankSchema = createInsertSchema(ranks).omit({ id: true });
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, createdAt: true, status: true });

export type Rank = typeof ranks.$inferSelect;
export type InsertRank = z.infer<typeof insertRankSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

export type TransactionWithRank = Transaction & { rank: Rank };
