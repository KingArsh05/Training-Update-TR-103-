import {
  Sunrise,
  ListTodo,
  Bug,
  BookOpen,
  Clock,
  CheckCircle2,
  Coffee,
  Sparkles,
} from "lucide-react";

const ICON_MAP = {
  beginning: Sunrise,
  sod: ListTodo,
  challenges: Bug,
  learned: BookOpen,
  timeSpent: Clock,
  eod: CheckCircle2,
  experience: Coffee,
};

export default function DiarySection({ section, content }) {
  const Icon = ICON_MAP[section.key] || Sparkles;

  if (!content || (Array.isArray(content) && content.length === 0)) return null;

  return (
    <section id={section.key} className="scroll-mt-24 space-y-3">
      {/* Section Header */}
      <div className="flex items-center gap-2.5 pb-2 border-b border-zinc-200 dark:border-[#27332C]">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-400">
          <Icon className="w-4 h-4" />
        </div>
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {section.title}
        </h2>
      </div>

      {/* Section Content */}
      {section.type === "tasks" && (
        <ul className="space-y-2">
          {content.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 bg-white dark:bg-[#111815] border border-zinc-200 dark:border-[#27332C] p-3 rounded-xl"
            >
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {section.type === "outcomes" && (
        <ul className="space-y-2">
          {content.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40 p-3 rounded-xl"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {section.type === "paragraphs" && (
        <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {Array.isArray(content) ? (
            content.map((para, idx) => (
              <p
                key={idx}
                className={
                  section.key === "experience"
                    ? "italic font-serif text-sm sm:text-base text-zinc-800 dark:text-zinc-200 border-l-2 pl-3 border-emerald-600 dark:border-emerald-500 py-0.5"
                    : ""
                }
              >
                {para}
              </p>
            ))
          ) : (
            <p>{content}</p>
          )}
        </div>
      )}
    </section>
  );
}
