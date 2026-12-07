import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import ambulanceCollage from "@/assets/ambulance collage.png";
import deliveryCollage from "@/assets/delivaary collage.jpg";
import doctorCollage from "@/assets/doctor collage.jpeg";
import hospitalCollage from "@/assets/hospital app collage.jpg";
import labCollage from "@/assets/lab collage.jpeg";
import pharmacyCollage from "@/assets/pharmacy collage.jpg";
import adminShowcase from "@/assets/secondary resize.png";
import userCollage from "@/assets/user collage.jpeg";
import { getProject, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Case study unavailable" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    const title = `${project.title} — Case Study | Zidan Ahammed`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: CaseStudyMissing,
  component: CaseStudy,
});

function CaseStudyMissing() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-[var(--bg)] px-6 py-24 text-[var(--fg)]">
      <div className="shell">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          404
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
          Case study not found
        </h1>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border border-[var(--fg)] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
        >
          ← Back to portfolio
        </Link>
      </div>
    </main>
  );
}

function CaseStudy() {
  const { project } = Route.useLoaderData();
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null,
  );

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(currentIdx - 1 + projects.length) % projects.length];
  const next = projects[(currentIdx + 1) % projects.length];
  const isGscope = project.slug === "gscope";

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300 selection:bg-[var(--fg)] selection:text-[var(--bg)]">
      {/* Persistent Case Study Top Bar */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-[var(--hairline-color)] bg-[var(--bg)]/95 backdrop-blur-sm transition-colors duration-300">
        <div className="shell flex h-14 items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-opacity hover:opacity-70 focus-visible:outline-[var(--fg)] sm:text-[11px]"
          >
            ← Zidan Ahammed
          </Link>

          {/* Quick Case Study Switcher */}
          <nav
            aria-label="Switch case study"
            className="hidden items-center gap-1 border border-[var(--hairline-color)] sm:flex"
          >
            {projects.map((p) => {
              const active = p.slug === project.slug;
              return (
                <Link
                  key={p.slug}
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className={cn(
                    "px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                    active
                      ? "bg-[var(--fg)] text-[var(--bg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  )}
                >
                  {p.index}
                </Link>
              );
            })}
          </nav>

          {/* Case Study Label */}
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] sm:text-[11px]">
            {project.index} / Case Study
          </span>
        </div>
      </div>

      <main className="pt-24 pb-20 sm:pt-32">
        {/* Case Study Header */}
        <header className="shell pb-10 sm:pb-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
            {project.index} / {project.context} · {project.year}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.35rem,6.5vw,5.75rem)] font-bold uppercase leading-[0.89] tracking-[-0.045em] text-[var(--fg)]">
            {project.title}
          </h1>

          <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
            <p className="text-base leading-relaxed text-[var(--fg)]/85 sm:text-lg md:col-span-7">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 md:col-span-5 md:justify-end">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--hairline-color)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 4-Column Quick Spec Strip */}
          <dl className="mt-10 grid grid-cols-2 border-t border-l border-[var(--hairline-color)] sm:grid-cols-4">
            <div className="border-r border-b border-[var(--hairline-color)] p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Context
              </dt>
              <dd className="mt-1.5 text-xs font-medium text-[var(--fg)] sm:text-sm">
                {project.context}
              </dd>
            </div>
            <div className="border-r border-b border-[var(--hairline-color)] p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Origin
              </dt>
              <dd className="mt-1.5 text-xs font-medium text-[var(--fg)] sm:text-sm">
                {project.year}
              </dd>
            </div>
            <div className="border-r border-b border-[var(--hairline-color)] p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Primary Stack
              </dt>
              <dd className="mt-1.5 text-xs font-medium text-[var(--fg)] sm:text-sm">
                {project.stack.slice(0, 3).join(" · ")}
              </dd>
            </div>
            <div className="border-r border-b border-[var(--hairline-color)] p-4">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Scope
              </dt>
              <dd className="mt-1.5 text-xs font-medium text-[var(--fg)] sm:text-sm">
                {project.kind === "professional"
                  ? "Production Software"
                  : "Full-Stack Build"}
              </dd>
            </div>
          </dl>

          {(project.nda || project.githubUrl || project.liveUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bg)] transition-colors hover:bg-transparent hover:text-[var(--fg)] focus-visible:outline-[var(--fg)]"
                >
                  GitHub Repository ↗
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--hairline-color)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)] transition-colors hover:border-[var(--fg)] focus-visible:outline-[var(--fg)]"
                >
                  Live Demo ↗
                </a>
              )}
              {project.nda && (
                <span className="border border-[var(--hairline-color)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  Production · NDA Protected
                </span>
              )}
            </div>
          )}
        </header>

        {/* Hero Visual Stage (Click to Expand) */}
        <div className="shell">
          <button
            type="button"
            onClick={() =>
              setLightbox({ src: project.image, alt: project.imageAlt })
            }
            className="group relative block w-full cursor-zoom-in border border-[var(--hairline-color)] bg-[var(--surface)] p-2 text-left transition-colors hover:border-[var(--fg)]/45 focus-visible:outline-[var(--fg)] sm:p-3"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface-deep)] sm:aspect-[16/9]">
              <img
                src={project.image}
                alt={project.imageAlt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                style={{ viewTransitionName: `project-image-${project.slug}` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between px-0.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {project.title} — Primary Interface
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)]">
                Click to Expand ⤢
              </span>
            </div>
          </button>
        </div>

        {/* Product Overview, Role & Technical Features */}
        <div className="shell mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <Chapter step="01" label="Product Overview" className="md:col-span-12">
            <p className="max-w-3xl font-display text-xl font-medium leading-[1.3] tracking-[-0.02em] text-[var(--fg)] sm:text-2xl">
              {project.product}
            </p>
          </Chapter>

          {isGscope && (
            <Chapter
              step="02"
              label="Ecosystem Collages & Surfaces"
              className="md:col-span-12"
            >
              <GScopeModuleGallery onExpand={setLightbox} />
            </Chapter>
          )}

          <Chapter
            step={isGscope ? "03" : "02"}
            label={isGscope ? "My Contribution" : "Engineering Role"}
            className="md:col-span-7"
          >
            <ul className="border-t border-[var(--hairline-color)]">
              {project.role.map((r, i) => (
                <li
                  key={r}
                  className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2 border-b border-[var(--hairline-color)] py-4 text-sm leading-relaxed text-[var(--fg)]/85 sm:text-[15px]"
                >
                  <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Chapter>

          <Chapter
            step={isGscope ? "04" : "03"}
            label="Key Capabilities"
            className="md:col-span-5"
          >
            <ul className="border-t border-[var(--hairline-color)]">
              {project.features.map((f, i) => (
                <li
                  key={f}
                  className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2 border-b border-[var(--hairline-color)] py-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]"
                >
                  <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Chapter>
        </div>

        {/* GScope Production Debugging Deep Dive / Other Projects Architecture Flow */}
        {isGscope ? (
          <GscopeDeepDive />
        ) : (
          <ProjectArchitectureFlow key={project.slug} slug={project.slug} />
        )}

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="shell mt-24 border-t border-[var(--hairline-color)] pt-10 md:mt-32"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {prev && (
              <Link
                to="/work/$slug"
                params={{ slug: prev.slug }}
                className="group border border-[var(--hairline-color)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)] focus-visible:outline-[var(--fg)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  ← Previous Project
                </span>
                <p className="mt-3 font-display text-xl font-bold uppercase tracking-[-0.03em] sm:text-2xl">
                  {prev.title}
                </p>
              </Link>
            )}
            {next && (
              <Link
                to="/work/$slug"
                params={{ slug: next.slug }}
                className="group border border-[var(--hairline-color)] bg-[var(--surface)] p-6 text-right transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)] focus-visible:outline-[var(--fg)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  Next Project →
                </span>
                <p className="mt-3 font-display text-xl font-bold uppercase tracking-[-0.03em] sm:text-2xl">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </nav>

        {/* Closing Colophon */}
        <footer className="shell mt-16 flex flex-col gap-3 border-t border-[var(--hairline-color)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            ← Back to Full Portfolio
          </Link>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            Zidan Ahammed · Full-Stack Developer
          </p>
        </footer>
      </main>

      {/* Fullscreen Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded interface preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            className="relative max-h-[90vh] max-w-6xl border border-white/20 bg-[#0A0A0A] p-2 sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between gap-4 px-1">
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                {lightbox.alt}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="cursor-pointer border border-white/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
              >
                Close [Esc]
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[78vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

const GSCOPE_SURFACES = [
  {
    id: "doctor",
    name: "Doctor",
    platform: "App",
    note: "Consultation scheduling, patient records, and prescription flows.",
    image: doctorCollage,
  },
  {
    id: "patient",
    name: "Patient",
    platform: "App",
    note: "Appointment booking, live consultations, and care access.",
    image: userCollage,
  },
  {
    id: "laboratory",
    name: "Laboratory",
    platform: "App",
    note: "Diagnostic test requests, sample tracking, and lab workflows.",
    image: labCollage,
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    platform: "App",
    note: "Prescription order fulfillment and inventory management.",
    image: pharmacyCollage,
  },
  {
    id: "ambulance",
    name: "Ambulance",
    platform: "App",
    note: "Emergency dispatch and hospital intake coordination.",
    image: ambulanceCollage,
  },
  {
    id: "delivery",
    name: "Delivery Partner",
    platform: "App",
    note: "Last-mile medicine and healthcare delivery logistics.",
    image: deliveryCollage,
  },
  {
    id: "hospital",
    name: "Hospital",
    platform: "Web + App",
    note: "Administrative and operational workflows across web and mobile.",
    image: hospitalCollage,
  },
  {
    id: "admin",
    name: "Admin Dashboard",
    platform: "Web Only",
    note: "Central web command dashboard overseeing all operational surfaces.",
    image: adminShowcase,
  },
] as const;

function GScopeModuleGallery({
  onExpand,
}: {
  onExpand: (item: { src: string; alt: string }) => void;
}) {
  const [activeId, setActiveId] = useState<string>("doctor");
  const active =
    GSCOPE_SURFACES.find((s) => s.id === activeId) ?? GSCOPE_SURFACES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      <div className="grid grid-cols-1 border-t border-l border-[var(--hairline-color)] sm:grid-cols-2 lg:col-span-7">
        {GSCOPE_SURFACES.map((surface, i) => {
          const isSelected = surface.id === activeId;
          return (
            <button
              key={surface.id}
              type="button"
              onClick={() => setActiveId(surface.id)}
              className={cn(
                "flex flex-col justify-between border-r border-b border-[var(--hairline-color)] p-4 text-left transition-colors duration-200 focus-visible:outline-[var(--fg)]",
                isSelected
                  ? "bg-[var(--fg)] text-[var(--bg)]"
                  : "hover:bg-[var(--fg)]/[0.05]",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[10px] opacity-70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]",
                    isSelected
                      ? "border-[var(--bg)]/30"
                      : "border-[var(--hairline-color)] opacity-75",
                  )}
                >
                  {surface.platform}
                </span>
              </div>
              <p className="mt-3 font-display text-base font-semibold uppercase tracking-[-0.02em]">
                {surface.name}
              </p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between border border-[var(--hairline-color)] bg-[var(--surface)] p-4 lg:col-span-5">
        {"image" in active && active.image ? (
          <button
            type="button"
            onClick={() =>
              onExpand({
                src: active.image,
                alt: `GScope ${active.name} (${active.platform})`,
              })
            }
            className="group block w-full cursor-zoom-in text-left"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-deep)]">
              <img
                key={active.id}
                src={active.image}
                alt={`GScope ${active.name} interface collage`}
                loading="lazy"
                decoding="async"
                className="swiss-img-in h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </button>
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-between border border-[var(--hairline-color)] bg-[var(--bg)] p-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              {active.platform}
            </span>
            <p className="font-display text-xl font-bold uppercase tracking-[-0.03em] text-[var(--fg)]">
              {active.name}
            </p>
          </div>
        )}

        <div className="mt-4 border-t border-[var(--hairline-color)] pt-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--fg)]">
              {active.name} ({active.platform})
            </span>
            {"image" in active && active.image && (
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Click image to zoom ⤢
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
            {active.note}
          </p>
        </div>
      </div>
    </div>
  );
}

const FLOW_STAGES = [
  {
    step: "Authentication",
    phase: "Problem",
    detail:
      "OTP authentication started cleanly, then handed off to reCAPTCHA verification on mobile devices.",
  },
  {
    step: "reCAPTCHA",
    phase: "Problem",
    detail:
      "Verification ran inside a native Android WebView transition that behaved differently in production builds than in local dev.",
  },
  {
    step: "Android lifecycle",
    phase: "Investigation",
    detail:
      "Returning from the challenge triggered Android activity lifecycle events that shifted WebView focus.",
  },
  {
    step: "Keyboard / input",
    phase: "Investigation",
    detail:
      "Soft keyboard state changes and native input handling caused OTP fields to drop or ignore keystrokes.",
  },
  {
    step: "Angular state",
    phase: "Solution",
    detail:
      "Angular's change detection fell out of sync after native events; added explicit zone/change-detection triggers and native input bridging.",
  },
  {
    step: "Recovery",
    phase: "Solution",
    detail:
      "Implemented OTP state polling, fallback recovery, and Android-specific configuration adjustments for reliable production sign-in.",
  },
] as const;

function GscopeDeepDive() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStage = FLOW_STAGES[activeStepIdx] ?? FLOW_STAGES[0];

  return (
    <div className="shell mt-20 space-y-16 md:mt-28">
      <div className="border-t border-[var(--hairline-color)] pt-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg)]">
            05
          </span>
          <span
            className="h-px w-8 bg-[var(--hairline-color)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            Production Debugging Case Study
          </span>
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[var(--fg)] sm:text-3xl">
          Resolving Android OTP &amp; WebView Lifecycle Sync
        </h2>

        {/* Interactive Flow Pipeline */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {FLOW_STAGES.map((stage, i) => {
            const active = i === activeStepIdx;
            return (
              <div key={stage.step} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStepIdx(i)}
                  className={cn(
                    "cursor-pointer border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-[var(--fg)]",
                    active
                      ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                      : "border-[var(--hairline-color)] text-[var(--fg-muted)] hover:border-[var(--fg)]/50 hover:text-[var(--fg)]",
                  )}
                >
                  {String(i + 1).padStart(2, "0")} {stage.step}
                </button>
                {i < FLOW_STAGES.length - 1 && (
                  <span
                    className="font-mono text-xs text-[var(--fg-subtle)]"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Stage Highlight */}
        <div className="mt-4 border border-[var(--hairline-color)] bg-[var(--surface)] p-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            {currentStage.phase} — {currentStage.step}
          </span>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]/90">
            {currentStage.detail}
          </p>
        </div>

        {/* Problem / Investigation / Solution 3-Column Grid */}
        <div className="mt-8 grid grid-cols-1 border-t border-l border-[var(--hairline-color)] md:grid-cols-3">
          {[
            {
              label: "Problem",
              body: "Authentication and OTP input behaved inconsistently across Android devices after the reCAPTCHA flow. The issue surfaced in production, not in the development environment.",
            },
            {
              label: "Investigation",
              body: "The issue involved Android activity lifecycle behavior, keyboard state changes affecting the native WebView, native input handling differences, and Angular's change detection falling out of sync after native events.",
            },
            {
              label: "Solution",
              body: "Implemented recovery and cleanup logic across the authentication flow. Added native-to-Angular input bridging, explicit change detection triggers, polling and fallback behavior for OTP state, and Android-specific configuration adjustments.",
            },
          ].map((block) => (
            <div
              key={block.label}
              className="border-r border-b border-[var(--hairline-color)] p-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg)]">
                {block.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {block.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type FlowNode = {
  step: string;
  layer: string;
  detail: string;
};

type FlowBreakdown = {
  label: string;
  body: string;
};

const PROJECT_FLOWS: Record<
  string,
  { title: string; nodes: FlowNode[]; breakdown: FlowBreakdown[] }
> = {
  "gscope-admin": {
    title: "Operational Dashboard Data Flow",
    nodes: [
      {
        step: "Admin Client",
        layer: "Angular",
        detail:
          "Web-based operational dashboards and data tables displaying hospital intake, ambulance dispatch, and pharmacy inventory.",
      },
      {
        step: "Access Control",
        layer: "Role Guard",
        detail:
          "Role-based access control separating operational views for different healthcare providers.",
      },
      {
        step: "Backend APIs",
        layer: "Laravel REST",
        detail:
          "Integrated Laravel REST APIs powering real-time operational metrics, charts, and ecosystem monitoring.",
      },
    ],
    breakdown: [
      {
        label: "Challenge",
        body: "Administrators needed one centralized web surface to monitor hospital intake, ambulance dispatch, and pharmacy inventory simultaneously.",
      },
      {
        label: "Engineering",
        body: "Built structured Angular operational views and data tables wired to Laravel REST endpoints with role-based access control.",
      },
      {
        label: "Outcome",
        body: "Unified ecosystem visibility across healthcare providers from a single web-only command dashboard.",
      },
    ],
  },
  "blog-platform": {
    title: "Full-Stack Publishing Flow",
    nodes: [
      {
        step: "React Client",
        layer: "Frontend",
        detail:
          "Content composition views, client routing, and form handling wired directly against the REST API.",
      },
      {
        step: "Auth & Routes",
        layer: "Express.js",
        detail:
          "Authentication and protected route patterns guarding content creation and author actions.",
      },
      {
        step: "REST API",
        layer: "Node.js",
        detail: "RESTful CRUD endpoints handling posts, authors, and content state.",
      },
      {
        step: "Data Layer",
        layer: "MongoDB",
        detail:
          "MongoDB schema and query layer persisting articles and user accounts.",
      },
    ],
    breakdown: [
      {
        label: "Challenge",
        body: "Connecting a responsive React writing and publishing client to an authenticated REST backend with clean content state.",
      },
      {
        label: "Engineering",
        body: "Designed MongoDB schemas, Express CRUD endpoints, and protected route middleware paired with React form and routing flows.",
      },
      {
        label: "Outcome",
        body: "End-to-end publishing workflow covering author authentication, article composition, and persisted post management.",
      },
    ],
  },
  "realtime-chat": {
    title: "WebSocket & Auth Architecture",
    nodes: [
      {
        step: "React Client",
        layer: "Messaging UI",
        detail:
          "Live messaging interface handling conversations, online status, and reconnect-aware state.",
      },
      {
        step: "Identity Layer",
        layer: "JWT + bcrypt",
        detail:
          "Token-based authentication across both HTTP and socket layers with bcrypt-hashed credentials.",
      },
      {
        step: "Event Layer",
        layer: "Socket.io",
        detail:
          "Bidirectional WebSocket rooms and event handlers for real-time message delivery.",
      },
      {
        step: "Persistence",
        layer: "MongoDB",
        detail:
          "Persisted conversations, users, and message history stored in MongoDB.",
      },
    ],
    breakdown: [
      {
        label: "Challenge",
        body: "Keeping live WebSocket rooms, reconnects, and user identity synchronized securely across both HTTP and socket connections.",
      },
      {
        label: "Engineering",
        body: "Implemented Socket.io event rooms, JWT authentication across HTTP and socket layers, bcrypt password hashing, and MongoDB persistence.",
      },
      {
        label: "Outcome",
        body: "Reliable bidirectional messaging with live connection state and persisted conversation history.",
      },
    ],
  },
};

function ProjectArchitectureFlow({ slug }: { slug: string }) {
  const flow = PROJECT_FLOWS[slug];
  const [activeIdx, setActiveIdx] = useState(0);
  const [tab, setTab] = useState<"all" | "architecture" | "decisions">("all");

  if (!flow) return null;
  const activeNode = flow.nodes[activeIdx] ?? flow.nodes[0];
  if (!activeNode) return null;

  return (
    <div className="shell mt-20 md:mt-28">
      <div className="border-t border-[var(--hairline-color)] pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg)]">
              04
            </span>
            <span
              className="h-px w-8 bg-[var(--hairline-color)]"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              System Architecture
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Technical details view"
            className="inline-flex border border-[var(--hairline-color)] font-mono text-[9.5px] uppercase tracking-[0.14em]"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "architecture", label: "Architecture & APIs" },
                { id: "decisions", label: "Decisions & Outcome" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "cursor-pointer px-3 py-1.5 transition-colors",
                  tab === t.id
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[var(--fg)] sm:text-3xl">
          {flow.title}
        </h2>

        {(tab === "all" || tab === "architecture") && (
          <>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {flow.nodes.map((node, i) => {
                const active = i === activeIdx;
                return (
                  <div key={node.step} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={cn(
                        "cursor-pointer border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-[var(--fg)]",
                        active
                          ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                          : "border-[var(--hairline-color)] text-[var(--fg-muted)] hover:border-[var(--fg)]/50 hover:text-[var(--fg)]",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")} {node.step}
                    </button>
                    {i < flow.nodes.length - 1 && (
                      <span
                        className="font-mono text-xs text-[var(--fg-subtle)]"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border border-[var(--hairline-color)] bg-[var(--surface)] p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                {activeNode.layer} — {activeNode.step}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]/90">
                {activeNode.detail}
              </p>
            </div>
          </>
        )}

        {(tab === "all" || tab === "decisions") && (
          <div className="mt-8 grid grid-cols-1 border-t border-l border-[var(--hairline-color)] md:grid-cols-3">
            {flow.breakdown.map((block) => (
              <div
                key={block.label}
                className="border-r border-b border-[var(--hairline-color)] p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg)]">
                  {block.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Chapter({
  step,
  label,
  children,
  className,
}: {
  step: string;
  label: string;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <section className={className}>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg)]">
          {step}
        </span>
        <span
          className="h-px w-8 bg-[var(--hairline-color)]"
          aria-hidden="true"
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          {label}
        </span>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
