import { Globe, ExternalLink, Mail, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "../brand/BrandLogo";
import { siteConfig } from "../../config/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-(--border) bg-(--canvas) text-(color:--secondary) py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand identity with Official Metallic Emerald Logo */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="group flex items-center gap-2.5 mb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--focus) rounded-lg">
            <BrandLogo className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(4,120,87,0.18)]" />
            <div className="font-bold text-lg tracking-tight leading-none">
              <span className="text-(color:--foreground)">arsh</span>
              <span className="text-(color:--accent)">.dev</span>
            </div>
          </Link>
          <p className="text-xs text-(color:--muted) max-w-sm leading-relaxed">
            A personal engineering journal and portfolio documenting full-stack software development, system architecture, and industrial training.
          </p>
        </div>

        {/* Clean Open Navigation Links */}
        <div className="flex items-center gap-5 text-xs font-medium">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-(color:--secondary) hover:text-(color:--foreground) transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Verified Social Profile Links */}
        <div className="flex items-center gap-2 text-xs">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <Globe className="w-3.5 h-3.5" /> GitHub
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5" /> LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.social.email}`}
            aria-label="Send Email"
            className="px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <Mail className="w-3.5 h-3.5" /> Email
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-(--border) flex flex-col sm:flex-row items-center justify-between text-[11px] text-(color:--muted) gap-2 text-center">
        <span>© 2026 {siteConfig.name} · {siteConfig.college}</span>
        <span className="flex items-center gap-1 justify-center">
          Built with curiosity, coffee and a few console.logs <Heart className="w-3 h-3 text-(color:--accent) inline fill-current" />
        </span>
      </div>
    </footer>
  );
}
