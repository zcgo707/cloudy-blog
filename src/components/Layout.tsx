import { Link, useLocation } from "react-router";
import { useState } from "react";
import { Menu, X, BookOpen, User, Terminal, LogIn } from "lucide-react";
import { isLoggedIn, removeToken } from "../lib/utils";

const navItems = [
  { path: "/", label: "首页", icon: Terminal },
  { path: "/blog", label: "博客", icon: BookOpen },
  { path: "/about", label: "关于", icon: User },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const loggedIn = isLoggedIn();

  const handleLogout = () => {
    removeToken();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Top Navigation */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
        <div className="glass rounded-3xl px-4 py-2 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center group-hover:bg-[#00F0FF]/20 transition-colors">
              <span className="text-[#00F0FF] font-bold text-sm">C</span>
            </div>
            <span className="text-sm font-medium text-[#E0E0E0] hidden sm:block">
              Cloudy <span className="text-[#00F0FF]">Blog</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path ||
                (item.path !== "/" && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3.5 py-2 rounded-xl text-sm transition-all ${
                    isActive
                      ? "text-[#00F0FF] bg-[#00F0FF]/10"
                      : "text-[#9E9E9E] hover:text-[#E0E0E0] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">
            {loggedIn ? (
              <>
                <Link to="/admin" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-colors text-xs">
                  <Terminal size={14} />
                  管理
                </Link>
                <button onClick={handleLogout} className="px-3 py-1.5 rounded-xl glass text-[#9E9E9E] hover:text-red-400 hover:bg-red-500/10 transition-colors text-xs">
                  退出
                </button>
              </>
            ) : (
              <Link to="/login" className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-[#9E9E9E] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-colors text-xs">
                <LogIn size={14} />
                <span className="hidden sm:inline">登录</span>
              </Link>
            )}
            <button
              className="md:hidden p-2 rounded-xl text-[#9E9E9E] hover:text-[#E0E0E0] hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 glass rounded-2xl p-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path ||
                (item.path !== "/" && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                    isActive ? "text-[#00F0FF] bg-[#00F0FF]/10" : "text-[#9E9E9E] hover:text-[#E0E0E0] hover:bg-white/5"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              );
            })}
            {loggedIn ? (
              <>
                <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#00F0FF]" onClick={() => setMobileMenuOpen(false)}>
                  <Terminal size={18} />管理
                </Link>
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400">
                  退出
                </button>
              </>
            ) : (
              <Link to="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#9E9E9E]" onClick={() => setMobileMenuOpen(false)}>
                <LogIn size={18} />登录
              </Link>
            )}
          </div>
        )}
      </nav>

      <main className="pt-20">{children}</main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5 mt-12">
        <div className="max-w-5xl mx-auto text-center text-xs text-[#9E9E9E]/40">
          <p>Cloudy Blog &copy; {new Date().getFullYear()} · Powered by React + Hono</p>
        </div>
      </footer>
    </div>
  );
}
