import { useParams, Link } from "react-router";
import { trpc } from "../providers/trpc";
import { ArrowLeft, Calendar, Tag as TagIcon } from "lucide-react";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = trpc.blog.getBySlug.useQuery({ slug: slug || "" });

  if (isLoading) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="animate-pulse"><div className="h-8 w-64 bg-white/5 rounded-xl mx-auto mb-4" /><div className="h-4 w-48 bg-white/5 rounded-xl mx-auto" /></div>
    </div>
  );

  if (!post) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <p className="text-[#9E9E9E] mb-4">文章不存在</p>
      <Link to="/blog" className="text-[#00F0FF] hover:underline">返回博客列表</Link>
    </div>
  );

  return (
    <article className="max-w-3xl mx-auto px-6 py-8">
      <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-[#9E9E9E] hover:text-[#00F0FF] transition-colors mb-8">
        <ArrowLeft size={16} />返回博客
      </Link>

      <h1 className="text-3xl sm:text-4xl font-bold text-[#E0E0E0] mb-4 leading-tight">{post.title}</h1>

      <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-[#9E9E9E]/70">
        <span className="flex items-center gap-1.5"><Calendar size={14} />{new Date(post.createdAt).toLocaleDateString("zh-CN")}</span>
        {Array.isArray(post.tags) && post.tags.length > 0 && (
          <div className="flex items-center gap-2">
            <TagIcon size={14} />
            {post.tags.map((t: string) => (
              <Link key={t} to={`/blog?tag=${t}`} className="px-2 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF]/70 text-xs hover:bg-[#00F0FF]/20 transition-colors">{t}</Link>
            ))}
          </div>
        )}
      </div>

      <div className="markdown-body text-[#E0E0E0] leading-relaxed">{post.content}</div>
    </article>
  );
}
