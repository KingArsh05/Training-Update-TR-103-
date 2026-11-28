import { useParams, Link, useNavigate } from "react-router-dom";
import { getDiaryByDate, diaryEntries } from "../data/diary";
import { formatDiaryDate, getReadingTime } from "../utils/dateUtils";
import DiarySection from "../components/diary/DiarySection";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { useTheme } from "../context/ThemeContext";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Layers,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
} from "lucide-react";
import { useState } from "react";

export default function DiaryEntryPage() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { date } = useParams();
  const entry = getDiaryByDate(date);

  const [calendarMonth, setCalendarMonth] = useState(() =>
    date?.startsWith("2026-06") ? 6 : 7
  );

  if (!entry) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Diary Entry Not Found
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          We could not find an entry for date:{" "}
          <span className="font-mono">{date}</span>. The internship period spans 25 June 2026 to 25 July 2026.
        </p>
        <Link
          to="/diary"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Diary Archive
        </Link>
      </div>
    );
  }

  // Prev & Next entry calculation
  const currentIndex = diaryEntries.findIndex((e) => e.id === entry.id);
  const prevEntry = currentIndex > 0 ? diaryEntries[currentIndex - 1] : null;
  const nextEntry =
    currentIndex < diaryEntries.length - 1 ? diaryEntries[currentIndex + 1] : null;

  const readingTime = getReadingTime(
    JSON.stringify(entry) + (entry.summary || "")
  );

  // Available sections dynamically
  const availableSections = [
    { key: "beginning", title: "The Beginning", type: "paragraphs" },
    { key: "sod", title: "Start of the Day", type: "tasks" },
    { key: "challenges", title: "Challenges & Debugging", type: "paragraphs" },
    { key: "learned", title: "What I Learned", type: "paragraphs" },
    { key: "timeSpent", title: "Time Spent", type: "paragraphs" },
    { key: "eod", title: "End of the Day", type: "outcomes" },
    { key: "experience", title: "My Today's Experience", type: "paragraphs" },
  ].filter((sec) => entry[sec.key] && (Array.isArray(entry[sec.key]) ? entry[sec.key].length > 0 : true));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Back button */}
      <div className="mb-6">
        <Link
          to="/diary"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> All Entries
        </Link>
      </div>

      {/* Main Grid: Left Compact Calendar + Center Article + Right TOC */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_220px] gap-8 items-start">
        {/* Left Sidebar: Compact Interactive Calendar */}
        <aside className="space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Day Navigator
          </div>
          <DiaryCalendar
            selectedDate={entry.id}
            onSelectDate={(newDate) => navigate(`/diary/${newDate}`)}
            month={calendarMonth}
            onMonthChange={setCalendarMonth}
            diaryByDate={new Map(diaryEntries.map((e) => [e.id, e]))}
            compact={true}
          />
        </aside>

        {/* Center: Editorial Article Content */}
        <main className="min-w-0 max-w-prose space-y-8">
          {/* Article Header Card */}
          <div
            className={`p-6 sm:p-8 rounded-3xl border transition-all space-y-4 ${
              isDark
                ? "bg-[#141C17] border-[#27332C]"
                : "bg-white border-zinc-200 shadow-xs"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isDark
                    ? "bg-[#1B2920] border-[#27332C] text-emerald-400"
                    : "bg-emerald-50 border-emerald-200 text-emerald-800"
                }`}
              >
                DAY {String(entry.dayNum).padStart(2, "0")} OF 31
              </span>
              <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {formatDiaryDate(entry.id)}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ~{readingTime} min read
                </span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
              {entry.title}
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
              {entry.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-zinc-100 dark:border-[#27332C]">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 mr-2">
                <Layers className="w-3.5 h-3.5" /> {entry.portal}
              </span>
              {entry.tags.map((t) => (
                <span
                  key={t}
                  className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                    isDark
                      ? "bg-[#1B2920] text-zinc-300"
                      : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {/* Optional Images */}
          {entry.images && entry.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {entry.images.map((imgSrc, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border overflow-hidden ${
                    isDark
                      ? "bg-[#141C17] border-[#27332C]"
                      : "bg-white border-zinc-200"
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`Evidence screenshot for ${entry.title}`}
                    className="w-full h-auto object-cover"
                  />
                  <div className="p-2.5 text-center text-[11px] text-zinc-400 dark:text-zinc-500 font-mono">
                    Official Work Evidence · StayChat AI
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Standard Sections */}
          <div className="space-y-10">
            {availableSections.map((section) => (
              <DiarySection
                key={section.key}
                section={section}
                content={entry[section.key]}
              />
            ))}
          </div>

          {/* Key Takeaway Card */}
          {entry.takeaway && (
            <div
              className={`p-6 rounded-2xl border flex items-start gap-3.5 ${
                isDark
                  ? "bg-[#1B2920] border-emerald-900/40 text-emerald-200"
                  : "bg-emerald-50 border-emerald-200 text-emerald-950"
              }`}
            >
              <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                  Key Takeaway of the Day
                </span>
                <p className="text-sm font-semibold leading-relaxed">
                  {entry.takeaway}
                </p>
              </div>
            </div>
          )}

          {/* Day Navigation Footer */}
          <div className="pt-8 border-t border-zinc-200 dark:border-[#27332C] flex items-center justify-between gap-4">
            {prevEntry ? (
              <Link
                to={`/diary/${prevEntry.id}`}
                className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold group transition-all ${
                  isDark
                    ? "bg-[#141C17] border-[#27332C] text-zinc-300 hover:bg-[#1B2920]"
                    : "bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <div className="text-left">
                  <span className="text-[10px] text-zinc-400 block font-mono">Day {prevEntry.dayNum}</span>
                  <span className="line-clamp-1">{prevEntry.title}</span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextEntry ? (
              <Link
                to={`/diary/${nextEntry.id}`}
                className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold group transition-all text-right ${
                  isDark
                    ? "bg-[#141C17] border-[#27332C] text-zinc-300 hover:bg-[#1B2920]"
                    : "bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                <div>
                  <span className="text-[10px] text-zinc-400 block font-mono">Day {nextEntry.dayNum}</span>
                  <span className="line-clamp-1">{nextEntry.title}</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : (
              <Link
                to="/journey"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950"
              >
                Complete Journey Summary &rarr;
              </Link>
            )}
          </div>
        </main>

        {/* Right Sidebar: Table of Contents */}
        <aside className="hidden xl:block sticky top-24 space-y-3 rounded-2xl border p-4 bg-white border-zinc-200 dark:bg-[#141C17] dark:border-[#27332C] text-xs">
          <span className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider text-[10px] block">
            On This Page
          </span>
          <nav className="space-y-1 text-zinc-600 dark:text-zinc-400">
            {availableSections.map((sec) => (
              <a
                key={sec.key}
                href={`#${sec.key}`}
                className="block px-2 py-1 rounded hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-[#1B2920] transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
