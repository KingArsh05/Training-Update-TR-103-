import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function DiarySection({
  title,
  icon: Icon,
  badge,
  children,
  defaultExpanded = true,
  items,
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <section className="rounded-2xl border border-(--border) bg-(--surface) overflow-hidden transition-all duration-200">
      {/* Section Header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-(--surface-hover) transition-colors cursor-pointer"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-(--surface-secondary) text-(color:--accent) border border-(--border)">
              <Icon className="w-4 h-4" />
            </div>
          )}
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
            <ul className="space-y-2">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-(color:--accent) shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {children}
        </div>
      )}
    </section>
  );
}
