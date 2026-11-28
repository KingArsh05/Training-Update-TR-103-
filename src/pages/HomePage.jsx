import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Layers, Sparkles, CheckCircle2 } from "lucide-react";
import { internshipInfo, techStack } from "../data/internship";
import { getFeaturedEntries } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";

export default function HomePage() {
  const featured = getFeaturedEntries();

  return (
    <div className="space-y-16 sm:space-y-24 py-8 sm:py-12">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
          <Sparkles className="w-3.5 h-3.5" />
          {internshipInfo.academicCourse} · 2026
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          From Learning to <span className="text-emerald-700 dark:text-emerald-400">Building.</span>
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {internshipInfo.description}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/diary"
            className="px-6 py-3 rounded-xl font-semibold text-sm bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-md hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-all flex items-center gap-2"
          >
            Explore Diary <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contributions"
            className="px-6 py-3 rounded-xl font-semibold text-sm border bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-50 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-200 dark:hover:bg-[#1a2420] transition-all flex items-center gap-2"
          >
            Technical Contributions
          </Link>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {internshipInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border text-center bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] shadow-xs"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-700 dark:text-emerald-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-1">
                {stat.highlight}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Journey Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Four Weeks of Code
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
              The Journey, Week by Week
            </h2>
          </div>
          <Link
            to="/journey"
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            View detailed timeline &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {internshipInfo.weeks.map((w) => (
            <div
              key={w.num}
              className="p-6 rounded-2xl border flex flex-col justify-between bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C]"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-black text-emerald-800/40 dark:text-emerald-500/30">
                    {String(w.num).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                    {w.dates}
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                  {w.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {w.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-[#1a2420]">
                <Link
                  to={`/diary?week=${w.num}`}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  Explore Week {w.num} entries &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Entries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Editor's Selection
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Featured Engineering Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 3).map((entry) => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      {/* Technology Stack Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Full-Stack Tooling
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Technologies in Production
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="p-4 rounded-xl border text-center bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C]"
            >
              <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                {tech.category}
              </div>
              <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                {tech.name}
              </div>
              <div className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                {tech.role}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
