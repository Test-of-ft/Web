import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { ranks } from "@shared/schema"; // For seeding
import { db } from "./db"; // For seeding

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // === RANKS API ===
  app.get(api.ranks.list.path, async (req, res) => {
    const ranks = await storage.getRanks();
    res.json(ranks);
  });

  app.get(api.ranks.get.path, async (req, res) => {
    const rank = await storage.getRank(Number(req.params.id));
    if (!rank) {
      return res.status(404).json({ message: "Rank not found" });
    }
    res.json(rank);
  });

  app.post(api.ranks.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.ranks.create.input.parse(req.body);
      const rank = await storage.createRank(input);
      res.status(201).json(rank);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      throw err;
    }
  });

  app.delete(api.ranks.delete.path, isAuthenticated, async (req, res) => {
    await storage.deleteRank(Number(req.params.id));
    res.status(204).end();
  });

  // === TRANSACTIONS API ===
  app.post(api.transactions.create.path, async (req, res) => {
    try {
      const input = api.transactions.create.input.parse(req.body);
      const transaction = await storage.createTransaction(input);
      res.status(201).json(transaction);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      throw err;
    }
  });

  app.get(api.transactions.list.path, isAuthenticated, async (req, res) => {
    const transactions = await storage.getTransactions();
    res.json(transactions);
  });

  app.patch(api.transactions.approve.path, isAuthenticated, async (req, res) => {
    const transaction = await storage.getTransaction(Number(req.params.id));
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    const updated = await storage.updateTransactionStatus(Number(req.params.id), "approved");
    res.json(updated);
  });

  app.patch(api.transactions.reject.path, isAuthenticated, async (req, res) => {
    const transaction = await storage.getTransaction(Number(req.params.id));
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    const updated = await storage.updateTransactionStatus(Number(req.params.id), "rejected");
    res.json(updated);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingRanks = await storage.getRanks();
  if (existingRanks.length === 0) {
    console.log("Seeding ranks...");
    await storage.createRank({
      name: "Noble",
      price: 70,
      perks: [
        "Change weather in island",
        "Use nick in setting",
        "Use hide in settings",
        "Use /fly",
        "Use /emoji",
        "Use 4 vaults",
        "Claim Noble kit"
      ],
      kitName: "noble",
      vaults: 4,
      description: "Basic rank with essential perks."
    });
    await storage.createRank({
      name: "Rich",
      price: 150,
      perks: [
        "Change weather in island",
        "Change nick in settings",
        "Change hide in settings",
        "Use /fly",
        "Use perks in settings",
        "Use /emoji",
        "Use size in settings",
        "Use 8 vaults",
        "Claim Rich kit"
      ],
      kitName: "rich",
      vaults: 8,
      description: "Advanced rank with more perks."
    });
    await storage.createRank({
      name: "Supreme",
      price: 200,
      perks: [
        "Change weather in island",
        "Change nick in settings",
        "Change hide in settings",
        "Use /fly",
        "Use perks in settings",
        "Use /emoji",
        "Use size in settings",
        "Use 12 vaults",
        "Claim Supreme kit",
        "Use /pet",
        "Get bank loan"
      ],
      kitName: "supreme",
      vaults: 12,
      description: "Ultimate rank with all perks."
    });
    console.log("Ranks seeded!");
  }
}
