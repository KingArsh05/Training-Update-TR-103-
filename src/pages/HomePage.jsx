import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { techStack } from "../data/internship";
import { getFeaturedEntries, diaryByDate } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { useState } from "react";

export default function HomePage() {
  const featured = getFeaturedEntries();
  const [selectedDate, setSelectedDate] = useState("2026-07-24");
  const [calendarMonth, setCalendarMonth] = useState(7);

  return (
    <div className="space-y-16 sm:space-y-24 py-8 sm:py-16">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        {/* Simplified metadata badge without academic code */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-(--border) bg-(--surface-secondary) text-[11px] font-semibold text-(color:--secondary) tracking-wider uppercase">
          <span>SUMMER 2026 · SOFTWARE ENGINEERING INTERNSHIP</span>
        </div>

        {/* Hero headline with refined semantic accent */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-(color:--foreground) leading-none">
          From Learning <br />
          to <span className="text-(color:--accent)">Building.</span>
        </h1>

        {/* Hero description with legitimate internship context */}
        <p className="text-base sm:text-xl text-(color:--secondary) leading-relaxed max-w-2xl mx-auto">
          One month of full-stack engineering at StayChat AI — building enterprise guest communication portals, multi-tier RBAC security, and resilient web services.
        </p>

        {/* Action Buttons: Unified height and semantic styling */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/diary"
            className="w-full sm:w-auto inline-flex min-h-11 items-center justify-center rounded-lg bg-(--accent) px-6 font-medium text-sm text-(color:--accent-foreground) transition-colors duration-200 hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--focus) gap-2"
          >
            Explore the journal <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contributions"
            className="w-full sm:w-auto inline-flex min-h-11 items-center justify-center rounded-lg border border-(--border) bg-(--surface) px-6 font-medium text-sm text-(color:--foreground) transition-colors duration-200 hover:bg-(--surface-hover) gap-2"
          >
            My contributions
          </Link>
        </div>

        {/* 3 Metric counters */}
        <div className="pt-8 border-t border-(--border) grid grid-cols-3 gap-4 max-w-md mx-auto text-left">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-(color:--foreground)">
              31
            </div>
            <div className="text-xs text-(color:--muted)">Calendar days</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-(color:--foreground)">
              02
            </div>
            <div className="text-xs text-(color:--muted)">Product portals</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-(color:--foreground)">
              03
            </div>
            <div className="text-xs text-(color:--muted)">RBAC levels</div>
          </div>
        </div>
      </section>

      {/* Prominent Calendar Preview on Landing Page */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
            Interactive Calendar Index
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-(color:--foreground) mt-1">
            Browse Any Day in One Click
          </h2>
          <p className="text-sm text-(color:--secondary) mt-2">
            Click any active date between 25 June and 25 July 2026 to see the story preview and jump directly into the full daily entry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <DiaryCalendar
              selectedDate={selectedDate}
              onSelectDate={(d) => setSelectedDate(d)}
              month={calendarMonth}
              onMonthChange={setCalendarMonth}
              diaryByDate={diaryByDate}
              compact={false}
            />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 rounded-2xl border border-(--border) bg-(--surface) text-(color:--foreground) transition-colors">
              <span className="text-[11px] font-bold uppercase tracking-wider text-(color:--accent) block mb-1">
                Day {diaryByDate.get(selectedDate)?.dayNum} Highlight
              </span>
              <h3 className="text-base font-bold text-(color:--foreground) line-clamp-2 mb-2">
                {diaryByDate.get(selectedDate)?.title}
              </h3>
              <p className="text-xs text-(color:--secondary) line-clamp-3 leading-relaxed mb-4">
                {diaryByDate.get(selectedDate)?.summary}
              </p>
              <Link
                to={`/diary/${selectedDate}`}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs bg-(--accent) text-(color:--accent-foreground) hover:bg-(--accent-hover) transition-colors"
              >
                Read Day {diaryByDate.get(selectedDate)?.dayNum} &rarr;
              </Link>
            </div>

            <div className="p-5 rounded-2xl border border-(--border) bg-(--surface)">
              <h4 className="text-xs font-bold text-(color:--foreground) mb-1">
                Looking for all 31 entries?
              </h4>
              <p className="text-xs text-(color:--muted) mb-3">
                Access advanced search, week filters, and category toggles on the journal archive page.
              </p>
              <Link
                to="/diary"
                className="text-xs font-bold text-(color:--accent) hover:underline inline-flex items-center gap-1"
              >
                Go to full archive &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Highlights (Top 3 Milestone Days) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
              Key Milestones
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-(color:--foreground)">
              Featured Diary Entries
            </h2>
          </div>
          <Link
            to="/diary"
            className="text-xs font-semibold text-(color:--accent) hover:underline flex items-center gap-1"
          >
            View all 31 entries &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((entry) => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
            Architecture &amp; Tools
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-(color:--foreground)">
            Technologies &amp; Systems Used
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="p-4 rounded-xl border border-(--border) bg-(--surface) hover:border-(--border-strong) hover:bg-(--surface-hover) transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase text-(color:--muted)">
                  {tech.category}
                </span>
                <h4 className="text-sm font-bold text-(color:--foreground) mt-0.5">
                  {tech.name}
                </h4>
              </div>
              <p className="text-[11px] text-(color:--secondary) mt-2 line-clamp-2">
                {tech.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
