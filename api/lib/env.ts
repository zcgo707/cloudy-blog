import "dotenv/config";

export const env = {
  appId: process.env.APP_ID || "cloudy-blog",
  appSecret: process.env.APP_SECRET || "change-me-in-production",
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: process.env.DATABASE_URL || "",
};
