import { useState, useMemo } from "react";
import { diaryEntries, diaryByDate } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { Search, Calendar as CalendarIcon, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function DiaryArchivePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWeek, setSelectedWeek] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("cards"); // 'cards' | 'calendar'
  const [calendarSelectedDate, setCalendarSelectedDate] = useState("2026-07-24");
  const [calendarMonth, setCalendarMonth] = useState(7);

  // Categories list
  const categories = useMemo(() => {
    const set = new Set();
    diaryEntries.forEach((e) => {
      if (e.category) set.add(e.category);
    });
    return ["all", ...Array.from(set)];
  }, []);

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return diaryEntries.filter((entry) => {
      // Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = entry.title?.toLowerCase().includes(query);
        const matchesSummary = entry.summary?.toLowerCase().includes(query);
        const matchesContent = entry.description?.toLowerCase().includes(query);
        const matchesTags = entry.tags?.some((t) => t.toLowerCase().includes(query));
        const matchesDay = `day ${entry.dayNum}`.includes(query);

        if (!matchesTitle && !matchesSummary && !matchesContent && !matchesTags && !matchesDay) {
          return false;
        }
      }

      // Week
      if (selectedWeek !== "all" && entry.week !== Number(selectedWeek)) {
        return false;
      }

      // Category
      if (selectedCategory !== "all" && entry.category !== selectedCategory) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedWeek, selectedCategory]);

  const activeCalendarEntry = diaryByDate.get(calendarSelectedDate);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-8">
      {/* Page Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
          Archive &amp; Search
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(color:--foreground)">
          Engineering Journal
        </h1>
        <p className="text-sm sm:text-base text-(color:--secondary) max-w-2xl leading-relaxed">
          All 31 days of continuous daily documentation, architecture diagrams, code milestones, challenges faced, and lessons learned.
        </p>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center justify-between border-b border-(--border) pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "cards"
                ? "bg-(--accent) text-(color:--accent-foreground) shadow-xs"
                : "bg-(--surface) text-(color:--secondary) border border-(--border) hover:bg-(--surface-hover)"
            }`}
          >
            Chronological List ({filteredEntries.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("calendar")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === "calendar"
                ? "bg-(--accent) text-(color:--accent-foreground) shadow-xs"
                : "bg-(--surface) text-(color:--secondary) border border-(--border) hover:bg-(--surface-hover)"
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            Calendar Grid
          </button>
        </div>
      </div>

      {/* Calendar View Mode */}
      {viewMode === "calendar" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <DiaryCalendar
              selectedDate={calendarSelectedDate}
              onSelectDate={(d) => setCalendarSelectedDate(d)}
              month={calendarMonth}
              onMonthChange={setCalendarMonth}
              diaryByDate={diaryByDate}
              compact={false}
            />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 rounded-2xl border border-(--border) bg-(--surface) text-(color:--foreground)">
              <span className="text-[11px] font-bold uppercase tracking-wider text-(color:--accent) block mb-1">
                Day {activeCalendarEntry?.dayNum} Detailed View
              </span>
              <h3 className="text-base font-bold text-(color:--foreground) line-clamp-2 mb-2">
                {activeCalendarEntry?.title}
              </h3>
              <p className="text-xs text-(color:--secondary) line-clamp-4 leading-relaxed mb-4">
                {activeCalendarEntry?.summary}
              </p>

              <div className="p-3 rounded-xl border border-(--border) bg-(--surface-secondary) text-xs space-y-1 mb-4">
                <div className="font-semibold text-(color:--foreground)">
                  Category: {activeCalendarEntry?.category}
                </div>
                <p className="text-(color:--secondary)">
                  Week {activeCalendarEntry?.week} · {activeCalendarEntry?.date || activeCalendarEntry?.id}
                </p>
              </div>

              <Link
                to={`/diary/${activeCalendarEntry?.date || activeCalendarEntry?.id || calendarSelectedDate}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-(--accent) text-(color:--accent-foreground) shadow-sm hover:bg-(--accent-hover) transition-all cursor-pointer"
              >
                Go to Day {activeCalendarEntry?.dayNum} Full Entry &rarr;
              </Link>
            </div>
          </div>
        </div>
      ) : (
        /* Cards View Mode with Search & Filters */
        <div className="space-y-6">
          <div className="p-4 sm:p-6 rounded-2xl border border-(--border) bg-(--surface) space-y-4">
            {/* Search Input Row */}
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-(color:--muted)" />
                <input
                  type="text"
                  placeholder="Search by topic, day number, framework, or keyword (e.g. RBAC, Docker, Day 14)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm rounded-xl border border-(--border) bg-(--surface-secondary) text-(color:--foreground) placeholder:text-(color:--muted) focus:outline-none focus:ring-2 focus:ring-(--focus) transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-(color:--muted) hover:text-(color:--foreground)"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {(searchQuery || selectedWeek !== "all" || selectedCategory !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedWeek("all");
                    setSelectedCategory("all");
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-(color:--accent) hover:bg-(--accent-surface) transition-colors cursor-pointer self-end md:self-auto"
                >
                  <X className="w-3.5 h-3.5" /> Reset Filters
                </button>
              )}
            </div>

            {/* Filter Pills */}
            <div className="space-y-3 pt-3 border-t border-(--border) text-xs">
              {/* Weeks */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-(color:--muted) font-bold uppercase text-[10px] w-16">
                  Week:
                </span>
                {["all", "1", "2", "3", "4", "5"].map((wk) => (
                  <button
                    key={wk}
                    type="button"
                    onClick={() => setSelectedWeek(wk)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      selectedWeek === wk
                        ? "bg-(--accent) text-(color:--accent-foreground) shadow-xs"
                        : "bg-(--surface-secondary) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover)"
                    }`}
                  >
                    {wk === "all" ? "All Weeks" : `Week ${wk}`}
                  </button>
                ))}
              </div>

              {/* Categories */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-(color:--muted) font-bold uppercase text-[10px] w-16">
                  Category:
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer capitalize ${
                      selectedCategory === cat
                        ? "bg-(--accent) text-(color:--accent-foreground) shadow-xs"
                        : "bg-(--surface-secondary) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover)"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Count */}
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xl sm:text-2xl font-bold text-(color:--foreground)">
              Entries ({filteredEntries.length})
            </h2>
            <span className="text-xs text-(color:--muted)">
              Showing {filteredEntries.length} of {diaryEntries.length} total entries
            </span>
          </div>

          {/* Cards Grid */}
          {filteredEntries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEntries.map((entry) => (
                <DiaryCard key={entry.date || entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl border border-(--border) bg-(--surface) space-y-3">
              <p className="text-sm font-semibold text-(color:--secondary)">
                No entries match your search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedWeek("all");
                  setSelectedCategory("all");
                }}
                className="mt-3 px-4 py-2 text-xs font-semibold rounded-lg bg-(--accent) text-(color:--accent-foreground) hover:bg-(--accent-hover) cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
