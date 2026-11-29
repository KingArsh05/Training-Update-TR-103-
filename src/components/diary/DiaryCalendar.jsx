import { useMemo } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buildMonthCalendar } from "../../utils/calendarUtils";
import { formatShortDate } from "../../utils/dateUtils";

export default function DiaryCalendar({
  selectedDate,
  onSelectDate,
  month = 7, // default to July 2026 where most internship dates are
  onMonthChange,
  diaryByDate,
  compact = false, // if true, render smaller for sidebar
}) {
  const year = 2026;
  const days = useMemo(() => buildMonthCalendar(year, month), [year, month]);
  const monthName = month === 6 ? "June 2026" : "July 2026";

  const selectedEntry = selectedDate ? diaryByDate?.get(selectedDate) : null;

  return (
    <div
      className={`rounded-2xl border border-(--border) bg-(--surface) text-(color:--foreground) transition-colors duration-200 ${
        compact ? "p-3 sm:p-4" : "p-5 sm:p-6"
      }`}
    >
      {/* Calendar Top Bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-(--border)">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-(color:--accent)" />
          <div>
            <h3 className="font-bold text-sm sm:text-base tracking-tight leading-none text-(color:--foreground)">
              {monthName}
            </h3>
            <span className="text-[11px] text-(color:--muted)">
              31-day journey {selectedDate ? `· Day ${diaryByDate?.get(selectedDate)?.dayNum || ""}` : ""}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={month === 6}
            onClick={() => onMonthChange && onMonthChange(6)}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              month === 6
                ? "opacity-20 cursor-not-allowed border-transparent text-(color:--muted)"
                : "border-(--border) bg-(--surface) hover:bg-(--surface-hover) text-(color:--secondary) hover:text-(color:--foreground)"
            }`}
            title="June 2026"
            aria-label="Previous Month (June 2026)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={month === 7}
            onClick={() => onMonthChange && onMonthChange(7)}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              month === 7
                ? "opacity-20 cursor-not-allowed border-transparent text-(color:--muted)"
                : "border-(--border) bg-(--surface) hover:bg-(--surface-hover) text-(color:--secondary) hover:text-(color:--foreground)"
            }`}
            title="July 2026"
            aria-label="Next Month (July 2026)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday Columns (Mon-first) */}
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] sm:text-xs font-bold uppercase tracking-wider text-(color:--muted) mb-2">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>

      {/* Day Cells Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {days.map((item, idx) => {
          if (!item) {
            return <div key={`blank-${idx}`} className={compact ? "h-8" : "h-9 sm:h-11"} />;
          }

          const { dayNumber, isoDate, isInternship } = item;
          const isSelected = selectedDate === isoDate;
          const entry = diaryByDate?.get(isoDate);

          if (!isInternship) {
            return (
              <div
                key={isoDate}
                className={`rounded-xl flex items-center justify-center text-xs font-normal text-(color:--muted)/50 select-none ${
                  compact ? "h-8 text-[11px]" : "h-9 sm:h-11 text-xs"
                }`}
              >
                {dayNumber}
              </div>
            );
          }

          return (
            <button
              key={isoDate}
              type="button"
              onClick={() => onSelectDate && onSelectDate(isoDate)}
              className={`rounded-xl font-bold flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                compact ? "h-8 text-[11px]" : "h-9 sm:h-11 text-xs sm:text-sm"
              } ${
                isSelected
                  ? "bg-(--accent) text-(color:--accent-foreground) shadow-sm ring-2 ring-(--focus)"
                  : "bg-(--surface-secondary) text-(color:--foreground) hover:bg-(--surface-hover)"
              }`}
              title={`${isoDate} - Day ${entry?.dayNum}: ${entry?.title || ""}`}
            >
              <span>{dayNumber}</span>
              {entry?.isFeatured && !isSelected && (
                <span className="w-1 h-1 rounded-full bg-(--accent) mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-[10px] text-(color:--muted) mt-3 pt-3 border-t border-(--border)">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-(--accent)" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-(--accent-surface) border border-(--border-strong)" />
          <span>Active Entry</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-(--accent)" />
          <span>Featured</span>
        </div>
      </div>

      {/* Embedded Selected Day Preview (if not compact) */}
      {!compact && selectedEntry && (
        <div className="mt-4 p-4 rounded-xl border border-(--border) bg-(--surface-secondary) transition-colors">
          <div className="flex items-center justify-between text-[11px] font-mono text-(color:--accent) mb-1">
            <span>
              {selectedEntry.date || selectedEntry.id} · DAY {selectedEntry.dayNum}
            </span>
            <span className="uppercase px-1.5 py-0.5 rounded text-[10px] bg-(--accent-surface) text-(color:--accent) font-semibold">
              {selectedEntry.category}
            </span>
          </div>

          <h4 className="text-sm sm:text-base font-bold text-(color:--foreground) line-clamp-1 mb-1">
            {selectedEntry.title}
          </h4>

          <p className="text-xs text-(color:--secondary) line-clamp-2 leading-relaxed">
            {selectedEntry.summary}
          </p>

          <div className="mt-3 pt-2 border-t border-(--border) flex items-center justify-between">
            <span className="text-[11px] text-(color:--muted)">
              {formatShortDate(selectedEntry.date || selectedEntry.id)}
            </span>
            <Link
              to={`/diary/${selectedEntry.date || selectedEntry.id}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-(color:--accent) hover:underline"
            >
              <span>Open Entry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
