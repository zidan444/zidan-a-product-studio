import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { contact, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { HeadingReveal } from "./HeadingReveal";
import { ScrollStage } from "./ScrollStage";

type WorkKind = "all" | "professional" | "personal";

type WorkEntry = {
  number: string;
  slug: string | null;
  kind: "professional" | "personal";
  year: string;
  title: string;
  category: string;
  stack: string[];
  summary: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  nda?: boolean;
  githubUrl?: string;
  liveUrl?: string;
};

const WORK_ENTRIES: WorkEntry[] = [
  ...projects.map((p, idx) => ({
    number: String(idx + 1).padStart(3, "0"),
    slug: p.slug,
    kind: p.kind,
    year: p.year,
    title: p.title,
    category: p.context,
    stack: p.stack,
    summary: p.summary,
    image: p.image,
    imageAlt: p.imageAlt,
    nda: p.nda,
    githubUrl: p.githubUrl,
    liveUrl: p.liveUrl,
  })),
  {
    number: "005",
    slug: null,
    kind: "personal",
    year: "GitHub",
    title: "Open Source & Full-Stack Repos",
    category: "GitHub (@zidan444)",
    stack: ["TypeScript", "React", "Node.js", "REST APIs"],
    summary:
      "Additional full-stack repositories, API utilities, and interface experiments published on GitHub.",
    href: contact.github,
  },
];

const FILTERS: { id: WorkKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "professional", label: "Production" },
  { id: "personal", label: "Personal" },
];

