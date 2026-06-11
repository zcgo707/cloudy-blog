import { createRouter } from "./middleware";
import { blogRouter } from "./routers/blog";
import { authRouter } from "./routers/auth";

export const appRouter = createRouter({
  blog: blogRouter,
  auth: authRouter,
});

export type AppRouter = typeof appRouter;
