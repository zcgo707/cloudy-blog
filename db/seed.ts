import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

const client = new Database("./data/db.sqlite");
const db = drizzle(client, { schema });

async function seed() {
  console.log("Seeding database...");

  const blogPosts = [
    {
      title: "你好，Cloudy Blog",
      slug: "hello-cloudy-blog",
      content: "## 欢迎！\n\n这是我的个人技术博客。\n\n这里我会分享技术文章、项目经验和学习心得。",
      excerpt: "个人技术博客的第一篇文章",
      tags: JSON.stringify(["博客", "随笔"]),
      status: "published" as const,
    },
  ];

  for (const post of blogPosts) {
    db.insert(schema.blogPosts).values(post).run();
  }

  console.log("Seed completed!");
}

seed().catch(console.error);
