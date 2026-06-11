# Cloudy Studio ☁️

> 个人 AI 工作台 — AI 对话、知识管理、技术博客

由林华（HaxiLin）独立开发的全栈 Web 应用，集成了双模 AI 对话（本地 llama.cpp + 云端 DeepSeek）、RAG 知识库检索、Markdown 博客系统，以及可编辑的 AI 助手记忆系统。

![Tech Stack](https://img.shields.io/badge/Stack-React_%7C_Hono_%7C_tRPC_%7C_SQLite_%7C_llama.cpp-00f0ff)

---

## ✨ 功能

| 功能 | 说明 |
|------|------|
| **💬 AI 对话** | 支持 llama.cpp（本地）和 DeepSeek（云端）双模型，同一次对话内无缝切换 |
| **🧠 记忆系统** | 在设置页面编辑 Cloudy 的自我认知，自定义 AI 助手的个性和背景 |
| **📚 RAG 知识库** | 上传文档（Markdown/PDF/DOCX），AI 对话时自动检索相关内容 |
| **📝 技术博客** | 内置 Markdown 博客，支持标签筛选、全文搜索 |
| **🔌 开放 API** | 基于 tRPC 的类型安全 API，前端可无缝消费 |

---

## 🚀 快速开始

### 环境要求

- Node.js ≥ 20
- Python ≥ 3.10（用于 llama.cpp 管理）
- 可选：conda 环境 `cloudy`（含 `llama-cpp-python`）

### 安装

```bash
git clone https://github.com/zcgo707/cloudy-studio.git
cd cloudy-studio

# 安装前端/后端依赖
npm install

# 复制环境变量模板
cp .env.example .env
# 编辑 .env 填入 DeepSeek API Key 等配置

# 启动开发服务器
npm run dev
```

### 启动本地 AI 模型（可选）

```bash
# 确保 conda 环境中有 llama-cpp-python
conda activate cloudy

# 通过 Web 界面启动
# 访问 Settings → 本地 AI → 点击「启动」

# 或命令行启动
python3 llama_manager.py start
```

### 配置 DeepSeek（可选）

1. 在 [platform.deepseek.com](https://platform.deepseek.com) 获取 API Key
2. 填入 `.env` 的 `DEEPSEEK_API_KEY`
3. 或在 Settings 页面直接配置

---

## 🏗 架构

```
┌──────────────────────────────────────┐
│             Frontend                  │
│   React 19 + TypeScript + Tailwind   │
│         tRPC React Query             │
└──────────┬───────────────────────────┘
           │ tRPC (GET/POST/SSE)
┌──────────▼───────────────────────────┐
│          API Server                   │
│   Vite + Hono + @trpc/server         │
│                                       │
│   ┌──────────┐  ┌──────────────────┐  │
│   │  SQLite   │  │   ChromaDB       │  │
│   │  Drizzle  │  │   (RAG 向量库)    │  │
│   └──────────┘  └──────────────────┘  │
└──────────┬───────────────────────────┘
           │
┌──────────▼──────────┐  ┌───────────┐
│   llama.cpp Server  │  │ DeepSeek  │
│    (localhost:8080)  │  │   API     │
│   Qwen2.5-1.5B-Q4_K_M  │  │ 云端推理   │
└─────────────────────┘  └───────────┘
```

### 核心依赖

| 技术 | 用途 |
|------|------|
| [React 19](https://react.dev) | 前端 UI 框架 |
| [Hono](https://hono.dev) | 后端 API 服务 |
| [tRPC](https://trpc.io) | 全栈类型安全通信 |
| [Drizzle ORM](https://orm.drizzle.team) | 数据库操作 |
| [SQLite](https://sqlite.org) | 关系型数据库 |
| [ChromaDB](https://www.trychroma.com) | 向量数据库（RAG） |
| [llama.cpp](https://github.com/ggerganov/llama.cpp) | 本地 AI 推理 |
| [Superjson](https://github.com/blitz-js/superjson) | JSON + Date 序列化 |

---

## 📁 项目结构

```
cloudy-studio/
├── api/                    # 后端 tRPC 路由 & 服务
│   ├── routers/            # 业务路由（ai, blog, pkm, upload）
│   ├── services/           # AI 客户端（llama, deepseek, rag）
│   ├── queries/            # 数据库查询
│   └── lib/                # 工具函数
├── db/                     # 数据库 Schema & 迁移
│   ├── schema.ts           # Drizzle 表定义
│   └── migrations/         # SQL 迁移文件
├── src/                    # 前端 React 应用
│   ├── pages/              # 页面组件
│   ├── components/         # UI 组件
│   ├── providers/          # tRPC / React Query Provider
│   └── lib/                # 前端工具 & Store
├── data/                   # 运行时数据（gitignore）
│   ├── db.sqlite           # SQLite 数据库
│   └── uploads/            # 上传文件
├── public/                 # 静态资源
├── .env.example            # 环境变量模板
├── llama_manager.py        # llama.cpp 进程管理脚本
├── wsl_launcher.py         # WSL 快捷启动脚本
└── vite.config.ts          # Vite 配置
```

---

## 🔒 安全

- `.env` 已在 `.gitignore` 中，不会提交到仓库
- DeepSeek API Key 等敏感信息仅存储在本地 `.env` 或手动输入
- 数据库文件 (`data/db.sqlite`) 不纳入版本控制
- 使用 `.env.example` 作为配置模板

---

## 📝 博客模板

如需让 AI 自动生成符合本站格式的博文，可参考 [`data/blog-template.md`](./data/blog-template.md) 作为写作规范。

---

## 📄 许可

MIT © 2025 林华 (HaxiLin)
