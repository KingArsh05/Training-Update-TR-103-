import { internshipInfo } from "../data/internship";
import { getEntriesByWeek } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";
import { Calendar, CheckCircle2, Flag } from "lucide-react";

export default function JourneyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Page Header */}
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Chronological Milestones
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          Four Weeks of Engineering Growth
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          From understanding multi-tenant architectures in Week 1 to authoring core RBAC security models in Week 3 and shipping high-performance forms in Week 4.
        </p>
      </div>

      {/* Week Timeline Blocks */}
      <div className="space-y-12">
        {internshipInfo.weeks.map((week) => {
          const weekEntries = getEntriesByWeek(week.num);

          return (
            <div
              key={week.num}
              className="p-6 sm:p-8 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-100 dark:border-[#1a2420] gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-black flex items-center justify-center text-sm shadow-xs">
                    {String(week.num).padStart(2, "0")}
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
                      {week.title}
                    </h2>
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      {week.dates} · 2026
                    </span>
                  </div>
                </div>

                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-400 self-start sm:self-auto">
                  {weekEntries.length} Diary Entries
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                {week.desc}
              </p>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {weekEntries.map((entry) => (
                  <DiaryCard key={entry.id} entry={entry} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
