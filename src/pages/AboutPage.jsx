import { internshipInfo } from "../data/internship";
import { User, Award, School, MapPin, Calendar, Heart, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12">
      {/* Intro Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Developer &amp; Training Details
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          About the Developer &amp; TR-103
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          I am Arshdeep Anand, an aspiring software engineer studying Computer Science at Guru Nanak Dev Engineering College, Ludhiana.
        </p>
      </div>

      {/* Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-800 to-emerald-600 text-white flex items-center justify-center text-3xl font-bold shadow-md shrink-0">
            AA
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {internshipInfo.student}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-400 font-semibold">
              {internshipInfo.role} · {internshipInfo.company}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              URN: {internshipInfo.urn} · {internshipInfo.degree}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-100 dark:border-[#1a2420] text-xs">
          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <School className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{internshipInfo.college}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <Calendar className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{internshipInfo.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{internshipInfo.academicCourse}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>Ludhiana, Punjab, India</span>
          </div>
        </div>
      </div>

      {/* Official Certificate Verification */}
      <div className="p-6 sm:p-8 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Training Certificate &amp; Verification
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Awarded for successfully fulfilling all industrial training deliverables as a Software Developer Intern at StayChat AI (June — July 2026).
        </p>

        <div className="rounded-2xl border overflow-hidden border-zinc-200 dark:border-[#27332C] shadow-sm">
          <img
            src="/assets/Arshdeep_Anand_Internship_Completion_Certificate.jpg"
            alt="Internship Certificate - Arshdeep Anand"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Personal Philosophy */}
      <div className="p-6 sm:p-8 rounded-3xl border bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/40 space-y-3">
        <h3 className="text-base font-bold text-emerald-950 dark:text-emerald-200">
          The Story Behind &quot;Beyond the Code&quot;
        </h3>
        <p className="text-xs sm:text-sm text-emerald-900/80 dark:text-emerald-300/80 leading-relaxed font-serif italic">
          &quot;In 2025, during my TR-102 training, I was excited to learn how divs, scripts, and stylesheets work. In 2026, TR-103 showed me what happens when code serves real businesses: access control matters, database queries must be fast, and defensive programming protects people from costly mistakes. Software engineering is so much more than writing code — it is understanding people, systems, and reliability.&quot;
        </p>
      </div>
    </div>
  );
}
