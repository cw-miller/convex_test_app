import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
  notes: defineTable({
    userId: v.id("users"),
    title: v.string(),
    body: v.string(),
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),
});
