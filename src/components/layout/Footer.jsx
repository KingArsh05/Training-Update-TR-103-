import { Heart, Globe, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "../SVGs/BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-(--border) bg-(--canvas) text-(color:--secondary) py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand identity */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="group flex items-center gap-2 mb-2">
            <BrandLogo className="w-6 h-6" />
            <div className="font-bold text-base tracking-tight leading-none">
              <span className="text-(color:--foreground)">arsh</span>
              <span className="text-(color:--accent)">.dev</span>
            </div>
          </Link>
          <p className="text-xs text-(color:--muted) max-w-sm leading-relaxed">
            An engineering journal documenting my journey through full-stack software development and industrial training.
          </p>
        </div>

        {/* Clean Nav Links */}
        <div className="flex items-center gap-5 text-xs font-medium">
          <Link to="/diary" className="text-(color:--secondary) hover:text-(color:--accent) transition-colors">
            Journal
          </Link>
          <Link to="/journey" className="text-(color:--secondary) hover:text-(color:--accent) transition-colors">
            Journey
          </Link>
          <Link to="/contributions" className="text-(color:--secondary) hover:text-(color:--accent) transition-colors">
            Work
          </Link>
          <Link to="/about" className="text-(color:--secondary) hover:text-(color:--accent) transition-colors">
            About
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2 text-xs">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <Globe className="w-3.5 h-3.5" /> GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5" /> LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-(--border) flex flex-col sm:flex-row items-center justify-between text-[11px] text-(color:--muted) gap-2 text-center">
        <span>Department of Computer Science &amp; Engineering · GNDEC Ludhiana</span>
        <span className="flex items-center gap-1 justify-center">
          Signing off, but the terminal is still open <Heart className="w-3 h-3 text-(color:--accent) inline fill-current" />
        </span>
      </div>
    </footer>
  );
}
