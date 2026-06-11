import type { Hono } from "hono";
import { serveStatic } from "hono/serve-static";

export function serveStaticFiles(app: Hono) {
  // SPA routing - serve index.html for non-API routes
  app.use("*", serveStatic({ root: "./dist/public/" }));
  app.use("*", serveStatic({ path: "./dist/public/index.html" }));
}
