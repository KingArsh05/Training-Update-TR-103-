import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { Sun, Moon, Menu, X, BookOpen, Layers, User, Calendar, Home } from "lucide-react";

export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/diary", label: "Diary Archive", icon: BookOpen },
    { to: "/journey", label: "Weekly Journey", icon: Calendar },
    { to: "/contributions", label: "Contributions", icon: Layers },
    { to: "/about", label: "About", icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md transition-colors duration-200 border-b bg-[#FAFAF7]/90 border-zinc-200 dark:bg-[#090D0B]/90 dark:border-[#27332C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm transition-transform group-hover:scale-105">
            A
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              arsh.dev
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                TR-103
              </span>
            </span>
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              StayChat AI · 2026
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-semibold shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-[#111815]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Theme & Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border transition-all cursor-pointer bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-300 dark:hover:bg-[#1a2420]"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border transition-all bg-white border-zinc-200 text-zinc-700 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-300"
            aria-label="Open navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b px-4 py-3 space-y-1 bg-[#FAFAF7] border-zinc-200 dark:bg-[#090D0B] dark:border-[#27332C]">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-semibold"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-[#111815]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
