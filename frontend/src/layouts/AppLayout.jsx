import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, LogOut, Moon, PlusCircle, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "../components/Button";

export function AppLayout() {
  const { user, logout, isAuthed } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem("smartquiz_theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("smartquiz_theme", dark ? "dark" : "light");
  }, [dark]);

  function signOut() {
    logout();
    navigate("/");
  }

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-black tracking-tight">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500 text-white"><BookOpen size={22} /></span>
            SmartQuiz AI
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/features" className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">Features</NavLink>
            <NavLink to="/about" className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">About</NavLink>
            <NavLink to="/contact" className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">Contact</NavLink>
            {isAuthed && <NavLink to="/dashboard" className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"><LayoutDashboard className="inline" size={16} /> Dashboard</NavLink>}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="soft" onClick={() => setDark((value) => !value)} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</Button>
            {isAuthed ? (
              <>
                <Link to="/create" className="hidden min-h-11 items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-white sm:inline-flex"><PlusCircle size={17} /> Create</Link>
                <Button variant="soft" onClick={signOut}><LogOut size={17} /> <span className="hidden sm:inline">{user?.name}</span></Button>
              </>
            ) : (
              <Link to="/login" className="min-h-11 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">Teacher Login</Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
