import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { diaryByDate, diaryEntries } from "../data/diary";
import DiarySection from "../components/diary/DiarySection";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { formatDiaryDate } from "../utils/dateUtils";
import {
  ArrowLeft,
  Calendar,
  Layers,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  FileCode,
  CheckCircle2,
  Share2,
  ExternalLink,
} from "lucide-react";

export default function DiaryEntryPage() {
  const { date } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const entry = diaryByDate.get(date);

  // Find previous and next entries
  const currentIndex = diaryEntries.findIndex((e) => e.date === date);
  const prevEntry = currentIndex > 0 ? diaryEntries[currentIndex - 1] : null;
  const nextEntry = currentIndex < diaryEntries.length - 1 ? diaryEntries[currentIndex + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [date]);

  if (!entry) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-(color:--foreground)">
          Diary Entry Not Found
        </h1>
        <p className="text-sm text-(color:--secondary)">
          No diary entry exists for date &quot;{date}&quot;.
        </p>
        <Link
          to="/diary"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-(--accent) text-(color:--accent-foreground)"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Diary Archive
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12">
      {/* Top Breadcrumb & Share */}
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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-(--border) bg-(--surface) text-(color:--secondary) hover:text-(color:--foreground) hover:bg-(--surface-hover) transition-colors cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          {copied ? "Link Copied!" : "Share Entry"}
        </button>
      </div>

      {/* Main Entry Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-bold text-(color:--accent)">
            Day {entry.dayNum} of 31
          </span>
          <span className="text-(color:--muted)">·</span>
          <span className="font-medium text-(color:--secondary) flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-(color:--muted)" />
            {formatDiaryDate(entry.date)}
          </span>
          <span className="text-(color:--muted)">·</span>
          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-(--accent-surface) text-(color:--accent) border border-(--border)">
            {entry.category}
          </span>
          <span className="text-(color:--muted)">·</span>
          <span className="text-(color:--muted) text-[11px]">
            Week {entry.week}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(color:--foreground) leading-tight">
          {entry.title}
        </h1>

        <p className="text-base sm:text-lg text-(color:--secondary) leading-relaxed">
          {entry.summary}
        </p>

        {entry.tags && entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[11px] font-mono border border-(--border) bg-(--surface-secondary) text-(color:--secondary)"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Embedded Compact Calendar Drawer */}
      <div className="p-4 sm:p-5 rounded-2xl border border-(--border) bg-(--surface) space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--muted) flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-(color:--accent)" />
            Browse Other Dates in the 31-Day Timeline
          </span>
          <span className="text-[11px] text-(color:--accent) font-semibold">
            {entry.date}
          </span>
        </div>
        <DiaryCalendar
          selectedDate={date}
          onSelectDate={(newDate) => navigate(`/diary/${newDate}`)}
          compact={true}
          diaryByDate={diaryByDate}
          month={entry.date.startsWith("2026-06") ? 6 : 7}
        />
      </div>

      {/* Sections Container */}
      <div className="space-y-6">
        {/* Full Detailed Description */}
        <DiarySection
          title="Daily Engineering Context & Objectives"
          icon={Layers}
          badge="Context"
        >
          <div className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed whitespace-pre-line">
            {entry.description}
          </div>
        </DiarySection>

        {/* Deliverables */}
        {entry.deliverables && entry.deliverables.length > 0 && (
          <DiarySection
            title="Core Tasks & Key Deliverables"
            icon={CheckCircle2}
            badge={`${entry.deliverables.length} Items`}
            items={entry.deliverables}
          />
        )}

        {/* Technical Learnings */}
        {entry.learnings && entry.learnings.length > 0 && (
          <DiarySection
            title="Technical Insights & Architectural Takeaways"
            icon={Lightbulb}
            badge="Insights"
          >
            <ul className="space-y-3">
              {entry.learnings.map((item, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-xl border border-(--border) bg-(--surface-secondary) text-xs sm:text-sm text-(color:--secondary) leading-relaxed"
                >
                  <span className="font-semibold text-(color:--foreground) block mb-0.5">
                    Insight #{idx + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </DiarySection>
        )}

        {/* Challenges & Solutions */}
        {entry.challenges && entry.challenges.length > 0 && (
          <DiarySection
            title="Challenges Encountered & Solutions Applied"
            icon={AlertTriangle}
            badge="Problem Solving"
          >
            <div className="space-y-3">
              {entry.challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-(--border) bg-(--surface-secondary) text-xs sm:text-sm space-y-2"
                >
                  <div className="flex items-start gap-2 text-(color:--foreground) font-semibold">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase font-mono">
                      Obstacle
                    </span>
                    <span>{challenge}</span>
                  </div>

                  {entry.solutions && entry.solutions[idx] && (
                    <div className="flex items-start gap-2 text-(color:--secondary) pt-2 border-t border-(--border)">
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-(--accent-surface) text-(color:--accent) border border-(--border) uppercase font-mono">
                        Fix
                      </span>
                      <span>{entry.solutions[idx]}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </DiarySection>
        )}

        {/* Code Highlights snippet */}
        {entry.codeSnippet && (
          <DiarySection
            title="Representative Code Sample"
            icon={FileCode}
            badge={entry.codeLanguage || "Code"}
          >
            <div className="rounded-xl overflow-hidden border border-(--border) bg-(--surface-secondary) text-xs font-mono">
              <div className="px-4 py-2 border-b border-(--border) flex items-center justify-between text-[11px] text-(color:--muted)">
                <span>{entry.codeSnippetTitle || "Code Implementation"}</span>
                <span>{entry.codeLanguage || "plaintext"}</span>
              </div>
              <pre className="p-4 overflow-x-auto text-(color:--foreground) leading-relaxed">
                <code>{entry.codeSnippet}</code>
              </pre>
            </div>
          </DiarySection>
        )}

        {/* Screenshots / Artifacts */}
        {entry.screenshots && entry.screenshots.length > 0 && (
          <DiarySection
            title="Visual Artifacts & Verification"
            icon={Sparkles}
            badge={`${entry.screenshots.length} Screenshots`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {entry.screenshots.map((s, idx) => (
                <div
                  key={idx}
                  className="rounded-xl overflow-hidden border border-(--border) bg-(--surface-secondary) group"
                >
                  <img
                    src={s.url || "/assets/hero.png"}
                    alt={s.caption || `Screenshot ${idx + 1}`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-3 text-[11px] text-(color:--secondary) border-t border-(--border)">
                    {s.caption}
                  </div>
                </div>
              ))}
            </div>
          </DiarySection>
        )}
      </div>

      {/* Bottom Prev / Next Navigation Controls */}
      <nav
        aria-label="Previous and Next Diary Entries"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-(--border)"
      >
        {prevEntry ? (
          <Link
            to={`/diary/${prevEntry.date}`}
            className="p-4 rounded-xl border border-(--border) bg-(--surface) hover:bg-(--surface-hover) hover:border-(--border-strong) transition-all text-left group"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-(color:--muted) flex items-center gap-1">
              <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" />
              Previous Day
            </span>
            <span className="font-bold text-sm text-(color:--foreground) block mt-1 line-clamp-1">
              Day {prevEntry.dayNum}: {prevEntry.title}
            </span>
          </Link>
        ) : (
          <div className="p-4 rounded-xl border border-transparent bg-transparent" />
        )}

        {nextEntry ? (
          <Link
            to={`/diary/${nextEntry.date}`}
            className="p-4 rounded-xl border border-(--border) bg-(--surface) hover:bg-(--surface-hover) hover:border-(--border-strong) transition-all text-right group"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-(color:--muted) flex items-center justify-end gap-1">
              Next Day
              <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="font-bold text-sm text-(color:--foreground) block mt-1 line-clamp-1">
              Day {nextEntry.dayNum}: {nextEntry.title}
            </span>
          </Link>
        ) : (
          <div className="p-4 rounded-xl border border-transparent bg-transparent" />
        )}
      </nav>
    </div>
  );
}
