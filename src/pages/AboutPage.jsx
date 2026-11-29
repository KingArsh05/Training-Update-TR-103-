import { internshipInfo } from "../data/internship";
import { Award, School, MapPin, Calendar, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12">
      {/* Intro Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
          Developer &amp; Training Details
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(color:--foreground)">
          About the Developer
        </h1>
        <p className="text-sm sm:text-base text-(color:--secondary) leading-relaxed">
          I am Arshdeep Anand, a software engineer studying Computer Science at Guru Nanak Dev Engineering College, Ludhiana.
        </p>
      </div>

      {/* Profile Card */}
      <div className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface) space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-20 h-20 rounded-2xl bg-(--accent) text-(color:--accent-foreground) flex items-center justify-center text-3xl font-bold shadow-md shrink-0">
            AA
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-(color:--foreground)">
              {internshipInfo.student}
            </h2>
            <p className="text-xs sm:text-sm text-(color:--accent) font-semibold">
              {internshipInfo.role} · {internshipInfo.company}
            </p>
            <p className="text-xs text-(color:--secondary)">
              URN: {internshipInfo.urn} · {internshipInfo.degree}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-(--border) text-xs">
          <div className="flex items-center gap-2 text-(color:--secondary)">
            <School className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>{internshipInfo.college}</span>
          </div>
          <div className="flex items-center gap-2 text-(color:--secondary)">
            <Calendar className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>{internshipInfo.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-(color:--secondary)">
            <ShieldCheck className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>{internshipInfo.academicCourse}</span>
          </div>
          <div className="flex items-center gap-2 text-(color:--secondary)">
            <MapPin className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>Ludhiana, Punjab, India</span>
          </div>
        </div>
      </div>

      {/* Official Certificate Verification */}
      <div className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface) space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-(color:--accent)" />
          <h3 className="text-lg font-bold text-(color:--foreground)">
            Training Certificate &amp; Verification
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
          Awarded for successfully fulfilling all industrial training deliverables as a Software Developer Intern at StayChat AI (June — July 2026).
        </p>

        <div className="rounded-2xl border border-(--border) overflow-hidden shadow-sm">
          <img
            src="/assets/Arshdeep_Anand_Internship_Completion_Certificate.jpg"
            alt="Internship Certificate - Arshdeep Anand"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Personal Philosophy */}
      <div className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface-secondary) space-y-3">
        <h3 className="text-base font-bold text-(color:--foreground)">
          The Story Behind &quot;Beyond the Code&quot;
        </h3>
        <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed font-serif italic">
          &quot;In 2025, during my initial training, I was excited to learn how divs, scripts, and stylesheets work. In 2026, real-world software engineering showed me what happens when code serves real businesses: access control matters, database queries must be fast, and defensive programming protects people from costly mistakes. Software engineering is so much more than writing code — it is understanding people, systems, and reliability.&quot;
        </p>
      </div>
    </div>
  );
}
