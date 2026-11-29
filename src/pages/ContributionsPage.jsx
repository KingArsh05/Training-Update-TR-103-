import { CheckCircle2, Shield, Lock, Users, Server, Globe } from "lucide-react";

export default function ContributionsPage() {
  const portals = [
    {
      name: "Agent Login Portal",
      tagline: "Primary Contribution · Dedicated authentication & operations gateway",
      description:
        "Engineered the front-facing agent interface with lightweight session caching, custom pin pad interactions, real-time agent presence toggles, and responsive hotel branding themes.",
      features: [
        "Light/Dark theme selector with immediate local storage persistence",
        "Cryptographic token storage & automatic refresh interceptors",
        "Agent presence state (Available, Away, Offline) with server push updates",
        "Zero-latency UI feedback with defensive error boundary fallbacks",
      ],
      stack: ["React 18", "Tailwind CSS", "Vite", "RESTful APIs", "JWT"],
      screenshot: "/assets/Agent-Login/dashboard.png",
      screenshotAlt: "StayChat Agent Login Portal Dashboard",
    },
    {
      name: "Main Management Portal",
      tagline: "Supporting Contribution · Central enterprise operations hub",
      description:
        "Contributed to the multi-tenant hotel administration console: managing guest conversations, rates & inventory updates, role permissions, and audit trails.",
      features: [
        "React Hook Form controlled interfaces with validation schemas",
        "Hotel rates & inventory calendar matrix with batch update capability",
        "Role-based navigation menu filtering based on verified JWT claims",
        "Audit trail logs visualization with timestamp and user attribution",
      ],
      stack: ["React 18", "Flask Blueprints", "MongoDB", "Docker", "Tailwind CSS"],
      screenshot: "/assets/Main-Portal/chats.png",
      screenshotAlt: "StayChat Main Portal Live Guest Conversations",
    },
  ];

  const rbacRoles = [
    {
      role: "Platform SuperAdmin",
      scope: "Cross-organization master control",
      permissions: [
        "Create, suspend, or provision new hotel tenant accounts",
        "Access system-wide analytics, token quotas, and audit logs",
        "Configure third-party LLM engine keys & fallback routing",
      ],
      color: "border-purple-500/30 bg-purple-500/5 text-purple-700 dark:text-purple-300",
    },
    {
      role: "Hotel Admin",
      scope: "Property-level operational administration",
      permissions: [
        "Manage hotel staff accounts, agent shifts, and department assignments",
        "Modify pricing tiers, availability policies, and automated responses",
        "View revenue metrics and guest satisfaction NPS reports",
      ],
      color: "border-(--accent) bg-(--accent-surface) text-(color:--accent)",
    },
    {
      role: "Front-desk Agent",
      scope: "Day-to-day guest messaging & ticket fulfillment",
      permissions: [
        "Respond to active guest chat threads in real time",
        "Create maintenance requests, room service orders, and concierge notes",
        "Update guest room assignment tags and profile preferences",
      ],
      color: "border-blue-500/30 bg-blue-500/5 text-blue-700 dark:text-blue-300",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
      {/* Intro */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
          Key Engineering Deliverables
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(color:--foreground)">
          Core Technical Contributions
        </h1>
        <p className="text-sm sm:text-base text-(color:--secondary) max-w-2xl leading-relaxed">
          Detailed overview of the two software portals developed, security architecture implemented, and full-stack solutions delivered during the industrial training.
        </p>
      </div>

      {/* 2 Product Portals with Verified Screenshots */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
            Enterprise Software
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-(color:--foreground)">
            Two Production Portals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portals.map((portal) => (
            <div
              key={portal.name}
              className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface) flex flex-col justify-between space-y-6 shadow-sm"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-(--surface-secondary) text-(color:--accent) border border-(--border) flex items-center justify-center font-bold">
                  <Globe className="w-5 h-5" />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-(color:--foreground)">
                    {portal.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-(color:--accent) mt-0.5">
                    {portal.tagline}
                  </p>
                </div>

                {/* Portal Interface Screenshot Preview */}
                <div className="rounded-2xl border border-(--border) overflow-hidden bg-(--surface-secondary) shadow-xs group">
                  <img
                    src={portal.screenshot}
                    alt={portal.screenshotAlt}
                    loading="lazy"
                    className="w-full h-44 sm:h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
                  {portal.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-(--border)">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-(color:--muted) block">
                    Key Features Developed
                  </span>
                  <ul className="space-y-1.5">
                    {portal.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-(color:--secondary)">
                        <CheckCircle2 className="w-3.5 h-3.5 text-(color:--accent) shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-(--border)">
                <span className="text-[10px] font-bold uppercase tracking-wider text-(color:--muted) block mb-2">
                  Technology Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {portal.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded text-[11px] font-mono border border-(--border) bg-(--surface-secondary) text-(color:--secondary)"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Tier RBAC Architecture */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
            Security &amp; Authorization
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-(color:--foreground)">
            3-Tier RBAC Hierarchy
          </h2>
          <p className="text-xs sm:text-sm text-(color:--secondary) max-w-2xl mt-1">
            Built granular authorization mechanisms ensuring least-privilege access across tenant organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rbacRoles.map((r) => (
            <div
              key={r.role}
              className={`p-6 rounded-2xl border ${r.color} space-y-4 shadow-xs`}
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 shrink-0" />
                <h3 className="font-bold text-base sm:text-lg">
                  {r.role}
                </h3>
              </div>

              <p className="text-xs opacity-90 leading-relaxed font-semibold">
                Scope: {r.scope}
              </p>

              <div className="pt-3 border-t border-current/20 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider block opacity-75">
                  Enforced Capabilities
                </span>
                <ul className="space-y-1.5 text-xs opacity-90">
                  {r.permissions.map((p, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Lock className="w-3 h-3 shrink-0 mt-0.5 opacity-70" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Engineering Highlights */}
      <section className="p-6 sm:p-8 rounded-3xl border border-(--border) bg-(--surface) space-y-6 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-(color:--accent)">
            Backend Infrastructure
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-(color:--foreground)">
            Architecture Highlights &amp; Patterns
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-(color:--foreground)">
              <Server className="w-4 h-4 text-(color:--accent)" />
              <span>Flask App Factory</span>
            </div>
            <p className="text-(color:--secondary) leading-relaxed">
              Implemented modular Blueprint structure separating auth routes, hotel management endpoints, and webhook listeners into clean decoupled units.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-(color:--foreground)">
              <Lock className="w-4 h-4 text-(color:--accent)" />
              <span>bcrypt Salting</span>
            </div>
            <p className="text-(color:--secondary) leading-relaxed">
              Enforced high-entropy salt rounds on password ingestion, eliminating plaintext vulnerability risks and guarding credentials against rainbow attacks.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-(color:--foreground)">
              <Users className="w-4 h-4 text-(color:--accent)" />
              <span>Multi-Tenant Schema</span>
            </div>
            <p className="text-(color:--secondary) leading-relaxed">
              Designed MongoDB collections with compound index keys on hotel_id, enforcing automatic tenant query scoping at the database driver layer.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
