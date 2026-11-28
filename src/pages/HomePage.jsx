import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Layers, Sparkles, Calendar as CalendarIcon, ShieldCheck } from "lucide-react";
import { internshipInfo, techStack } from "../data/internship";
import { getFeaturedEntries, diaryByDate } from "../data/diary";
import DiaryCard from "../components/diary/DiaryCard";
import DiaryCalendar from "../components/diary/DiaryCalendar";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";

export default function HomePage() {
  const { isDark } = useTheme();
  const featured = getFeaturedEntries();
  const [calendarMonth, setCalendarMonth] = useState(7);
  const [selectedDate, setSelectedDate] = useState("2026-07-10");

  return (
    <div className="space-y-20 sm:space-y-28 py-8 sm:py-16">
      {/* Editorial Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400">
          <span className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-[#27332C] bg-white dark:bg-[#141C17] text-emerald-700 dark:text-emerald-400">
            ARSH.DEV / TR-103
          </span>
          <span>·</span>
          <span>SUMMER 2026</span>
          <span>·</span>
          <span className="text-zinc-700 dark:text-zinc-300">Software Developer Intern · StayChat AI</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
          From Learning <br className="hidden sm:inline" />
          to <span className="text-emerald-600 dark:text-emerald-400">Building.</span>
        </h1>

        <p className="text-base sm:text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          31 calendar days documenting the transition from classroom projects to real-world full-stack engineering at StayChat AI.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/diary"
            className="px-6 py-3.5 rounded-xl font-bold text-sm bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-md hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-all flex items-center gap-2"
          >
            Explore the diary <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contributions"
            className={`px-6 py-3.5 rounded-xl font-bold text-sm border transition-all flex items-center gap-2 ${
              isDark
                ? "bg-[#141C17] border-[#27332C] text-zinc-200 hover:bg-[#1B2920]"
                : "bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-50"
            }`}
          >
            My contributions
          </Link>
        </div>

        {/* 3 Metric counters */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-[#27332C] grid grid-cols-3 gap-4 max-w-md mx-auto text-left">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
              31
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Calendar days</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
              02
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Product portals</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
              03
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">RBAC levels</div>
          </div>
        </div>
      </section>

      {/* Prominent Calendar Preview on Landing Page */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Interactive Calendar Index
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Browse Any Day in One Click
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Click any active date between 25 June and 25 July 2026 to see the story preview and jump directly into the full daily diary.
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
            <div
              className={`p-6 rounded-2xl border transition-all ${
                isDark
                  ? "bg-[#141C17] border-[#27332C] text-[#ECF4ED]"
                  : "bg-white border-zinc-200 text-[#17251D] shadow-xs"
              }`}
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                Day {diaryByDate.get(selectedDate)?.dayNum} Highlight
              </span>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 line-clamp-2 mb-2">
                {diaryByDate.get(selectedDate)?.title}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed mb-4">
                {diaryByDate.get(selectedDate)?.summary}
              </p>
              <Link
                to={`/diary/${selectedDate}`}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm"
              >
                Read Day {diaryByDate.get(selectedDate)?.dayNum} &rarr;
              </Link>
            </div>

            <div
              className={`p-5 rounded-2xl border ${
                isDark
                  ? "bg-[#141C17] border-[#27332C]"
                  : "bg-white border-zinc-200"
              }`}
            >
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                Looking for all 31 entries?
              </h4>
              <p className="text-xs text-zinc-500 mb-3">
                Access advanced search, week filters, and category toggles on the archive page.
              </p>
              <Link
                to="/diary"
                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                Go to full archive &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Selected Reading
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Featured Engineering Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 3).map((entry) => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      {/* Product Portals Showcase with Screenshots */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Enterprise Platforms
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Two Production SaaS Portals
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Agent Login Portal */}
          <div
            className={`p-6 sm:p-8 rounded-3xl border transition-all space-y-4 ${
              isDark
                ? "bg-[#141C17] border-[#27332C]"
                : "bg-white border-zinc-200 shadow-xs"
            }`}
          >
            <div className="rounded-2xl border overflow-hidden border-zinc-200 dark:border-[#27332C]">
              <img
                src="/assets/Agent-Login/admin_access.png"
                alt="Agent Login Portal RBAC Screen"
                className="w-full h-auto object-cover"
              />
            </div>
            <div>
              <span className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-400">
                Primary Full-Stack Contribution
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                StayChat Agent Login Portal
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Engineered the internal management portal for operations supervisors and maintainers: 3-tier numerical RBAC hierarchy, bcrypt authentication, MongoDB data aggregation, and persistent dark mode.
            </p>
            <Link
              to="/contributions"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Explore RBAC Case Study &rarr;
            </Link>
          </div>

          {/* StayChat Main Portal */}
          <div
            className={`p-6 sm:p-8 rounded-3xl border transition-all space-y-4 ${
              isDark
                ? "bg-[#141C17] border-[#27332C]"
                : "bg-white border-zinc-200 shadow-xs"
            }`}
          >
            <div className="rounded-2xl border overflow-hidden border-zinc-200 dark:border-[#27332C]">
              <img
                src="/assets/Main-Portal/rates_and_inventory.png"
                alt="StayChat Main Portal Rates and Inventory"
                className="w-full h-auto object-cover"
              />
            </div>
            <div>
              <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                Customer-Facing Hospitality SaaS
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                StayChat Main Portal
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Contributed to staff registration APIs, subscription plan retrieval, rates and inventory management matrix, bulk update drawers, and React Hook Form migration across major forms.
            </p>
            <Link
              to="/contributions"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Explore Main Portal Case Study &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Stack Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Full-Stack Tooling
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Technologies in Production
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className={`p-4 rounded-xl border text-center transition-all ${
                isDark
                  ? "bg-[#141C17] border-[#27332C]"
                  : "bg-white border-zinc-200 shadow-2xs"
              }`}
            >
              <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                {tech.category}
              </div>
              <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                {tech.name}
              </div>
              <div className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                {tech.role}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
