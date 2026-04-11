import { pgTable, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  email:              text("email").primaryKey(),
  name:               text("name").notNull(),
  password:           text("password").notNull(),
  isPremium:          boolean("is_premium").notNull().default(false),
  hasProTools:        boolean("has_pro_tools").notNull().default(false),
  googleId:           text("google_id"),
  picture:            text("picture"),
  createdAt:          timestamp("created_at").defaultNow().notNull(),
  referralCode:       text("referral_code").unique(),
  referredBy:         text("referred_by"),
  premiumExpiresAt:   timestamp("premium_expires_at"),
  tourDone:           boolean("tour_done").notNull().default(false),
});

export type User    = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
