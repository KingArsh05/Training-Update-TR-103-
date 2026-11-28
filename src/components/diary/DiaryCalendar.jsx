import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function DiaryCalendar({
  selectedDate,
  onSelectDate,
  month = 6, // 6 for June, 7 for July 2026
  onMonthChange,
  diaryByDate,
}) {
  // June 2026: 30 days, starts Monday June 1
  // July 2026: 31 days, starts Wednesday July 1
  const daysInMonth = month === 6 ? 30 : 31;
  const startDayOfWeek = month === 6 ? 1 : 3; // 1 = Mon, 3 = Wed

  const daysArray = useMemo(() => {
    const days = [];
    // Padding before 1st of month (Monday index 1..7 -> pad 0..(startDayOfWeek-1))
    const padding = (startDayOfWeek - 1 + 7) % 7;
    for (let i = 0; i < padding; i++) {
      days.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(d);
    }
    return days;
  }, [month, daysInMonth, startDayOfWeek]);

  const monthLabel = month === 6 ? "June 2026" : "July 2026";

  return (
    <div className="rounded-2xl border p-5 bg-white border-zinc-200 text-zinc-900 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-100 shadow-xs">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          disabled={month === 6}
          onClick={() => onMonthChange(6)}
          className={`p-1.5 rounded-lg border transition-all ${
            month === 6
              ? "opacity-30 cursor-not-allowed border-transparent"
              : "border-zinc-200 hover:bg-zinc-100 dark:border-[#27332C] dark:hover:bg-[#1a2420]"
          }`}
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="font-bold text-sm tracking-tight">{monthLabel}</span>

        <button
          type="button"
          disabled={month === 7}
          onClick={() => onMonthChange(7)}
          className={`p-1.5 rounded-lg border transition-all ${
            month === 7
              ? "opacity-30 cursor-not-allowed border-transparent"
              : "border-zinc-200 hover:bg-zinc-100 dark:border-[#27332C] dark:hover:bg-[#1a2420]"
          }`}
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
        <span>Su</span>
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {daysArray.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-9" />;
          }

          const dateStr = `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isInternshipDay = dateStr >= "2026-06-25" && dateStr <= "2026-07-25";
          const isSelected = selectedDate === dateStr;
          const entry = diaryByDate.get(dateStr);

          if (!isInternshipDay) {
            return (
              <div
                key={dateStr}
                className="h-9 rounded-xl flex items-center justify-center text-xs text-zinc-300 dark:text-zinc-700 cursor-not-allowed select-none"
              >
                {day}
              </div>
            );
          }

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => onSelectDate && onSelectDate(dateStr)}
              className={`h-9 rounded-xl text-xs font-semibold flex items-center justify-center transition-all cursor-pointer relative ${
                isSelected
                  ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm"
                  : "bg-zinc-100 text-zinc-800 hover:bg-emerald-100 hover:text-emerald-900 dark:bg-[#1a2420] dark:text-zinc-200 dark:hover:bg-emerald-950/80 dark:hover:text-emerald-300"
              }`}
            >
              {day}
              {entry?.isFeatured && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected day summary preview */}
      {selectedDate && diaryByDate.get(selectedDate) && (
        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-[#27332C]">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
            {selectedDate} · Day {diaryByDate.get(selectedDate).dayNum}
          </span>
          <h4 className="text-xs font-bold line-clamp-1">
            {diaryByDate.get(selectedDate).title}
          </h4>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">
            {diaryByDate.get(selectedDate).summary}
          </p>
          <Link
            to={`/diary/${selectedDate}`}
            className="inline-block mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            Open Entry &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
