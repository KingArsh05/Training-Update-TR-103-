import {
  Sunrise,
  ListTodo,
  Bug,
  BookOpen,
  Clock,
  CheckCircle2,
  Coffee,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

const ICON_MAP = {
  beginning: Sunrise,
  sod: ListTodo,
  challenges: Bug,
  learned: BookOpen,
  timeSpent: Clock,
  eod: CheckCircle2,
  experience: Coffee,
};

export default function DiarySection({
  title,
  icon: IconProp,
  sectionKey,
  badge,
  children,
  defaultExpanded = true,
  items,
  type = "paragraphs",
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const Icon = IconProp || (sectionKey ? ICON_MAP[sectionKey] : null) || Sparkles;

  return (
    <section id={sectionKey} className="scroll-mt-24 rounded-2xl border border-(--border) bg-(--surface) overflow-hidden transition-all duration-200">
      {/* Section Header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-(--surface-hover) transition-colors cursor-pointer"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-(--surface-secondary) text-(color:--accent) border border-(--border)">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm sm:text-base text-(color:--foreground)">
                {title}
              </h3>
              {badge && (
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-(--accent-surface) text-(color:--accent)">
                  {badge}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="text-(color:--muted)">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Section Body */}
      {expanded && (
        <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-(--border) space-y-3">
          {items && items.length > 0 && (
            <>
              {type === "tasks" && (
                <ul className="space-y-2.5">
                  {items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed p-3 rounded-xl border border-(--border) bg-(--surface-secondary) text-(color:--foreground)"
                    >
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 bg-(--accent-surface) text-(color:--accent)">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {type === "outcomes" && (
                <ul className="space-y-2.5">
                  {items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed p-3 rounded-xl border border-(--border) bg-(--surface-secondary) text-(color:--foreground)"
                    >
                      <CheckCircle2 className="w-4 h-4 text-(color:--accent) shrink-0 mt-0.5" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {type === "paragraphs" && (
                <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-(color:--secondary)">
                  {items.map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        sectionKey === "experience"
                          ? "italic font-serif text-sm sm:text-base text-(color:--foreground) border-l-2 pl-4 border-(--accent) py-1"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </>
          )}
          {children}
        </div>
      )}
    </section>
  );
}
