import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { diaryEntries, diaryByDate } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { Search, Filter, Calendar as CalendarIcon, Grid, List, X } from "lucide-react";

export default function DiaryArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const weekFilter = searchParams.get("week");
  const categoryFilter = searchParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWeek, setSelectedWeek] = useState(weekFilter || "all");
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter || "all");
  const [calendarMonth, setCalendarMonth] = useState(6); // 6: June, 7: July
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'calendar'

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set(diaryEntries.map((e) => e.category));
    return ["all", ...Array.from(set)];
  }, []);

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

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedWeek("all");
    setSelectedCategory("all");
    setSearchParams({});
  };

  const hasActiveFilters =
    searchQuery || selectedWeek !== "all" || selectedCategory !== "all";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          The Complete Archive
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          Developer Daily Diary (31 Days)
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Every day of my one-month full-stack engineering internship at StayChat AI, from local environment setup to role-based access control and production integration.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, tag, or technology (e.g. RBAC, Flask, MongoDB)..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border outline-none bg-zinc-50 border-zinc-200 text-zinc-900 dark:bg-[#090D0B] dark:border-[#27332C] dark:text-zinc-100 focus:border-emerald-600 dark:focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 self-end md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-bold"
                  : "bg-zinc-50 border-zinc-200 text-zinc-700 dark:bg-[#090D0B] dark:border-[#27332C] dark:text-zinc-300"
              }`}
            >
              <Grid className="w-4 h-4" />
              Cards View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("calendar")}
              className={`p-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "calendar"
                  ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-bold"
                  : "bg-zinc-50 border-zinc-200 text-zinc-700 dark:bg-[#090D0B] dark:border-[#27332C] dark:text-zinc-300"
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              Calendar View
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100 dark:border-[#1a2420] text-xs">
          <span className="text-zinc-400 dark:text-zinc-500 font-medium">Weeks:</span>
          {["all", "1", "2", "3", "4", "5"].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setSelectedWeek(w)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedWeek === w
                  ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-bold"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-[#1a2420] dark:text-zinc-300 dark:hover:bg-[#25332d]"
              }`}
            >
              {w === "all" ? "All Weeks" : `Week ${w}`}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Content Rendering */}
      {viewMode === "calendar" ? (
        <div className="max-w-md mx-auto">
          <DiaryCalendar
            selectedDate={selectedCalendarDate}
            onSelectDate={(d) => setSelectedCalendarDate(d)}
            month={calendarMonth}
            onMonthChange={setCalendarMonth}
            diaryByDate={diaryByDate}
          />
        </div>
      ) : (
        <>
          {filteredEntries.length === 0 ? (
            <div className="text-center py-16 p-8 rounded-2xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C]">
              <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                No diary entries matched your criteria.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950"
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
        </>
      )}
    </div>
  );
}
