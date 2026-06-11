import { useState } from "react";
import { useNavigate } from "react-router";
import { trpc } from "../providers/trpc";
import { setToken } from "../lib/utils";
import { LogIn, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const login = trpc.auth.login.useMutation({
    onSuccess: (data) => {
      setToken(data.token);
      navigate("/admin");
    },
    onError: (err) => setError(err.message),
  });

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#00F0FF]/10 flex items-center justify-center neon-glow">
            <LogIn size={28} className="text-[#00F0FF]" />
          </div>
          <h1 className="text-2xl font-bold text-[#E0E0E0]">管理员登录</h1>
        </div>

        <form className="glass rounded-2xl p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setError(""); login.mutate({ username, password }); }}>
          <div>
            <label className="text-xs text-[#9E9E9E] mb-1.5 block">用户名</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-[#E0E0E0] placeholder-[#9E9E9E]/50 outline-none focus:border-[#00F0FF]/30 transition-colors"
              placeholder="输入用户名" autoFocus />
          </div>
          <div>
            <label className="text-xs text-[#9E9E9E] mb-1.5 block">密码</label>
            <div className="relative">
              <input type={showPwd ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-[#E0E0E0] placeholder-[#9E9E9E]/50 outline-none focus:border-[#00F0FF]/30 transition-colors pr-10"
                placeholder="输入密码" />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E9E9E] hover:text-[#E0E0E0]">
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <button type="submit" disabled={login.isPending}
            className="w-full py-2.5 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-colors text-sm font-medium disabled:opacity-50">
            {login.isPending ? "登录中..." : "登录"}
          </button>
        </form>
      </div>
    </div>
  );
}
