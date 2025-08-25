import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Get all bounties
 */
export const getBounty = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("bounties").collect();
  },
});

/**
 * Create a new bounty
 */
export const createBounty = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("bounties", args);
  },
});
