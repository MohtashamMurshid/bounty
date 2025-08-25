import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,

  bounties: defineTable({
    title: v.string(),
    description: v.string(),
    createdBy: v.id("users"),
    assignedTo: v.optional(v.id("users")),
    status: v.union(
      v.literal("open"),
      v.literal("in-progress"),
      v.literal("completed"),
    ),
    category: v.string(),
    location: v.string(),
    reward: v.number(),
    images: v.array(v.string()),
  }),
});