export function Work() {
  const [filter, setFilter] = useState<WorkKind>("all");
  const [selectedNum, setSelectedNum] = useState<string>(WORK_ENTRIES[0].number);
  const [isHoveringList, setIsHoveringList] = useState(false);

  const visibleEntries =
    filter === "all"
      ? WORK_ENTRIES
      : WORK_ENTRIES.filter((e) => e.kind === filter);

  const activeEntry =
    visibleEntries.find((e) => e.number === selectedNum) ??
    visibleEntries[0] ??
    WORK_ENTRIES[0];

  const handleFilterChange = (next: WorkKind) => {
    setFilter(next);
    const first =
      next === "all"
        ? WORK_ENTRIES[0]
        : WORK_ENTRIES.find((e) => e.kind === next);
    if (first) setSelectedNum(first.number);
  };

  return (
    <ScrollStage id="work" className="py-16 sm:py-24 lg:py-28">
      <div className="shell lg:pr-28">
        {/* Chapter Header + Minimal Filter Tabs */}
        <div className="grid gap-6 border-b border-[var(--hairline-color)] pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
              02 / Selected Work
            </p>
            <HeadingReveal
              lines={["Project Index"]}
              className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--fg)]"
            />
          </div>

          <div className="flex flex-col gap-4 md:col-span-5 md:items-end">
            <p className="text-sm leading-relaxed text-[var(--fg-muted)] md:text-right">
              Production healthcare systems and full-stack applications — hover
              to preview, select to open case study.
            </p>
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex items-center border border-[var(--hairline-color)]"
            >
              {FILTERS.map((tab) => {
                const count =
                  tab.id === "all"
                    ? WORK_ENTRIES.length
                    : WORK_ENTRIES.filter((e) => e.kind === tab.id).length;
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(tab.id)}
                    className={cn(
                      "px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-[var(--fg)]",
                      active
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                    )}
                  >
                    {tab.label} ({String(count).padStart(2, "0")})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Directory + Live Editorial Preview Split */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Minimal Project Directory */}
          <ul
            className="border-t border-[var(--hairline-color)] lg:col-span-8"
            onMouseEnter={() => setIsHoveringList(true)}
            onMouseLeave={() => setIsHoveringList(false)}
          >
            {visibleEntries.map((entry) => {
              const isHighlighted =
                isHoveringList && selectedNum === entry.number;
              const isDimmed = isHoveringList && !isHighlighted;
              const isPreviewed = activeEntry.number === entry.number;

              const rowContent = (
                <div
                  className={cn(
                    "group px-3 py-5 transition-colors duration-200 sm:px-4 sm:py-6",
                    isHighlighted
                      ? "bg-[var(--fg)] text-[var(--bg)]"
                      : "text-[var(--fg)]",
                  )}
                >
                  <div className="grid grid-cols-12 items-center gap-3">
                    <span
                      className={cn(
                        "col-span-2 font-mono text-[11px] tracking-[0.14em] transition-colors duration-200 sm:col-span-1",
                        isHighlighted
                          ? "text-[var(--bg)]/80"
                          : isPreviewed
                            ? "text-[var(--fg)]"
                            : "text-[var(--fg-muted)]",
                      )}
                    >
                      {entry.number}
                    </span>

                    <div className="col-span-8 sm:col-span-5">
                      <span
                        className={cn(
                          "block font-display text-base font-semibold uppercase tracking-[-0.02em] transition-transform duration-200 sm:text-lg",
                          isHighlighted
                            ? "translate-x-1 text-[var(--bg)]"
                            : "text-[var(--fg)]",
                        )}
                      >
                        {entry.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200",
                          isHighlighted
                            ? "text-[var(--bg)]/75"
                            : "text-[var(--fg-muted)]",
                        )}
                      >
                        {entry.category} · {entry.year}
                      </span>
                    </div>

                    <div className="hidden sm:col-span-5 sm:block">
                      <span
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-200",
                          isHighlighted
                            ? "text-[var(--bg)]/75"
                            : "text-[var(--fg-muted)]",
                        )}
                      >
                        {entry.stack.slice(0, 4).join(" · ")}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "col-span-2 flex justify-end font-mono text-sm transition-colors duration-200 sm:col-span-1",
                        isHighlighted
                          ? "text-[var(--bg)]"
                          : "text-[var(--fg-muted)]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-block transition-transform duration-200",
                          isHighlighted && "translate-x-0.5 -translate-y-0.5",
                        )}
                      >
                        ↗
                      </span>
                    </span>
                  </div>

                  {/* Mobile / Tablet Inline Context */}
                  <div className="mt-3 pl-[16.666%] lg:hidden">
                    <p
                      className={cn(
                        "text-xs leading-relaxed",
                        isHighlighted
                          ? "text-[var(--bg)]/80"
                          : "text-[var(--fg-muted)]",
                      )}
                    >
                      {entry.summary}
                    </p>
                    <p
                      className={cn(
                        "mt-2 font-mono text-[10px] uppercase tracking-[0.12em] sm:hidden",
                        isHighlighted
                          ? "text-[var(--bg)]/75"
                          : "text-[var(--fg-subtle)]",
                      )}
                    >
                      {entry.stack.slice(0, 4).join(" · ")}
                    </p>
                  </div>
                </div>
              );

              return (
                <li
                  key={entry.number}
                  className={cn(
                    "border-b border-[var(--hairline-color)] transition-opacity duration-200",
                    isDimmed ? "opacity-45" : "opacity-100",
                  )}
                  onMouseEnter={() => {
                    setIsHoveringList(true);
                    setSelectedNum(entry.number);
                  }}
                  onFocus={() => {
                    setIsHoveringList(true);
                    setSelectedNum(entry.number);
                  }}
                >
                  {entry.slug ? (
                    <Link
                      to="/work/$slug"
                      params={{ slug: entry.slug }}
                      viewTransition
                      className="block focus-visible:outline-[var(--fg)]"
                    >
                      {rowContent}
                    </Link>
                  ) : (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block focus-visible:outline-[var(--fg)]"
                    >
                      {rowContent}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right: Interactive Editorial Preview Panel (Desktop) */}
          <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
            <div className="border border-[var(--hairline-color)] bg-[var(--surface)] p-3">
              {activeEntry.image ? (
                <div className="group/img relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-deep)]">
                  <img
                    key={activeEntry.number}
                    src={activeEntry.image}
                    alt={activeEntry.imageAlt ?? activeEntry.title}
                    loading="lazy"
                    decoding="async"
                    className="swiss-img-in h-full w-full object-cover"
                  />
                  {activeEntry.slug && (
                    <Link
                      to="/work/$slug"
                      params={{ slug: activeEntry.slug }}
                      viewTransition
                      aria-label={`Open ${activeEntry.title} case study`}
                      className="absolute inset-0 flex items-end justify-end p-2.5"
                    >
                      <span className="border border-[var(--fg)] bg-[var(--bg)]/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg)] opacity-0 transition-opacity duration-200 group-hover/img:opacity-100">
                        View Case Study ↗
                      </span>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col justify-between border border-[var(--hairline-color)] bg-[var(--bg)] p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                    GitHub Archive
                  </span>
                  <p className="font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[var(--fg)]">
                    @zidan444
                  </p>
                </div>
              )}

              <div className="mt-3 border-t border-[var(--hairline-color)] pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)]">
                    {activeEntry.number} / {activeEntry.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                    {activeEntry.year}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {activeEntry.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeEntry.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--hairline-color)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--fg-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline-color)] pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeEntry.slug ? (
                      <Link
                        to="/work/$slug"
                        params={{ slug: activeEntry.slug }}
                        viewTransition
                        className="inline-flex items-center gap-2 border border-[var(--fg)] bg-[var(--fg)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bg)] transition-colors duration-200 hover:bg-transparent hover:text-[var(--fg)] focus-visible:outline-[var(--fg)]"
                      >
                        Open Case Study ↗
                      </Link>
                    ) : (
                      <a
                        href={activeEntry.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-[var(--fg)] bg-[var(--fg)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bg)] transition-colors duration-200 hover:bg-transparent hover:text-[var(--fg)] focus-visible:outline-[var(--fg)]"
                      >
                        View on GitHub ↗
                      </a>
                    )}

                    {activeEntry.githubUrl && (
                      <a
                        href={activeEntry.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[var(--hairline-color)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)] transition-colors hover:border-[var(--fg)] focus-visible:outline-[var(--fg)]"
                      >
                        GitHub ↗
                      </a>
                    )}

                    {activeEntry.liveUrl && (
                      <a
                        href={activeEntry.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[var(--hairline-color)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)] transition-colors hover:border-[var(--fg)] focus-visible:outline-[var(--fg)]"
                      >
                        Live ↗
                      </a>
                    )}

                    {activeEntry.nda && (
                      <span className="border border-[var(--hairline-color)] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                        Production · NDA
                      </span>
                    )}
                  </div>

                  {(activeEntry.slug === "gscope" ||
                    activeEntry.slug === "gscope-admin") && (
                    <a
                      href="#gscope"
                      className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                    >
                      Ecosystem ↓
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </ScrollStage>
  );
}
