import { useState } from "react";
import { internshipInfo } from "../data/internship";
import { siteConfig } from "../config/siteConfig";
import BrandLogo from "../components/brand/BrandLogo";
import {
  School,
  MapPin,
  Calendar,
  ShieldCheck,
  Globe,
  ExternalLink,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";

export default function AboutPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(siteConfig.social.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const contactCards = [
    {
      title: "GitHub",
      description: "Explore my repositories, code architectures, and technical contributions.",
      handle: siteConfig.social.githubHandle,
      link: siteConfig.social.github,
      icon: Globe,
      actionText: "Visit GitHub Profile",
    },
    {
      title: "LinkedIn",
      description: "Connect with me professionally, discuss opportunities, or view endorsements.",
      handle: siteConfig.social.linkedinName,
      link: siteConfig.social.linkedin,
      icon: ExternalLink,
      actionText: "Connect on LinkedIn",
    },
    {
      title: "Email",
      description: "Direct inquiries for software development, collaborations, or tech discussions.",
      handle: siteConfig.social.email,
      link: `mailto:${siteConfig.social.email}`,
      icon: Mail,
      actionText: "Send an Email",
      isEmail: true,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Intro Header */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
          Developer &amp; Training Details
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(color:--foreground)">
          About the Developer
        </h1>
        <p className="text-sm sm:text-base text-(color:--secondary) leading-relaxed max-w-2xl">
          I am Arshdeep Anand, a software engineer studying Computer Science at Guru Nanak Dev Engineering College, Ludhiana.
        </p>
      </div>

      {/* Professional Profile Card with Official Brand Logo */}
      <div className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface) space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative p-3 rounded-2xl border border-(--border) bg-(--surface-secondary) shrink-0 group">
            <BrandLogo
              className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_4px_12px_rgba(4,120,87,0.2)]"
              alt="Arshdeep Anand brand logo"
            />
          </div>
          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-(color:--foreground)">
              {internshipInfo.student}
            </h2>
            <p className="text-sm sm:text-base text-(color:--accent) font-semibold">
              {internshipInfo.role} · {internshipInfo.company}
            </p>
            <p className="text-xs text-(color:--secondary)">
              URN: {internshipInfo.urn} · {internshipInfo.degree}
            </p>
            <p className="text-xs sm:text-sm text-(color:--secondary) pt-2 leading-relaxed max-w-2xl">
              Specializing in full-stack architecture, Python Flask application factories, React frontend systems, and resilient access-control security.
            </p>
          </div>
        </div>

        {/* Academic & Internship Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-(--border) text-xs">
          <div className="flex items-center gap-2.5 text-(color:--secondary)">
            <School className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>{internshipInfo.college}</span>
          </div>
          <div className="flex items-center gap-2.5 text-(color:--secondary)">
            <Calendar className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>{internshipInfo.duration}</span>
          </div>
          <div className="flex items-center gap-2.5 text-(color:--secondary)">
            <ShieldCheck className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>{internshipInfo.academicCourse}</span>
          </div>
          <div className="flex items-center gap-2.5 text-(color:--secondary)">
            <MapPin className="w-4 h-4 text-(color:--accent) shrink-0" />
            <span>Ludhiana, Punjab, India</span>
          </div>
        </div>
      </div>

      {/* Professional Contact Section (Replaces Certificate) */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-(color:--foreground) mt-1">
            Let&apos;s Connect.
          </h2>
          <p className="text-xs sm:text-sm text-(color:--secondary) max-w-2xl mt-1.5 leading-relaxed">
            Interested in software engineering, full-stack development, technical discussions, or building something meaningful together? Feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="p-6 rounded-2xl border border-(--border) bg-(--surface) hover:border-(--border-strong) hover:bg-(--surface-hover) transition-all duration-200 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-(--surface-secondary) text-(color:--accent) border border-(--border) flex items-center justify-center transition-colors group-hover:bg-(--accent-surface)">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-(color:--foreground)">
                      {card.title}
                    </h3>
                    <p className="text-xs text-(color:--secondary) leading-relaxed mt-1">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-(--border) space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-(color:--accent) break-all">
                    <span>{card.handle}</span>
                    {card.isEmail && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="p-1 rounded text-(color:--secondary) hover:text-(color:--foreground) cursor-pointer"
                        title="Copy Email"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-(color:--accent)" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>

                  <a
                    href={card.link}
                    target={card.isEmail ? "_self" : "_blank"}
                    rel={card.isEmail ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-(color:--foreground) group-hover:text-(color:--accent) transition-colors"
                  >
                    <span>{card.actionText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personal Engineering Philosophy */}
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
