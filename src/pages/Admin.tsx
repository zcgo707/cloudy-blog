import { useState } from "react";
import { useNavigate } from "react-router";
import { trpc } from "../providers/trpc";
import { isLoggedIn, removeToken } from "../lib/utils";
import { Plus, Edit3, Trash2, LogOut, BookOpen, ExternalLink } from "lucide-react";
import { Link } from "react-router";

export default function Admin() {
  const navigate = useNavigate();
  const [showNewPost, setShowNewPost] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: "", slug: "", content: "", excerpt: "", tags: "", status: "published" });

  if (!isLoggedIn()) { navigate("/login"); return null; }

  const utils = trpc.useUtils();
  const { data: posts, refetch } = trpc.blog.list.useQuery({ limit: 100 });
  const createPost = trpc.blog.create.useMutation({ onSuccess: () => { refetch(); setShowNewPost(false); resetForm(); } });
  const updatePost = trpc.blog.update.useMutation({ onSuccess: () => { refetch(); setEditingId(null); resetForm(); } });
  const deletePost = trpc.blog.delete.useMutation({ onSuccess: () => refetch() });

  const resetForm = () => setForm({ title: "", slug: "", content: "", excerpt: "", tags: "", status: "published" });

  const handleSave = () => {
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    if (editingId) {
      updatePost.mutate({ id: editingId, title: form.title, slug: form.slug, content: form.content, excerpt: form.excerpt || undefined, tags, status: form.status });
    } else {
      createPost.mutate({ title: form.title, slug: form.slug, content: form.content, excerpt: form.excerpt || undefined, tags, status: form.status });
    }
  };

  const startEdit = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title, slug: post.slug, content: post.content,
      excerpt: post.excerpt || "", tags: Array.isArray(post.tags) ? post.tags.join(", ") : "",
      status: post.status,
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#E0E0E0] flex items-center gap-2">
            <BookOpen size={24} className="text-[#00F0FF]" /> 文章管理
          </h1>
          <p className="text-sm text-[#9E9E9E]">{posts?.length || 0} 篇文章</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { setShowNewPost(true); setEditingId(null); resetForm(); }} className="action-btn">
            <Plus size={16} />写文章
          </button>
          <button onClick={() => { removeToken(); navigate("/"); }} className="danger-btn">
            <LogOut size={16} />退出
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {posts?.map((post) => (
          <div key={post.id} className="glass rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-base font-semibold text-[#E0E0E0] truncate">{post.title}</h3>
                {post.status === "draft" && <span className="badge-yellow">草稿</span>}
                {post.status === "published" && <span className="badge-green">已发布</span>}
              </div>
              <p className="text-xs text-[#9E9E9E]/70">{post.slug} - {new Date(post.createdAt).toLocaleDateString("zh-CN")}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Link to={"/blog/" + post.slug} target="_blank" className="icon-btn">
                <ExternalLink size={14} />
              </Link>
              <button onClick={() => startEdit(post)} className="icon-btn">
                <Edit3 size={14} />
              </button>
              <button onClick={() => { if (confirm("确定删除？")) deletePost.mutate({ id: post.id }); }} className="icon-btn text-red-400 hover:bg-red-500/10">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {(showNewPost || editingId) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass rounded-2xl p-6 w-full max-w-3xl max-h-[85vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-[#E0E0E0] mb-4">{editingId ? "编辑文章" : "新建文章"}</h3>
            <div className="space-y-4">
              <input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="标题" className="input-field" />
              <input value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} placeholder="URL标识" className="input-field" />
              <input value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} placeholder="标签(逗号分隔)" className="input-field" />
              <textarea value={form.excerpt} onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))} placeholder="摘要" rows={2} className="input-field resize-none" />
              <textarea value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} placeholder="内容(Markdown)" rows={14} className="input-field resize-none font-mono" />
              <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))} className="input-field">
                <option value="draft">草稿</option>
                <option value="published">发布</option>
                <option value="archived">归档</option>
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => { setShowNewPost(false); setEditingId(null); resetForm(); }} className="flex-1 py-2.5 rounded-xl glass text-[#9E9E9E] hover:text-[#E0E0E0] text-sm">取消</button>
              <button onClick={handleSave} disabled={!form.title || !form.slug || !form.content} className="flex-1 py-2.5 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 text-sm disabled:opacity-50">
                {editingId ? "保存修改" : "发布"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
