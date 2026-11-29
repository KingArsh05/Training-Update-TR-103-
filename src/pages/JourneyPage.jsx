import { internshipInfo } from "../data/internship";
import { diaryEntries } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";

export default function JourneyPage() {
  const weeks = internshipInfo.weeks;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
          5-Week Curriculum &amp; Timeline
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(color:--foreground)">
          Weekly Journey
        </h1>
        <p className="text-sm sm:text-base text-(color:--secondary) max-w-2xl leading-relaxed">
          From architectural discovery to live multi-tier RBAC deployment, see how technical responsibilities evolved week by week.
        </p>
      </div>

      {/* Timeline Section */}
      <div className="space-y-12 relative before:absolute before:inset-0 before:left-3 sm:before:left-5 before:w-0.5 before:bg-(--border) before:z-0">
        {weeks.map((week) => {
          const weekEntries = diaryEntries.filter((e) => e.week === week.num);

          return (
            <div key={week.num} className="relative z-10 pl-8 sm:pl-14 space-y-4">
              {/* Timeline Indicator Dot */}
              <div className="absolute left-0.5 sm:left-2.5 top-1.5 w-5 h-5 rounded-full border-2 border-(--border-strong) bg-(--accent) shadow-sm flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-(--accent-foreground)" />
              </div>

              {/* Week Overview Card */}
              <div className="p-5 sm:p-6 rounded-2xl border border-(--border) bg-(--surface) space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-(color:--accent)">
                    WEEK {week.num} · {week.dates}
                  </span>
                  <span className="text-[11px] text-(color:--muted)">
                    {weekEntries.length} daily entries recorded
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-(color:--foreground)">
                  {week.title}
                </h3>

                <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
                  {week.desc}
                </p>
              </div>

              {/* Horizontal / Grid of cards for that week */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {weekEntries.map((entry) => (
                  <DiaryCard key={entry.id} entry={entry} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
