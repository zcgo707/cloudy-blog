import { useState } from "react";
import { Link } from "react-router";
import { trpc } from "../providers/trpc";
import { Search, Tag, Calendar, ArrowRight, BookOpen } from "lucide-react";

export default function Blog() {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | undefined>();
  
  const { data: posts } = trpc.blog.list.useQuery(
    search || selectedTag
      ? { search: search || undefined, tag: selectedTag, status: "published", limit: 50 }
      : { status: "published", limit: 50 }
  );
  const { data: tags } = trpc.blog.tags.useQuery();

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-[#E0E0E0] mb-2">技术博客</h1>
        <p className="text-[#9E9E9E]">记录学习历程、项目复盘与技术思考</p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass max-w-md">
          <Search size={16} className="text-[#9E9E9E]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索文章..." className="bg-transparent text-sm text-[#E0E0E0] placeholder-[#9E9E9E]/50 outline-none w-full" />
        </div>
      </div>

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button onClick={() => setSelectedTag(undefined)}
            className={`px-3 py-1.5 rounded-full text-xs transition-all ${!selectedTag ? "bg-[#00F0FF]/10 text-[#00F0FF]" : "glass text-[#9E9E9E] hover:text-[#E0E0E0]"}`}>全部</button>
          {tags.map((t) => (
            <button key={t.name} onClick={() => setSelectedTag(selectedTag === t.name ? undefined : t.name)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all flex items-center gap-1 ${selectedTag === t.name ? "bg-[#00F0FF]/10 text-[#00F0FF]" : "glass text-[#9E9E9E] hover:text-[#E0E0E0]"}`}>
              <Tag size={10} />{t.name}<span className="text-[10px] opacity-50">({t.count})</span>
            </button>
          ))}
        </div>
      )}

      {/* Posts */}
      {posts?.length ? (
        <div className="space-y-4">
          {posts.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`}
              className="glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:bg-white/[0.06] hover:border-[#00F0FF]/20 group">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {Array.isArray(post.tags) && post.tags.slice(0, 4).map((t: string) => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF]/70">{t}</span>
                  ))}
                </div>
                <h3 className="text-lg font-semibold text-[#E0E0E0] group-hover:text-[#00F0FF] transition-colors line-clamp-1 mb-1">{post.title}</h3>
                <p className="text-sm text-[#9E9E9E] line-clamp-2 leading-relaxed">{post.excerpt || post.content.slice(0, 160)}...</p>
                <span className="inline-flex items-center gap-1 mt-2 text-xs text-[#9E9E9E]/50">
                  <Calendar size={12} />{new Date(post.createdAt).toLocaleDateString("zh-CN")}
                </span>
              </div>
              <ArrowRight size={18} className="text-[#9E9E9E] group-hover:text-[#00F0FF] group-hover:translate-x-1 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <BookOpen size={48} className="mx-auto mb-4 text-[#9E9E9E]/20" />
          <p className="text-[#9E9E9E]">暂无文章</p>
        </div>
      )}
    </div>
  );
}
