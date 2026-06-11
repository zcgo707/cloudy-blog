module.exports = {
  apps: [{
    name: "cloudy-blog",
    script: "dist/boot.js",
    instances: 1,
    exec_mode: "fork",
    env: {
      NODE_ENV: "production",
      PORT: 3000,
      AUTH_SECRET: process.env.AUTH_SECRET || "change-me-in-production",
    },
    error_file: "./logs/err.log",
    out_file: "./logs/out.log",
    merge_logs: true,
    max_restarts: 10,
    restart_delay: 3000,
  }]
};
