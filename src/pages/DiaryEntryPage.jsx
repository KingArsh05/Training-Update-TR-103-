import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDiaryByDate, getAdjacentDiaryEntries, diaryByDate, diarySectionsConfig } from "../data/diary";
import DiarySection from "../components/diary/DiarySection";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { formatDiaryDate, getReadingTime, isValidDiaryDate } from "../utils/dateUtils";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Layers,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Share2,
  Check,
  Home,
} from "lucide-react";

export default function DiaryEntryPage() {
  const { date } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // Validate format and retrieve entry safely
  const isValidFormat = isValidDiaryDate(date);
  const entry = isValidFormat ? getDiaryByDate(date) : null;
  const { previous: prevEntry, next: nextEntry } = isValidFormat
    ? getAdjacentDiaryEntries(date)
    : { previous: null, next: null };

  // Scroll to top whenever route date changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [date]);

  // Handle invalid or missing diary entry gracefully without crashing
  if (!entry) {
    const isMalformed = !isValidFormat || date === "undefined";
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-(--accent-surface) text-(color:--accent) border border-(--border) flex items-center justify-center mx-auto text-2xl font-bold">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-(color:--foreground)">
            Diary Entry Not Found
          </h1>
          <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
            {isMalformed
              ? "The journal entry link appears to be malformed or invalid."
              : `We could not find an entry for date "${date}". The internship covers 25 June 2026 to 25 July 2026.`}
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/diary"
            className="inline-flex min-h-11 items-center justify-center gap-2 px-5 rounded-lg text-xs font-semibold bg-(--accent) text-(color:--accent-foreground) hover:bg-(--accent-hover) transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Journal
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 px-5 rounded-lg text-xs font-semibold border border-(--border) bg-(--surface) text-(color:--foreground) hover:bg-(--surface-hover) transition-colors"
          >
            <Home className="w-4 h-4" /> Homepage
          </Link>
        </div>
      </div>
    );
  }

  const readingTime = getReadingTime(
    JSON.stringify(entry) + (entry.summary || "")
  );

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  // Safe month extraction for embedded calendar
  const calendarMonth = typeof entry.date === "string" && entry.date.startsWith("2026-06") ? 6 : 7;

  // Dynamically resolve present sections from standard config
  const availableSections = diarySectionsConfig
    .map((sec) => ({
      ...sec,
      items: Array.isArray(entry[sec.key])
        ? entry[sec.key]
        : typeof entry[sec.key] === "string" && entry[sec.key].trim()
        ? [entry[sec.key]]
        : [],
    }))
    .filter((sec) => sec.items.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Breadcrumb & Share Actions */}
      <div className="flex items-center justify-between border-b border-(--border) pb-4 text-xs">
        <Link
          to="/diary"
          className="inline-flex items-center gap-1.5 text-(color:--secondary) hover:text-(color:--foreground) transition-colors font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share this journal entry"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-(color:--accent)" /> : <Share2 className="w-3.5 h-3.5" />}
          <span>{copied ? "Link Copied!" : "Share Entry"}</span>
        </button>
      </div>

      {/* Main Grid: Left Compact Calendar + Center Article Content + Right Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_220px] gap-8 items-start">
        {/* Left Sidebar: Compact Interactive Calendar */}
        <aside className="space-y-4 order-2 lg:order-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-(color:--muted)">
            Timeline Navigator
          </div>
          <DiaryCalendar
            selectedDate={entry.date}
            onSelectDate={(newDate) => navigate(`/diary/${newDate}`)}
            month={calendarMonth}
            diaryByDate={diaryByDate}
            compact={true}
          />
        </aside>

        {/* Center: Editorial Article Content */}
        <main className="min-w-0 space-y-8 order-1 lg:order-2">
          {/* Article Header Card */}
          <article className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface) space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-(--border) bg-(--accent-surface) text-(color:--accent)">
                DAY {String(entry.dayNum).padStart(2, "0")} OF 31
              </span>
              <div className="flex items-center gap-3 text-xs text-(color:--muted) font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-(color:--accent)" />
                  {formatDiaryDate(entry.date)}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-(color:--accent)" />
                  ~{readingTime} min read
                </span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-(color:--foreground) leading-tight">
              {entry.title}
            </h1>

            <p className="text-base sm:text-lg text-(color:--secondary) leading-relaxed">
              {entry.summary}
            </p>

            {/* Portal & Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-(--border)">
              {entry.portal && (
                <span className="text-xs font-bold text-(color:--accent) flex items-center gap-1 mr-2">
                  <Layers className="w-3.5 h-3.5" /> {entry.portal}
                </span>
              )}
              {entry.tags &&
                entry.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-(--border) bg-(--surface-secondary) text-(color:--secondary)"
                  >
                    #{t}
                  </span>
                ))}
            </div>
          </article>

          {/* Optional Visual Artifacts / Images */}
          {entry.images && entry.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {entry.images.map((imgSrc, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-(--border) bg-(--surface) overflow-hidden shadow-xs group"
                >
                  <img
                    src={imgSrc}
                    alt={`Evidence documentation for ${entry.title}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="p-2.5 text-center text-[11px] text-(color:--muted) font-mono border-t border-(--border)">
                    Official Internship Evidence · StayChat AI
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Standard Diary Sections */}
          <div className="space-y-6">
            {availableSections.map((section) => (
              <DiarySection
                key={section.key}
                sectionKey={section.key}
                title={section.title}
                items={section.items}
                type={section.type}
              />
            ))}
          </div>

          {/* Key Takeaway Card */}
          {entry.takeaway && (
            <div className="p-6 rounded-2xl border border-(--border) bg-(--surface-secondary) flex items-start gap-3.5 shadow-xs">
              <Lightbulb className="w-5 h-5 text-(color:--accent) shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent) block">
                  Key Takeaway of the Day
                </span>
                <p className="text-sm font-semibold leading-relaxed text-(color:--foreground)">
                  {entry.takeaway}
                </p>
              </div>
            </div>
          )}

          {/* Previous / Next Entry Navigation Footer */}
          <nav
            aria-label="Previous and Next Diary Entries"
            className="pt-8 border-t border-(--border) flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
          >
            {prevEntry ? (
              <Link
                to={`/diary/${prevEntry.date}`}
                className="flex items-center gap-2.5 p-3.5 rounded-xl border border-(--border) bg-(--surface) hover:bg-(--surface-hover) hover:border-(--border-strong) text-xs font-semibold group transition-all text-left flex-1"
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 shrink-0 text-(color:--accent)" />
                <div className="min-w-0">
                  <span className="text-[10px] text-(color:--muted) block font-mono">
                    Day {prevEntry.dayNum} · {prevEntry.date}
                  </span>
                  <span className="line-clamp-1 text-(color:--foreground)">
                    {prevEntry.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {nextEntry ? (
              <Link
                to={`/diary/${nextEntry.date}`}
                className="flex items-center justify-end gap-2.5 p-3.5 rounded-xl border border-(--border) bg-(--surface) hover:bg-(--surface-hover) hover:border-(--border-strong) text-xs font-semibold group transition-all text-right flex-1"
              >
                <div className="min-w-0">
                  <span className="text-[10px] text-(color:--muted) block font-mono">
                    Day {nextEntry.dayNum} · {nextEntry.date}
                  </span>
                  <span className="line-clamp-1 text-(color:--foreground)">
                    {nextEntry.title}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0 text-(color:--accent)" />
              </Link>
            ) : (
              <Link
                to="/journey"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-xs font-bold bg-(--accent) text-(color:--accent-foreground) hover:bg-(--accent-hover) transition-colors flex-1"
              >
                Complete Journey Summary &rarr;
              </Link>
            )}
          </nav>
        </main>

        {/* Right Sidebar: Table of Contents */}
        <aside className="hidden xl:block sticky top-24 space-y-3 rounded-2xl border border-(--border) p-4 bg-(--surface) text-xs order-3">
          <span className="font-bold text-(color:--foreground) uppercase tracking-wider text-[10px] block">
            On This Page
          </span>
          <nav className="space-y-1 text-(color:--secondary)" aria-label="Table of Contents">
            {availableSections.map((sec) => (
              <a
                key={sec.key}
                href={`#${sec.key}`}
                className="block px-2 py-1 rounded hover:text-(color:--accent) hover:bg-(--surface-hover) transition-colors"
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
