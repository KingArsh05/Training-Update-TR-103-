import { Heart, Globe, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t transition-colors duration-200 bg-[#FAFAF7] border-zinc-200 text-zinc-600 dark:bg-[#090D0B] dark:border-[#27332C] dark:text-zinc-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
            Beyond the Code · Arshdeep Anand
          </span>
          <p className="text-xs mt-1 text-zinc-500 dark:text-zinc-400 max-w-sm">
            TR-103 Industrial Training Diary &amp; Portfolio · StayChat AI (June — July 2026).
            Always curious, always learning, occasionally debugging.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <Link to="/diary" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
            Diary
          </Link>
          <Link to="/journey" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
            Timeline
          </Link>
          <Link to="/contributions" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
            Contributions
          </Link>
          <Link to="/about" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-300 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <Globe className="w-3.5 h-3.5" /> GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg border bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-300 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5 font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5" /> LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-zinc-200 dark:border-[#27332C] flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-400 dark:text-zinc-500 gap-2 text-center">
        <span>Department of Computer Science &amp; Engineering · GNDEC Ludhiana</span>
        <span className="flex items-center gap-1 justify-center">
          Signing off, but the terminal is still open <Heart className="w-3 h-3 text-rose-500 inline fill-rose-500" />
        </span>
      </div>
    </footer>
  );
}
