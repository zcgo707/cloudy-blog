import { z } from "zod";
import { eq } from "drizzle-orm";
import { createRouter, publicProcedure, protectedProcedure } from "../middleware";
import { getDb } from "../queries/connection";
import { users } from "../../db/schema";
import { signToken, hashPassword, verifyToken } from "../auth";

export const authRouter = createRouter({
  // 登录
  login: publicProcedure
    .input(z.object({ username: z.string().min(1), password: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const user = await db.select().from(users).where(eq(users.username, input.username)).limit(1);
      
      if (!user.length || user[0].passwordHash !== hashPassword(input.password)) {
        throw new Error("用户名或密码错误");
      }

      const token = signToken({ userId: user[0].id, username: user[0].username });
      return {
        token,
        user: { id: user[0].id, username: user[0].username, displayName: user[0].displayName },
      };
    }),

  // 验证 token
  me: protectedProcedure.query(async ({ ctx }) => {
    return ctx.user;
  }),

  // 初始化管理员（仅在无用户时可用）
  setup: publicProcedure
    .input(z.object({ username: z.string().min(3), password: z.string().min(6) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db.select().from(users).limit(1);
      if (existing.length > 0) {
        throw new Error("已有管理员账户，无法重复创建");
      }
      const result = await db.insert(users).values({
        username: input.username,
        passwordHash: hashPassword(input.password),
        displayName: input.username,
      }).returning();
      return { success: true, user: result[0] };
    }),
});
