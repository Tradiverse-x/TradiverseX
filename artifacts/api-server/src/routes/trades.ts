import { Router } from "express";
import { db, trades } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase().trim();
    const rows = await db.select().from(trades).where(eq(trades.userEmail, email));
    res.json(rows);
  } catch {
    res.status(500).json({ error: "Failed to load trades." });
  }
});

router.post("/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase().trim();
    const { id, date, instrument, direction, entry, exit, contracts, pnl, notes } = req.body;
    if (!id || !date || !instrument || !direction) {
      res.status(400).json({ error: "Missing required fields." }); return;
    }
    const [row] = await db.insert(trades).values({
      id, userEmail: email, date, instrument, direction, entry, exit, contracts, pnl, notes: notes ?? "",
    }).returning();
    res.status(201).json(row);
  } catch {
    res.status(500).json({ error: "Failed to save trade." });
  }
});

router.delete("/:email/:id", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email).toLowerCase().trim();
    const { id } = req.params;
    await db.delete(trades).where(and(eq(trades.userEmail, email), eq(trades.id, id)));
    res.status(204).end();
  } catch {
    res.status(500).json({ error: "Failed to delete trade." });
  }
});

export default router;
