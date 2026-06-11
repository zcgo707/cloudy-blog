/**
 * 全局对话状态 Store（模块级单例）
 *
 * 作用：让 messages / isStreaming 等状态跨越页面切换不丢失。
 * Chat 组件挂载时从 store 恢复，卸载时不销毁。
 * 无需额外依赖（zustand 等），纯模块变量 + 事件通知。
 */

import type { Message } from "../pages/Chat";

/* ---------- 类型 ---------- */
interface ChatStoreData {
  /** 当前会话 ID */
  sessionId: number | null;
  /** 当前会话的消息列表 */
  messages: Message[];
  /** 是否正在流式输出 */
  isStreaming: boolean;
  /** 当前使用的模型 */
  model: "local" | "deepseek-v4-pro" | "deepseek-v4-flash";
  /** PKM 引用上下文 */
  pkmContext: string;
}

type Listener = () => void;

/* ---------- Store 本体 ---------- */
const data: ChatStoreData = {
  sessionId: null,
  messages: [],
  isStreaming: false,
  model: "local",
  pkmContext: "",
};

const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((fn) => fn());
}

/** 更新部分属性并通知 */
function set(partial: Partial<ChatStoreData>) {
  Object.assign(data, partial);
  notify();
}

/* ---------- 公开 API ---------- */
export const chatStore = {
  /** 当前快照（组件在 effect/listener 中读取） */
  get snapshot(): Readonly<ChatStoreData> {
    return data;
  },

  /** 用于该 session 恢复到指定状态 */
  restore(sessionId: number | null, messages: Message[]) {
    data.messages = messages;
    data.sessionId = sessionId;
    data.isStreaming = false;
    notify();
  },

  /** 设置/清除会话 ID */
  setSessionId(id: number | null) {
    set({ sessionId: id });
  },

  /** 追加消息 */
  addMessage(msg: Message) {
    data.messages = [...data.messages, msg];
    notify();
  },

  /** 替换最后一条消息（用于流式更新 assistant 消息） */
  updateLastMessage(updater: (msg: Message) => Message) {
    const msgs = data.messages;
    if (msgs.length === 0) return;
    const last = msgs[msgs.length - 1];
    data.messages = [...msgs.slice(0, -1), updater(last)];
    notify();
  },

  /** 清空当前会话消息 */
  clearMessages() {
    set({ messages: [], isStreaming: false });
  },

  /** 设置流式状态 */
  setStreaming(v: boolean) {
    set({ isStreaming: v });
  },

  /** 设置模型 */
  setModel(m: "local" | "deepseek") {
    set({ model: m });
  },

  /** 设置 PKM 上下文 */
  setPkmContext(ctx: string) {
    set({ pkmContext: ctx });
  },

  /** 订阅变更 */
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /** 强制通知 */
  notify,
};
