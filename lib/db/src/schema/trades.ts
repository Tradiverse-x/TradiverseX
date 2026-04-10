import { pgTable, text, real, integer, timestamp } from "drizzle-orm/pg-core";

export const trades = pgTable("trades", {
  id:         text("id").primaryKey(),
  userEmail:  text("user_email").notNull(),
  date:       text("date").notNull(),
  instrument: text("instrument").notNull(),
  direction:  text("direction").notNull(),
  entry:      real("entry").notNull(),
  exit:       real("exit").notNull(),
  contracts:  integer("contracts").notNull(),
  pnl:        real("pnl").notNull(),
  notes:      text("notes").notNull().default(""),
  createdAt:  timestamp("created_at").defaultNow().notNull(),
});

export type Trade    = typeof trades.$inferSelect;
export type NewTrade = typeof trades.$inferInsert;
