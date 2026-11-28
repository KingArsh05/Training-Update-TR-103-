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
import { useTheme } from "../../context/ThemeContext";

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
  const { isDark } = useTheme();
  const Icon = ICON_MAP[section.key] || Sparkles;

  if (!content || (Array.isArray(content) && content.length === 0)) return null;

  return (
    <section id={section.key} className="scroll-mt-24 space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-2.5 pb-2.5 border-b border-zinc-200 dark:border-[#27332C]">
        <div
          className={`w-7 h-7 rounded-lg flex items-center justify-center ${
            isDark
              ? "bg-[#1B2920] text-emerald-400"
              : "bg-emerald-50 text-emerald-800"
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {section.title}
        </h2>
      </div>

      {/* Section Content with comfortable editorial font size and line height */}
      {section.type === "tasks" && (
        <ul className="space-y-2.5">
          {content.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 text-sm sm:text-base leading-relaxed p-3.5 rounded-xl border transition-all ${
                isDark
                  ? "bg-[#141C17] border-[#27332C] text-[#ECF4ED]"
                  : "bg-white border-zinc-200 text-[#17251D] shadow-2xs"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                  isDark
                    ? "bg-[#1B2920] text-emerald-300"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {section.type === "outcomes" && (
        <ul className="space-y-2.5">
          {content.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 text-sm sm:text-base leading-relaxed p-3.5 rounded-xl border transition-all ${
                isDark
                  ? "bg-[#1B2920]/60 border-emerald-900/40 text-emerald-200"
                  : "bg-emerald-50/70 border-emerald-200 text-emerald-950"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {section.type === "paragraphs" && (
        <div className="space-y-3.5 text-sm sm:text-base md:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
          {Array.isArray(content) ? (
            content.map((para, idx) => (
              <p
                key={idx}
                className={
                  section.key === "experience"
                    ? "italic font-serif text-base sm:text-lg text-zinc-800 dark:text-zinc-200 border-l-3 pl-4 border-emerald-600 dark:border-emerald-500 py-1"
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
