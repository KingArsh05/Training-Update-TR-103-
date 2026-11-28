import { useMemo } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buildMonthCalendar } from "../../utils/calendarUtils";
import { useTheme } from "../../context/ThemeContext";

export default function DiaryCalendar({
  selectedDate,
  onSelectDate,
  month = 7, // default to July 2026 where most internship dates are
  onMonthChange,
  diaryByDate,
  compact = false, // if true, render smaller for sidebar
}) {
  const { isDark } = useTheme();
  const year = 2026;
  const days = useMemo(() => buildMonthCalendar(year, month), [year, month]);
  const monthName = month === 6 ? "June 2026" : "July 2026";

  const selectedEntry = selectedDate ? diaryByDate?.get(selectedDate) : null;

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 ${
        isDark
          ? "bg-[#141C17] border-[#27332C] text-[#ECF4ED]"
          : "bg-white border-zinc-200 text-[#17251D] shadow-xs"
      } ${compact ? "p-3 sm:p-4" : "p-5 sm:p-6"}`}
    >
      {/* Calendar Top Bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-[#27332C]">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h3 className="font-bold text-sm sm:text-base tracking-tight leading-none">
              {monthName}
            </h3>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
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
                ? "opacity-20 cursor-not-allowed border-transparent"
                : isDark
                ? "border-[#27332C] hover:bg-[#1B2920] text-zinc-300"
                : "border-zinc-200 hover:bg-zinc-100 text-zinc-700"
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
                ? "opacity-20 cursor-not-allowed border-transparent"
                : isDark
                ? "border-[#27332C] hover:bg-[#1B2920] text-zinc-300"
                : "border-zinc-200 hover:bg-zinc-100 text-zinc-700"
            }`}
            title="July 2026"
            aria-label="Next Month (July 2026)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday Columns (Mon-first) */}
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] sm:text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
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
                className={`rounded-xl flex items-center justify-center text-xs font-normal text-zinc-300 dark:text-zinc-700 select-none ${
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
                  ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm ring-2 ring-emerald-500/50"
                  : isDark
                  ? "bg-[#1B2920] text-zinc-200 hover:bg-emerald-950 hover:text-emerald-300"
                  : "bg-[#EDF3EE] text-[#17251D] hover:bg-emerald-100 hover:text-emerald-900"
              }`}
              title={`${isoDate} - Day ${entry?.dayNum}: ${entry?.title || ""}`}
            >
              <span>{dayNumber}</span>
              {entry?.isFeatured && !isSelected && (
                <span className="w-1 h-1 rounded-full bg-amber-400 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-400 dark:text-zinc-500 mt-3 pt-3 border-t border-zinc-100 dark:border-[#27332C]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-700/60 dark:bg-emerald-400/40" />
          <span>Active Entry</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>Featured</span>
        </div>
      </div>

      {/* Embedded Selected Day Preview (if not compact) */}
      {!compact && selectedEntry && (
        <div
          className={`mt-4 p-4 rounded-xl border transition-all ${
            isDark
              ? "bg-[#0B100D] border-[#27332C]"
              : "bg-[#F8F9F6] border-zinc-200"
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mb-1">
            <span>
              FRIDAY · {selectedEntry.id} · DAY {selectedEntry.dayNum}
            </span>
            <span className="uppercase px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-semibold">
              {selectedEntry.category}
            </span>
          </div>

          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 line-clamp-1 mb-1">
            {selectedEntry.title}
          </h4>

          <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {selectedEntry.summary}
          </p>

          <div className="mt-3 pt-2 border-t border-zinc-200 dark:border-[#1B2920] flex items-center justify-between">
            <span className="text-[11px] text-zinc-400 font-medium">
              {selectedEntry.tags.slice(0, 3).map((t) => `#${t}`).join(" ")}
            </span>
            <Link
              to={`/diary/${selectedEntry.id}`}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              Read full entry <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
