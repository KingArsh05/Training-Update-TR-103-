import { ShieldCheck, RefreshCw, Database, Layers, CheckCircle2, Lock } from "lucide-react";

export default function ContributionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Professional Portfolio
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          Technical Contributions & Case Studies
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Comprehensive documentation of the full-stack systems, security boundaries, APIs, and user interfaces engineered during my internship at StayChat AI.
        </p>
      </div>

      {/* Two Portals Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Agent Login Portal */}
        <div className="p-6 sm:p-8 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            Agent Login Portal (Primary)
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Internal operations dashboard built for the StayChat operations and engineering team. Engineered from scratch across frontend and backend.
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-2">
            {[
              "Three-tier Role-Based Access Control (Admin, Co-Admin, Maintainer)",
              "Optimistic UI updates with automatic server error rollback",
              "Multi-collection aggregation API (/system-users across 4 collections)",
              "Bcrypt-secured account provisioning and administrative audit logging",
              "Hotel directory, Onboarding wizard, and System User management",
              "Billing, Subscriptions, CRM auto-reminders, and Pricing Plan engines",
              "Cost Intelligence and Feature Gating without redeployments",
              "Global ThemeContext dark/light theme switching with zero layout shift",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Portal */}
        <div className="p-6 sm:p-8 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            StayChat Main Portal (Supporting)
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            The core SaaS product used daily by hotel general managers and front desks for live guest communication and property controls.
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-2">
            {[
              "Staff registration endpoints (POST /users/register) with bcrypt hashing",
              "Permissions management and live status toggles (Online/Offline)",
              "Subscription plan template retrieval API (GET /subscription/current)",
              "Refactoring multi-state forms to React Hook Form (Login, Signup, Profile)",
              "Control Centre upsells and multi-tier promotion creation forms",
              "Rates and Inventory management matrix and bulk update drawers",
              "RateThresholdProtection guardrails against operational typos",
              "Contributions to MongoDB v4 flat schema architecture discussions",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Case Studies Section */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            In-Depth Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Three Architectural Case Studies
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Case 1 */}
          <div className="p-6 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Case Study 1: 3-Tier RBAC Hierarchy
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Standard tutorials check roles as simple strings. In our enterprise portal, we designed numerical weights: Admin (3), Co-Admin (2), Maintainer (1).
            </p>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#090D0B] border border-zinc-200 dark:border-[#27332C] font-mono text-[11px] space-y-1 text-zinc-600 dark:text-zinc-400">
              <div>Rule 1: Exactly 1 Master Admin</div>
              <div>Rule 2: L_actor &gt; L_target constraint</div>
              <div>Rule 3: Maintainers blocked with 403</div>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Enforced independently on both client tooltips and server endpoints to guarantee zero privilege leaks.
            </p>
          </div>

          {/* Case 2 */}
          <div className="p-6 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400 flex items-center justify-center font-bold">
              <RefreshCw className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Case Study 2: Optimistic UI Updates
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Account status toggling required an immediate 60fps feel. Waiting for network round-trips caused noticeable latency.
            </p>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#090D0B] border border-zinc-200 dark:border-[#27332C] font-mono text-[11px] space-y-1 text-zinc-600 dark:text-zinc-400">
              <div>1. State mutated optimistically</div>
              <div>2. Async PATCH sent to server</div>
              <div>3. Catch blocks revert state &amp; alert</div>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Fixed-width table containers eliminated layout shifts, delivering instant user feedback with verified safety.
            </p>
          </div>

          {/* Case 3 */}
          <div className="p-6 rounded-3xl border bg-white border-zinc-200 dark:bg-[#111815] dark:border-[#27332C] space-y-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Database className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Case Study 3: Multi-Collection Join
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              System user overview required consolidating Hotels, Wallet balances, Hotel-Users staff, and root Users into one payload.
            </p>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#090D0B] border border-zinc-200 dark:border-[#27332C] font-mono text-[11px] space-y-1 text-zinc-600 dark:text-zinc-400">
              <div>admin_map = &#123;u['UserID']: u&#125;</div>
              <div>O(1) hash lookups instead of O(N)</div>
              <div>Response time reduced to &lt;80ms</div>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Delivered clean hierarchical JSON trees to the frontend in a single performant request.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
