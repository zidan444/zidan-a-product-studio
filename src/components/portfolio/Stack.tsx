import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { HeadingReveal } from "./HeadingReveal";
import { ScrollStage } from "./ScrollStage";

type TechItem = {
  name: string;
  focus: string;
  usedIn: { label: string; slug: string }[];
};

type CapabilityGroup = {
  index: string;
  discipline: string;
  items: TechItem[];
};

const CAPABILITIES: CapabilityGroup[] = [
  {
    index: "01",
    discipline: "Languages & Core",
    items: [
      {
        name: "JavaScript",
        focus: "Application logic, DOM workflows, and async state handling.",
        usedIn: [
          { label: "GScope", slug: "gscope" },
          { label: "Blog Platform", slug: "blog-platform" },
          { label: "Real-Time Chat", slug: "realtime-chat" },
        ],
      },
      {
        name: "TypeScript",
        focus: "Type-safe interfaces, API contracts, and maintainable frontends.",
        usedIn: [{ label: "GScope", slug: "gscope" }],
      },
    ],
  },
  {
    index: "02",
    discipline: "Frontend & Mobile",
    items: [
      {
        name: "React",
        focus: "Component systems, routing, and interactive web applications.",
        usedIn: [
          { label: "Blog Platform", slug: "blog-platform" },
          { label: "Real-Time Chat", slug: "realtime-chat" },
        ],
      },
      {
        name: "Angular",
        focus: "Structured modules, enterprise dashboards, and multi-role apps.",
        usedIn: [
          { label: "GScope Ecosystem", slug: "gscope" },
          { label: "GScope Admin", slug: "gscope-admin" },
        ],
      },
      {
        name: "Ionic",
        focus: "Cross-platform mobile UI across doctor, patient, lab, and pharmacy apps.",
        usedIn: [{ label: "GScope Ecosystem", slug: "gscope" }],
      },
      {
        name: "Capacitor",
        focus: "Native Android bridge, device debugging, and production builds.",
        usedIn: [{ label: "GScope Ecosystem", slug: "gscope" }],
      },
    ],
  },
  {
    index: "03",
    discipline: "Backend & APIs",
    items: [
      {
        name: "Node.js",
        focus: "Backend services, authentication flows, and WebSocket servers.",
        usedIn: [
          { label: "Blog Platform", slug: "blog-platform" },
          { label: "Real-Time Chat", slug: "realtime-chat" },
        ],
      },
      {
        name: "Express",
        focus: "REST API design, JWT/bcrypt auth, and protected route patterns.",
        usedIn: [{ label: "Blog Platform", slug: "blog-platform" }],
      },
      {
        name: "Laravel",
        focus: "Production healthcare APIs and operational admin backends.",
        usedIn: [
          { label: "GScope Ecosystem", slug: "gscope" },
          { label: "GScope Admin", slug: "gscope-admin" },
        ],
      },
      {
        name: "REST API Integration",
        focus: "End-to-end client/server data flow, error states, and live sync.",
        usedIn: [
          { label: "GScope Ecosystem", slug: "gscope" },
          { label: "GScope Admin", slug: "gscope-admin" },
        ],
      },
    ],
  },
  {
    index: "04",
    discipline: "Data & Delivery",
    items: [
      {
        name: "MongoDB",
        focus: "Document schemas, user persistence, and message history queries.",
        usedIn: [
          { label: "Blog Platform", slug: "blog-platform" },
          { label: "Real-Time Chat", slug: "realtime-chat" },
        ],
      },
      {
        name: "Firebase",
        focus: "OTP authentication and real-time services inside production flows.",
        usedIn: [{ label: "GScope Ecosystem", slug: "gscope" }],
      },
      {
        name: "Android",
        focus: "Device-specific bug resolution and production release builds.",
        usedIn: [{ label: "GScope Ecosystem", slug: "gscope" }],
      },
      {
        name: "Git",
        focus: "Version control, branching, and collaborative production delivery.",
        usedIn: [{ label: "GScope Ecosystem", slug: "gscope" }],
      },
    ],
  },
];

export function Stack() {
  const [selectedTech, setSelectedTech] = useState<{
    discipline: string;
    item: TechItem;
  }>({
    discipline: CAPABILITIES[1].discipline,
    item: CAPABILITIES[1].items[0],
  });

  return (
    <ScrollStage id="expertise" className="py-16 sm:py-24 lg:py-28">
      <div className="shell lg:pr-28">
        {/* Chapter Header */}
        <div className="grid gap-6 border-b border-[var(--hairline-color)] pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
              05 / Expertise
            </p>
            <HeadingReveal
              lines={["Capabilities"]}
              className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--fg)]"
            />
          </div>

          <p className="text-sm leading-relaxed text-[var(--fg-muted)] md:col-span-5 md:text-right">
            Select or hover any technology to inspect how it is applied across
            production and full-stack builds.
          </p>
        </div>

        {/* Typographic Capability Matrix */}
        <div className="mt-8 border-t border-[var(--hairline-color)]">
          {CAPABILITIES.map((group) => (
            <div
              key={group.index}
              className="grid gap-4 border-b border-[var(--hairline-color)] py-7 md:grid-cols-12 md:items-baseline md:py-8"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                  {group.index}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg)]">
                  {group.discipline}
                </span>
              </div>

              <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2 md:col-span-9 md:gap-x-8">
                {group.items.map((item) => {
                  const isActive = selectedTech.item.name === item.name;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedTech({ discipline: group.discipline, item })
                        }
                        onMouseEnter={() =>
                          setSelectedTech({ discipline: group.discipline, item })
                        }
                        onFocus={() =>
                          setSelectedTech({ discipline: group.discipline, item })
                        }
                        className={cn(
                          "cursor-pointer font-display text-[clamp(1.35rem,2.8vw,2.75rem)] font-medium tracking-[-0.03em] transition-colors duration-200 focus-visible:outline-[var(--fg)]",
                          isActive
                            ? "text-[var(--fg)] underline decoration-1 underline-offset-8"
                            : "text-[var(--fg-subtle)] hover:text-[var(--fg)]",
                        )}
                      >
                        {item.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Active Capability Inspector Strip (Visible on Desktop & Mobile) */}
        <div className="mt-8 flex flex-col justify-between gap-4 border border-[var(--hairline-color)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--fg)]">
                {selectedTech.item.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                · {selectedTech.discipline}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]/85">
              {selectedTech.item.focus}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              Used in:
            </span>
            {selectedTech.item.usedIn.map((proj) => (
              <Link
                key={proj.slug}
                to="/work/$slug"
                params={{ slug: proj.slug }}
                className="border border-[var(--hairline-color)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)] focus-visible:outline-[var(--fg)]"
              >
                {proj.label} ↗
              </Link>
            ))}
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
