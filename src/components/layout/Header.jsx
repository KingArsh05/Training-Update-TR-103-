import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import BrandLogo from "../SVGs/BrandLogo";
import ThemeSwitcher from "../ui/ThemeSwitcher";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Clean navigation links per specifications
  const navLinks = [
    { to: "/", label: "Home", exact: true },
    { to: "/diary", label: "Journal", matchPrefix: true },
    { to: "/journey", label: "Journey" },
    { to: "/contributions", label: "Work" },
    { to: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-(--canvas)/85 border-b border-(--border) transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        {/* Left Region: Logo + Wordmark */}
        <div className="flex items-center min-w-[180px]">
          <Link
            to="/"
            className="group flex items-center gap-2.5 py-1 px-1 -ml-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--focus)"
            aria-label="arsh.dev home"
          >
            <div className="transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
              <BrandLogo className="w-8 h-8" />
            </div>
            <div className="flex items-baseline font-bold text-[19px] tracking-tight leading-none">
              <span className="text-(color:--foreground)">arsh</span>
              <span className="text-(color:--accent)">.dev</span>
            </div>
          </Link>
        </div>

        {/* Centre Region: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-xl border border-(--border) bg-(--surface)"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            // Determine active status: Journal remains active on /diary and /diary/:date
            const isJournal = link.to === "/diary";
            const isActive = isJournal
              ? location.pathname.startsWith("/diary")
              : location.pathname === link.to;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) ${
                  isActive
                    ? "text-(color:--foreground) bg-(--accent-surface) font-semibold"
                    : "text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover)"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-(--accent)" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Region: Theme Switcher & Mobile Menu Trigger */}
        <div className="flex items-center justify-end gap-2.5 min-w-[180px]">
          <ThemeSwitcher />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus)"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer/Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-(--border) bg-(--surface) px-4 py-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isJournal = link.to === "/diary";
              const isActive = isJournal
                ? location.pathname.startsWith("/diary")
                : location.pathname === link.to;

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-(--accent-surface) text-(color:--accent) font-semibold"
                      : "text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover)"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className={`w-4 h-4 ${isActive ? "text-(color:--accent)" : "opacity-40"}`} />
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
