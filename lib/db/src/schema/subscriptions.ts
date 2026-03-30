import { sql } from "drizzle-orm";
import { boolean, integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";
import { usersTable } from "./auth";

export const PLAN_VALUES = ["trial", "mahasiswa", "pro", "advance", "corporate"] as const;
export type Plan = (typeof PLAN_VALUES)[number];

export const PLAN_LABELS: Record<Plan, string> = {
  trial: "Trial (7 Hari)",
  mahasiswa: "Mahasiswa",
  pro: "Pro",
  advance: "Advance",
  corporate: "Corporate",
};

export const PLAN_AMOUNTS: Record<string, number> = {
  mahasiswa: 49000,
  pro: 99000,
  advance: 199000,
  corporate: 499000,
};

export const SUBSCRIPTION_STATUS_VALUES = [
  "trialing",
  "active",
  "past_due",
  "cancelled",
  "incomplete",
] as const;
export type SubscriptionStatus = (typeof SUBSCRIPTION_STATUS_VALUES)[number];

export const subscriptionsTable = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .unique()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  plan: varchar("plan", { enum: PLAN_VALUES }).notNull().default("trial"),
  status: varchar("status", { enum: SUBSCRIPTION_STATUS_VALUES }).notNull().default("trialing"),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id").unique(),
  stripePriceId: varchar("stripe_price_id"),
  trialEndsAt: timestamp("trial_ends_at", { withTimezone: true }),
  currentPeriodStart: timestamp("current_period_start", { withTimezone: true }),
  currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const PAYMENT_REQUEST_STATUS_VALUES = ["pending", "paid", "failed", "expired"] as const;

export const paymentRequestsTable = pgTable("payment_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  plan: varchar("plan", { enum: PLAN_VALUES }).notNull(),
  amount: integer("amount").notNull(),
  status: varchar("status", { enum: PAYMENT_REQUEST_STATUS_VALUES }).notNull().default("pending"),
  mayarPaymentId: varchar("mayar_payment_id").unique(),
  mayarPaymentLink: varchar("mayar_payment_link"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Subscription = typeof subscriptionsTable.$inferSelect;
export type InsertSubscription = typeof subscriptionsTable.$inferInsert;
export type PaymentRequest = typeof paymentRequestsTable.$inferSelect;
export type InsertPaymentRequest = typeof paymentRequestsTable.$inferInsert;
