import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { diaryEntries, diaryByDate } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { Search, Filter, Calendar as CalendarIcon, X, Tag } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function DiaryArchivePage() {
  const { isDark } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL query params as single source of truth
  const searchQuery = searchParams.get("q") || "";
  const selectedWeek = searchParams.get("week") || "all";
  const selectedCategory = searchParams.get("category") || "all";
  const selectedDate = searchParams.get("date") || "2026-07-10"; // Default Day 16 RBAC
  const calendarMonth = Number(searchParams.get("month") || (selectedDate.startsWith("2026-06") ? 6 : 7));

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set(diaryEntries.map((e) => e.category));
    return ["all", ...Array.from(set).sort()];
  }, []);

  // Update URL helper without dropping other filters
  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const handleSelectDate = (dateStr) => {
    const next = new URLSearchParams(searchParams);
    next.set("date", dateStr);
    next.set("month", dateStr.startsWith("2026-06") ? "6" : "7");
    setSearchParams(next);
  };

  const handleMonthChange = (m) => {
    const next = new URLSearchParams(searchParams);
    next.set("month", String(m));
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(
    searchQuery ||
      (selectedWeek && selectedWeek !== "all") ||
      (selectedCategory && selectedCategory !== "all")
  );

  // Filter entries
  const filteredEntries = useMemo(() => {
    return diaryEntries.filter((entry) => {
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q));

      const matchWeek =
        selectedWeek === "all" || String(entry.week) === String(selectedWeek);

      const matchCategory =
        selectedCategory === "all" || entry.category === selectedCategory;

      return matchQuery && matchWeek && matchCategory;
    });
  }, [searchQuery, selectedWeek, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <CalendarIcon className="w-3.5 h-3.5" />
          The Developer Diaries / 2026
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          31 Days of Building, Learning &amp; Debugging.
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Browse my full-stack engineering internship at StayChat AI, one day at a time. The interactive calendar acts as the primary index across June and July 2026.
        </p>
      </div>

      {/* Prominent Calendar + Selected Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Calendar Left / Center (8 cols) */}
        <div className="lg:col-span-7 xl:col-span-8">
          <DiaryCalendar
            selectedDate={selectedDate}
            onSelectDate={handleSelectDate}
            month={calendarMonth}
            onMonthChange={handleMonthChange}
            diaryByDate={diaryByDate}
            compact={false}
          />
        </div>

        {/* Selected Story Preview Card (5 cols) */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div
            className={`p-6 rounded-2xl border transition-all ${
              isDark
                ? "bg-[#141C17] border-[#27332C] text-[#ECF4ED]"
                : "bg-white border-zinc-200 text-[#17251D] shadow-xs"
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2 flex items-center justify-between">
              <span>Selected Story</span>
              {diaryByDate.get(selectedDate) && (
                <span className="font-mono text-[11px] opacity-70">
                  Day {diaryByDate.get(selectedDate).dayNum} of 31
                </span>
              )}
            </div>

            {diaryByDate.get(selectedDate) ? (
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono text-zinc-400 block mb-1">
                    {selectedDate} · {diaryByDate.get(selectedDate).portal}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {diaryByDate.get(selectedDate).title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {diaryByDate.get(selectedDate).summary}
                </p>

                <div className="p-3 rounded-xl border bg-[#F8F9F6] dark:bg-[#0B100D] border-zinc-200 dark:border-[#27332C] text-xs space-y-1">
                  <span className="font-bold text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Core Engineering Focus:
                  </span>
                  <p className="text-zinc-700 dark:text-zinc-300">
                    {diaryByDate.get(selectedDate).takeaway || diaryByDate.get(selectedDate).learned[0]}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={`/diary/${selectedDate}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-all cursor-pointer"
                  >
                    Read the full entry &rarr;
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-500">
                Click any active green date in the calendar to preview the entry.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section
        className={`p-5 rounded-2xl border transition-all space-y-4 ${
          isDark
            ? "bg-[#141C17] border-[#27332C]"
            : "bg-white border-zinc-200 shadow-xs"
        }`}
      >
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => updateFilter("q", e.target.value)}
              placeholder="Search by topic, tag, or technology (e.g. RBAC, Flask, MongoDB, Dark Mode)..."
              className={`w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border outline-none transition-colors ${
                isDark
                  ? "bg-[#0B100D] border-[#27332C] text-zinc-100 placeholder-zinc-500 focus:border-emerald-500"
                  : "bg-[#F8F9F6] border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-emerald-600"
              }`}
            />
          </div>

          {/* Quick Clear */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer self-end md:self-auto"
            >
              <X className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>

        {/* Filter Rows: Weeks + Categories */}
        <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-[#27332C] text-xs">
          {/* Week Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-zinc-400 dark:text-zinc-500 font-bold uppercase text-[10px] w-16">
              Weeks:
            </span>
            {["all", "1", "2", "3", "4", "5"].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => updateFilter("week", w)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedWeek === w
                    ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-xs"
                    : isDark
                    ? "bg-[#1B2920] text-zinc-300 hover:bg-[#25382c]"
                    : "bg-[#EDF3EE] text-[#17251D] hover:bg-emerald-100"
                }`}
              >
                {w === "all" ? "All Weeks" : `Week ${w}`}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-zinc-400 dark:text-zinc-500 font-bold uppercase text-[10px] w-16">
              Category:
            </span>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => updateFilter("category", c)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer capitalize ${
                  selectedCategory === c
                    ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-xs"
                    : isDark
                    ? "bg-[#1B2920] text-zinc-300 hover:bg-[#25382c]"
                    : "bg-[#EDF3EE] text-[#17251D] hover:bg-emerald-100"
                }`}
              >
                {c === "all" ? "All Categories" : c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* All Journal Entries Header */}
      <div className="flex items-center justify-between pt-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            All Journal Entries
          </h2>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Showing {filteredEntries.length} of {diaryEntries.length} calendar entries
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredEntries.length === 0 ? (
        <div
          className={`text-center py-16 p-8 rounded-2xl border ${
            isDark
              ? "bg-[#141C17] border-[#27332C]"
              : "bg-white border-zinc-200"
          }`}
        >
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            No diary entries matched your criteria.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry) => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
