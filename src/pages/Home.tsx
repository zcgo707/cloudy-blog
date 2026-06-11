import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { trpc } from "../providers/trpc";
import { ArrowRight, BookOpen, Github, Mail, Globe, Code2, Sparkles } from "lucide-react";

/* ========== Particle Background ========== */
function ParticleBg() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    let particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }> = [];
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    for (let i = 0; i < 40; i++) particles.push({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1, alpha: Math.random() * 0.3 + 0.1,
    });
    let id: number;
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = c.width; if (p.x > c.width) p.x = 0;
        if (p.y < 0) p.y = c.height; if (p.y > c.height) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
        ctx.fill();
      }
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ========== Hero ========== */
function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden" onMouseMove={(e) => setMouse({ x: (e.clientX / window.innerWidth - 0.5) * 10, y: (e.clientY / window.innerHeight - 0.5) * 10 })}>
      <ParticleBg />
      <div className="relative z-10 text-center px-6" style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)`, transition: "transform 0.3s ease-out" }}>
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#00F0FF]/10 flex items-center justify-center neon-glow">
            <span className="text-4xl font-bold text-[#00F0FF] neon-text">C</span>
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
          <span className="text-[#E0E0E0]">Cloudy</span>{" "}
          <span className="neon-text text-[#00F0FF]">Blog</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#9E9E9E] mb-8 max-w-xl mx-auto leading-relaxed">
          记录技术思考，分享项目经验
          <br />
          <span className="text-sm">独立开发者 / AI 爱好者</span>
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/blog" className="group inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] font-medium hover:bg-[#00F0FF]/20 transition-all animate-pulse-glow">
            <BookOpen size={18} />
            浏览博客
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass text-[#E0E0E0] font-medium hover:bg-white/5 transition-colors">
            <Code2 size={18} />
            关于我
          </Link>
        </div>
        {/* Social Links */}
        <div className="flex justify-center gap-4 mt-8">
          <a href="https://github.com/zcgo707" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl glass text-[#9E9E9E] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-all">
            <Github size={20} />
          </a>
          <a href="mailto:zcgo707@outlook.com" className="p-3 rounded-xl glass text-[#9E9E9E] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-all">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ========== Blog Preview ========== */
function BlogPreview() {
  const { data: posts } = trpc.blog.list.useQuery({ limit: 3, status: "published" });
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-[#E0E0E0] mb-1">最新文章</h2>
            <p className="text-sm text-[#9E9E9E]">技术思考与经验分享</p>
          </div>
          <Link to="/blog" className="flex items-center gap-1.5 text-sm text-[#00F0FF] hover:underline">
            全部文章 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts?.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`}
              className="group glass rounded-2xl p-6 transition-all hover:bg-white/[0.06] hover:border-[#00F0FF]/20 hover:-translate-y-1">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {Array.isArray(post.tags) && post.tags.slice(0, 3).map((t: string) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF]/70">{t}</span>
                ))}
              </div>
              <h3 className="text-base font-semibold text-[#E0E0E0] mb-2 group-hover:text-[#00F0FF] transition-colors line-clamp-2">{post.title}</h3>
              <p className="text-xs text-[#9E9E9E] line-clamp-3 mb-3 leading-relaxed">{post.excerpt || post.content.slice(0, 100)}...</p>
              <span className="text-[10px] text-[#9E9E9E]/50">{new Date(post.createdAt).toLocaleDateString("zh-CN")}</span>
            </Link>
          ))}
          {!posts?.length && (
            <div className="col-span-3 text-center py-12 text-[#9E9E9E]/50">
              <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">暂无文章</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ========== Features ========== */
function Features() {
  const features = [
    { icon: BookOpen, title: "技术博客", desc: "记录学习历程、项目复盘与技术思考", link: "/blog" },
    { icon: Code2, title: "项目作品", desc: "独立开发的开源项目与技术实践", link: "/about" },
    { icon: Sparkles, title: "AI 驱动", desc: "由 Cloudy AI 辅助创作与知识管理", link: "/about" },
  ];
  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        {features.map((f) => (
          <Link key={f.title} to={f.link}
            className="group glass rounded-2xl p-6 text-center transition-all hover:bg-white/[0.06] hover:border-[#00F0FF]/20 hover:-translate-y-1">
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#00F0FF]/10 flex items-center justify-center group-hover:bg-[#00F0FF]/20 transition-colors">
              <f.icon size={24} className="text-[#00F0FF]" />
            </div>
            <h3 className="text-base font-semibold text-[#E0E0E0] mb-1.5">{f.title}</h3>
            <p className="text-xs text-[#9E9E9E] leading-relaxed">{f.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ========== Home Page ========== */
export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <BlogPreview />
    </div>
  );
}
