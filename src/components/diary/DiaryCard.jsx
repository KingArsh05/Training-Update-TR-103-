import { Link } from "react-router-dom";
import { formatDiaryDate } from "../../utils/dateUtils";
import { ArrowUpRight, Calendar } from "lucide-react";

export default function DiaryCard({ entry }) {
  if (!entry) return null;

  return (
    <article className="group relative rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6 transition-all duration-200 hover:border-(--border-strong) hover:bg-(--surface-hover) flex flex-col justify-between">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between text-xs mb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold text-(color:--accent)">
              Day {entry.dayNum}
            </span>
            <span className="text-(color:--muted)">·</span>
            <span className="text-[11px] font-medium text-(color:--secondary) flex items-center gap-1">
              <Calendar className="w-3 h-3 text-(color:--muted)" />
              {formatDiaryDate(entry.date)}
            </span>
          </div>

          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide uppercase bg-(--accent-surface) text-(color:--accent) border border-(--border)">
            {entry.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold text-(color:--foreground) group-hover:text-(color:--accent) transition-colors line-clamp-2">
          {entry.title}
        </h3>

        {/* Summary */}
        <p className="mt-2 text-xs sm:text-sm text-(color:--secondary) leading-relaxed line-clamp-3">
          {entry.summary}
        </p>

        {/* Deliverables snippet */}
        {entry.deliverables && entry.deliverables.length > 0 && (
          <div className="mt-3 pt-3 border-t border-(--border) space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-(color:--muted) block">
              Key Focus
            </span>
            <p className="text-xs text-(color:--secondary) line-clamp-1 italic">
              &quot;{entry.deliverables[0]}&quot;
            </p>
          </div>
        )}
      </div>

      {/* Footer link */}
      <div className="mt-5 pt-3 border-t border-(--border) flex items-center justify-between">
        <span className="text-[11px] text-(color:--muted)">
          Week {entry.week}
        </span>
        <Link
          to={`/diary/${entry.date}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-(color:--accent) group-hover:underline"
        >
          Read Diary <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
