import { useParams, Link, Navigate } from "react-router-dom";
import { getDiaryByDate, diaryEntries, diarySectionsConfig } from "../data/diary";
import { formatDiaryDate, getReadingTime } from "../utils/dateUtils";
import DiarySection from "../components/diary/DiarySection";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
} from "lucide-react";

export default function DiaryEntryPage() {
  const { date } = useParams();
  const entry = getDiaryByDate(date);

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
    JSON.stringify(entry.sections || {}) + entry.summary
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Back button */}
      <div className="mb-6">
        <Link
          to="/diary"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Diary Entries
        </Link>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_220px] gap-8 items-start">
        {/* Left Sidebar: Day Navigator */}
        <aside className="hidden lg:block sticky top-24 space-y-4 rounded-2xl border p-4 bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] text-xs">
          <div className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider text-[11px]">
            Internship Timeline
          </div>
          <div className="max-h-[calc(100vh-12rem)] overflow-y-auto space-y-1 pr-1">
            {diaryEntries.map((e) => {
              const isCurrent = e.id === entry.id;
              return (
                <Link
                  key={e.id}
                  to={`/diary/${e.id}`}
                  className={`block px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                    isCurrent
                      ? "bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 font-bold"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-[#1a2420]"
                  }`}
                >
                  <span className="font-mono text-[10px] block opacity-70">
                    Day {String(e.dayNum).padStart(2, "0")} · {e.id.slice(5)}
                  </span>
                  <span className="line-clamp-1">{e.title}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Center: Article Content */}
        <main className="min-w-0 space-y-8">
          {/* Article Header Card */}
          <div className="p-6 sm:p-8 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
                DAY {String(entry.dayNum).padStart(2, "0")} OF 31
              </span>
              <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDiaryDate(entry.id)}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  ~{readingTime} min read
                </span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              {entry.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
              {entry.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100 dark:border-[#1a2420]">
              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-400 flex items-center gap-1 mr-2">
                <Layers className="w-3.5 h-3.5" /> {entry.portal}
              </span>
              {entry.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 dark:bg-[#1a2420] dark:text-zinc-400"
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
                  className="rounded-2xl border overflow-hidden bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C]"
                >
                  <img
                    src={imgSrc}
                    alt={`Evidence screenshot for ${entry.title}`}
                    className="w-full h-auto object-cover"
                  />
                  <div className="p-2 text-center text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">
                    Official Work Evidence · StayChat AI
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Standard 7 Sections */}
          <div className="space-y-8">
            {diarySectionsConfig.map((section) => (
              <DiarySection
                key={section.key}
                section={section}
                content={entry[section.key]}
              />
            ))}
          </div>

          {/* Key Takeaway Card */}
          {entry.takeaway && (
            <div className="p-5 sm:p-6 rounded-2xl border bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 block mb-1">
                  Key Takeaway of the Day
                </span>
                <p className="text-xs sm:text-sm font-medium text-emerald-950 dark:text-emerald-200">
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
                className="flex items-center gap-2 p-3 rounded-xl border bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-300 text-xs font-semibold group transition-all"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                <div className="text-left">
                  <span className="text-[10px] text-zinc-400 block">Day {prevEntry.dayNum}</span>
                  <span className="line-clamp-1">{prevEntry.title}</span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextEntry ? (
              <Link
                to={`/diary/${nextEntry.id}`}
                className="flex items-center gap-2 p-3 rounded-xl border bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-[#111815] dark:border-[#27332C] dark:text-zinc-300 text-xs font-semibold group transition-all text-right"
              >
                <div>
                  <span className="text-[10px] text-zinc-400 block">Day {nextEntry.dayNum}</span>
                  <span className="line-clamp-1">{nextEntry.title}</span>
                </div>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : (
              <Link
                to="/journey"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950"
              >
                Complete Journey Summary &rarr;
              </Link>
            )}
          </div>
        </main>

        {/* Right Sidebar: Table of Contents */}
        <aside className="hidden xl:block sticky top-24 space-y-3 rounded-2xl border p-4 bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] text-xs">
          <span className="font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider text-[11px] block">
            On This Page
          </span>
          <nav className="space-y-1 text-zinc-600 dark:text-zinc-400">
            {diarySectionsConfig.map((sec) => (
              <a
                key={sec.key}
                href={`#${sec.key}`}
                className="block px-2 py-1 rounded hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-[#1a2420] transition-colors"
              >
                {sec.title.split("(")[0].trim()}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
