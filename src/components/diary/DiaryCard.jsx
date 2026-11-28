import { Link } from "react-router-dom";
import { formatDiaryDate } from "../../utils/dateUtils";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function DiaryCard({ entry }) {
  const { isDark } = useTheme();

  return (
    <article
      className={`group rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between ${
        isDark
          ? "bg-[#141C17] border-[#27332C] text-[#ECF4ED]"
          : "bg-white border-zinc-200 text-[#17251D] shadow-xs"
      }`}
    >
      <div>
        {/* Top metadata */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                isDark
                  ? "bg-[#1B2920] border-[#27332C] text-emerald-400"
                  : "bg-emerald-50 border-emerald-200 text-emerald-800"
              }`}
            >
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
        <h3 className="text-base sm:text-lg font-bold tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 mb-2">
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
              className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${
                isDark
                  ? "bg-[#1B2920] text-zinc-300"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              #{tag}
            </span>
          ))}
          {entry.tags.length > 3 && (
            <span className="text-[10px] text-zinc-400 self-center">
              +{entry.tags.length - 3}
            </span>
          )}
        </div>

        {/* Card footer */}
        <div className="pt-3 border-t border-zinc-100 dark:border-[#27332C] flex items-center justify-between text-xs">
          <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1 text-[11px]">
            <Calendar className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            {formatDiaryDate(entry.id).split(",")[0]}
          </span>

          <Link
            to={`/diary/${entry.id}`}
            className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 group-hover:gap-1.5 transition-all text-xs"
          >
            Read entry <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
