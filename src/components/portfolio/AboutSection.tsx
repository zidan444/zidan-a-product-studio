import { Link } from "@tanstack/react-router";
import { HeadingReveal } from "./HeadingReveal";
import { ScrollStage } from "./ScrollStage";

const PRINCIPLES = [
  {
    n: "01",
    title: "Understand First",
    body: "Read requirements and map the real user flow before writing a single component. No guessing what the product should do.",
  },
  {
    n: "02",
    title: "Live State Early",
    body: "Build feature-by-feature with real APIs and live state wired in from the start rather than disposable static mockups.",
  },
  {
    n: "03",
    title: "Hunt Edge Cases",
    body: "Handle empty states, error boundaries, and every device width. The 80% build is never the finished product.",
  },
  {
    n: "04",
    title: "Ship to Real Devices",
    body: "Test on real Android hardware and production widths before handoff — correctness and responsiveness over novelty.",
  },
];

const FOCUS_AREAS = [
  {
    label: "Systems",
    value: "Multi-role web & mobile ecosystems",
  },
  {
    label: "Architecture",
    value: "REST APIs, auth flows & data modeling",
  },
  {
    label: "Craft",
    value: "Responsive interfaces & edge-case reliability",
  },
];

const PRODUCTION_SNAPSHOT = [
  { metric: "08", label: "Connected Healthcare Modules" },
  { metric: "Web + Android", label: "Multi-Platform Delivery" },
  { metric: "MEAN + Ionic", label: "Production Core Stack" },
  { metric: "End-to-End", label: "API, Auth & UI Ownership" },
];

const SKILL_PROOFS = [
  {
    skill: "Multi-Role Auth & RBAC",
    proof: "Role-scoped dashboards across hospitals, doctors & admins.",
    slug: "gscope-admin",
    project: "GScope Admin",
  },
  {
    skill: "Android & WebView Debugging",
    proof: "Resolved production OTP, reCAPTCHA & keyboard focus quirks.",
    slug: "gscope",
    project: "GScope Ecosystem",
  },
  {
    skill: "Real-Time Socket.io & JWT",
    proof: "Authenticated WebSocket rooms with MongoDB persistence.",
    slug: "realtime-chat",
    project: "Real-Time Chat",
  },
] as const;

export function AboutSection() {
  return (
    <ScrollStage id="about" className="py-16 sm:py-24 lg:py-28">
      <div className="shell lg:pr-28">
        {/* Chapter Header */}
        <div className="grid gap-6 border-b border-[var(--hairline-color)] pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
              06 / About
            </p>
            <HeadingReveal
              lines={["Engineering Approach"]}
              className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--fg)]"
            />
          </div>
          <p className="text-sm leading-relaxed text-[var(--fg-muted)] md:col-span-5 md:text-right">
            Based in India — focused on building maintainable software that
            holds up in production.
          </p>
        </div>

        {/* Asymmetric Statement + Journey */}
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--fg)] sm:text-3xl">
              I work on both sides of the stack — interfaces that hold up across
              devices, and the APIs and data layers that power them.
            </p>

            <dl className="mt-8 grid gap-4 border-t border-[var(--hairline-color)] pt-6 sm:grid-cols-3">
              {FOCUS_AREAS.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[var(--fg)]/85">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px] md:col-span-5 md:col-start-8">
            <p>
              My path started with full-stack MERN applications — designing REST
              endpoints, JWT authentication, and WebSocket messaging — before
              moving into production healthcare software at Dockcode Infotech.
            </p>
            <p>
              Shipping the GScope ecosystem across mobile apps and web dashboards
              taught me to care deeply about real-world constraints: OTP flows,
              multi-role permissions, Android device quirks, and clean API
              contracts.
            </p>
          </div>
        </div>

        {/* Quantified Production Snapshot */}
        <dl className="mt-12 grid border-t border-l border-[var(--hairline-color)] bg-[var(--surface)]/50 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTION_SNAPSHOT.map((item) => (
            <div
              key={item.label}
              className="border-r border-b border-[var(--hairline-color)] px-5 py-5"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                {item.label}
              </dt>
              <dd className="mt-2 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[var(--fg)] sm:text-3xl">
                {item.metric}
              </dd>
            </div>
          ))}
        </dl>

        {/* 4 Engineering Principles (Architectural Grid) */}
        <ol className="mt-14 grid border-t border-l border-[var(--hairline-color)] sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => (
            <li
              key={p.n}
              className="border-r border-b border-[var(--hairline-color)] p-5 transition-colors duration-200 hover:bg-[var(--surface)] sm:p-6"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">
                {p.n}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[var(--fg)]">
                {p.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-[13px]">
                {p.body}
              </p>
            </li>
          ))}
        </ol>

        {/* Skill-to-Proof Highlights */}
        <div className="mt-12 grid border-t border-l border-[var(--hairline-color)] md:grid-cols-3">
          {SKILL_PROOFS.map((item) => (
            <Link
              key={item.slug}
              to="/work/$slug"
              params={{ slug: item.slug }}
              viewTransition
              className="group flex flex-col justify-between border-r border-b border-[var(--hairline-color)] p-5 transition-colors duration-200 hover:bg-[var(--fg)] focus-visible:outline-[var(--fg)] sm:p-6"
            >
              <div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors group-hover:text-[var(--bg)]/75">
                  Verified In · {item.project}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--bg)]">
                  {item.skill}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)] transition-colors group-hover:text-[var(--bg)]/85 sm:text-[13px]">
                  {item.proof}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors group-hover:text-[var(--bg)]">
                Inspect Proof ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </ScrollStage>
  );
}
