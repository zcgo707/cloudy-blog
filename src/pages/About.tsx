import { Github, Mail, Code2, BookOpen, Sparkles, Globe, Cpu } from "lucide-react";
import { Link } from "react-router";

const skills = [
  { name: "React / TypeScript", level: 90 },
  { name: "Node.js / Python", level: 85 },
  { name: "AI / LLM 应用开发", level: 80 },
  { name: "系统架构设计", level: 75 },
];

const projects = [
  { name: "Cloudy Studio", desc: "AI 驱动的个人工作台，集成双模对话与知识管理", tech: "React + Hono + SQLite" },
  { name: "Cloudy Blog", desc: "个人技术博客与作品展示站", tech: "React + Hono + SQLite" },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Profile */}
      <div className="glass rounded-3xl p-8 sm:p-10 mb-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,240,255,0.3) 0%, transparent 70%)" }} />
        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-[#00F0FF]/10 flex items-center justify-center neon-glow">
            <span className="text-3xl font-bold text-[#00F0FF]">H</span>
          </div>
          <h1 className="text-3xl font-bold text-[#E0E0E0] mb-2">林华</h1>
          <p className="text-[#9E9E9E] mb-4">独立开发者 / AI 爱好者</p>
          <div className="flex items-center justify-center gap-3">
            <a href="https://github.com/zcgo707" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl glass text-[#9E9E9E] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-all"><Github size={18} /></a>
            <a href="mailto:zcgo707@outlook.com" className="p-2.5 rounded-xl glass text-[#9E9E9E] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-all"><Mail size={18} /></a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bio */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-[#E0E0E0] mb-4 flex items-center gap-2"><Code2 size={18} className="text-[#00F0FF]" />关于我</h2>
          <p className="text-sm text-[#9E9E9E] leading-relaxed mb-3">
            热爱技术与创造的独立开发者。专注于 AI 应用开发、前端工程化和个人知识管理。
          </p>
          <p className="text-sm text-[#9E9E9E] leading-relaxed">
            这个博客是我的数字花园，记录学习历程、技术思考与项目复盘。
          </p>
        </div>

        {/* Skills */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-[#E0E0E0] mb-4 flex items-center gap-2"><Cpu size={18} className="text-[#00F0FF]" />技能</h2>
          <div className="space-y-3">
            {skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm mb-1"><span className="text-[#E0E0E0]">{s.name}</span><span className="text-[#9E9E9E] text-xs">{s.level}%</span></div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#00F0FF]/60 to-[#00F0FF] transition-all" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-[#E0E0E0] mb-4 flex items-center gap-2"><Sparkles size={18} className="text-[#00F0FF]" />项目作品</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div key={p.name} className="rounded-xl bg-white/[0.02] border border-white/5 p-5">
                <h3 className="text-base font-semibold text-[#00F0FF] mb-1.5">{p.name}</h3>
                <p className="text-sm text-[#9E9E9E] mb-2 leading-relaxed">{p.desc}</p>
                <p className="text-xs text-[#9E9E9E]/50">{p.tech}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
