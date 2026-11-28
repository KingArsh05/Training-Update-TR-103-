import { Link } from "react-router-dom";
import { formatDiaryDate } from "../../utils/dateUtils";
import { ArrowRight, Calendar, Tag, ShieldCheck, Layers } from "lucide-react";

export default function DiaryCard({ entry }) {
  const isWeekend = entry.tags?.includes("Reflections");

  return (
    <article
      className="group rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between bg-white border-zinc-200 text-zinc-900 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-100"
    >
      <div>
        {/* Top metadata */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
              DAY {String(entry.dayNum).padStart(2, "0")} / 31
            </span>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Week {entry.week}
            </span>
          </div>

          <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
            {entry.id}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 mb-2">
          <Link to={`/diary/${entry.id}`}>{entry.title}</Link>
        </h3>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed mb-4">
          {entry.summary}
        </p>
      </div>

      <div>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {entry.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 dark:bg-[#1a2420] dark:text-zinc-400"
            >
              #{tag}
            </span>
          ))}
          {entry.tags.length > 3 && (
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 self-center">
              +{entry.tags.length - 3}
            </span>
          )}
        </div>

        {/* Card footer */}
        <div className="pt-3 border-t border-zinc-100 dark:border-[#1a2420] flex items-center justify-between text-xs">
          <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1 text-[11px]">
            <Calendar className="w-3 h-3" />
            {formatDiaryDate(entry.id).split(",")[0]}
          </span>

          <Link
            to={`/diary/${entry.id}`}
            className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:gap-1.5 transition-all text-xs"
          >
            Read entry <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
