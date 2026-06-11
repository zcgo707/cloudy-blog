import { z } from "zod";
import { eq, desc, like, or, and } from "drizzle-orm";
import { createRouter, publicProcedure, protectedProcedure } from "../middleware";
import { getDb } from "../queries/connection";
import { blogPosts } from "../../db/schema";

export const blogRouter = createRouter({
  // 公开查询
  list: publicProcedure
    .input(
      z.object({
        tag: z.string().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
        search: z.string().optional(),
        limit: z.number().default(20),
        offset: z.number().default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];
      if (input?.status) conditions.push(eq(blogPosts.status, input.status));
      else conditions.push(eq(blogPosts.status, "published"));
      if (input?.tag) conditions.push(like(blogPosts.tags, `%${input.tag}%`));
      if (input?.search) {
        const pattern = `%${input.search}%`;
        conditions.push(or(like(blogPosts.title, pattern), like(blogPosts.content, pattern)));
      }
      const query = conditions.length > 0
        ? db.select().from(blogPosts).where(and(...conditions)).orderBy(desc(blogPosts.createdAt)).limit(input?.limit || 20).offset(input?.offset || 0)
        : db.select().from(blogPosts).where(eq(blogPosts.status, "published")).orderBy(desc(blogPosts.createdAt)).limit(input?.limit || 20).offset(input?.offset || 0);
      return query;
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const results = await db.select().from(blogPosts).where(eq(blogPosts.slug, input.slug));
      return results[0] || null;
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const results = await db.select().from(blogPosts).where(eq(blogPosts.id, input.id));
      return results[0] || null;
    }),

  tags: publicProcedure.query(async () => {
    const db = getDb();
    const posts = await db.select({ tags: blogPosts.tags }).from(blogPosts);
    const tagCount: Record<string, number> = {};
    for (const post of posts) {
      if (Array.isArray(post.tags)) {
        for (const tag of post.tags) {
          tagCount[tag] = (tagCount[tag] || 0) + 1;
        }
      }
    }
    return Object.entries(tagCount).map(([name, count]) => ({ name, count }));
  }),

  // 需要登录的操作
  create: protectedProcedure
    .input(z.object({
      title: z.string().min(1),
      slug: z.string().min(1),
      content: z.string().min(1),
      excerpt: z.string().optional(),
      tags: z.array(z.string()).optional(),
      coverImage: z.string().optional(),
      status: z.enum(["draft", "published", "archived"]).default("draft"),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(blogPosts).values({ ...input, tags: input.tags || [] }).returning();
      return result[0];
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      slug: z.string().optional(),
      content: z.string().optional(),
      excerpt: z.string().optional(),
      tags: z.array(z.string()).optional(),
      status: z.enum(["draft", "published", "archived"]).optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(blogPosts).set(data).where(eq(blogPosts.id, id));
      return { success: true };
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(blogPosts).where(eq(blogPosts.id, input.id));
      return { success: true };
    }),
});
