import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import BrandLogo from "../brand/BrandLogo";
import ThemeSwitcher from "../ui/ThemeSwitcher";
import { siteConfig } from "../../config/siteConfig";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = siteConfig.navigation;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-(--canvas)/90 border-b border-(--border) transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        {/* Left Region: Official Logo + Wordmark */}
        <div className="flex items-center min-w-[200px]">
          <Link
            to="/"
            className="group flex items-center gap-3 py-1.5 px-2 -ml-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--focus)"
            aria-label="arsh.dev homepage"
          >
            <div className="relative transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
              <BrandLogo className="w-10 h-10 drop-shadow-[0_2px_8px_rgba(4,120,87,0.18)]" priority={true} />
            </div>
            <div className="flex items-baseline font-bold text-[20px] tracking-tight leading-none">
              <span className="text-(color:--foreground)">arsh</span>
              <span className="text-(color:--accent)">.dev</span>
            </div>
          </Link>
        </div>

        {/* Centre Region: Open Desktop Navigation (No segmented pill container) */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isJournal = link.to === "/diary";
            const isActive = isJournal
              ? location.pathname.startsWith("/diary")
              : location.pathname === link.to;

            return (
              <NavLink
                key={link.to}
                to={link.to}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) ${
                  isActive
                    ? "text-(color:--foreground) font-semibold"
                    : "text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover)"
                }`}
              >
                <span>{link.label}</span>
                {/* Refined emerald active indicator bar */}
                {isActive ? (
                  <span className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-linear-to-r from-(--gradient-start) via-(--gradient-middle) to-(--gradient-end) animate-in fade-in duration-200" />
                ) : (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] rounded-full bg-(--accent)/40 transition-all duration-200 group-hover:w-6" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Region: GitHub + Theme Switcher + Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-2.5 min-w-[200px]">
          {/* GitHub link with accessible styling */}
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) hover:border-(--border-strong) transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus)"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
          </a>

          <ThemeSwitcher />

          {/* Mobile menu hamburger toggle */}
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-(--border) bg-(--surface) px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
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

          <div className="pt-3 border-t border-(--border) flex items-center justify-between text-xs font-medium text-(color:--muted) px-1">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-(color:--foreground) transition-colors"
            >
              GitHub
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-(color:--foreground) transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${siteConfig.social.email}`}
              className="hover:text-(color:--foreground) transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
