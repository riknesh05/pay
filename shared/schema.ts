import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  note: text("note"),
  location: text("location"),
  recipient: text("recipient"), // Contact name or phone number
  paymentMethod: text("payment_method").default("wallet"), // wallet, qr, contact
  status: text("status").default("completed"), // completed, pending, offline
  syncStatus: text("sync_status").default("synced"), // synced, pending
  date: timestamp("date").notNull().default(sql`now()`),
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  date: true,
}).extend({
  location: z.string().optional(),
});

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;
