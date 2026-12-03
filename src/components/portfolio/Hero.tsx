import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/portfolio";
import { useLightMotion } from "@/hooks/use-light-motion";
import { cn } from "@/lib/utils";
import { openResumeDrawer } from "./ResumeDrawer";

const HERO_LINES = [
  "THOUGHTFULLY ENGINEERED.",
  "PURPOSEFULLY DESIGNED.",
  "BUILT TO MATTER.",
] as const;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function Hero() {
  const [ready, setReady] = useState(false);
  const lightMotion = useLightMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollLabelRef = useRef<HTMLSpanElement>(null);
  const reelCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (lightMotion) {
      setReady(true);
      return;
    }
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [lightMotion]);

  useEffect(() => {
    const track = trackRef.current;
    const header = headerRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const reel = reelRef.current;
    if (!track || !header || !stage || !viewport || !reel) return;

    if (lightMotion) {
      stage.style.transform = "";
      reel.style.transform = "";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        stage.style.transform = "translate3d(0, 0, 0)";
        reel.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const rect = track.getBoundingClientRect();
      const p = clamp01(-rect.top / scrollable);

      // Phase 1 (0 -> 0.22): Slight vertical scroll brings the complete project strip cleanly into view.
      const phase1 = clamp01(p / 0.22);
      const overflowY = Math.max(0, stage.scrollHeight - window.innerHeight);
      const liftY = overflowY > 0 ? overflowY + 8 : 0;
      stage.style.transform = `translate3d(0, ${-(phase1 * liftY).toFixed(1)}px, 0)`;

      // Phase 2 (0.22 -> 1.0): Horizontal scrub across all 4 project cards while pinned.
      const phase2 = clamp01((p - 0.22) / 0.78);
      const maxShift = Math.max(0, reel.scrollWidth - viewport.clientWidth);
      reel.style.transform = `translate3d(${-(phase2 * maxShift).toFixed(1)}px, 0, 0)`;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${phase2.toFixed(4)})`;
      }
      if (scrollLabelRef.current) {
        scrollLabelRef.current.textContent =
          phase2 >= 0.98 ? "Continue" : "Scroll";
      }
      if (reelCounterRef.current) {
        const activeCard = Math.min(
          projects.length,
          Math.floor(phase2 * projects.length) + 1,
        );
        reelCounterRef.current.textContent = `${String(activeCard).padStart(2, "0")} / 0${projects.length}`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [lightMotion]);

  const delay = (ms: number) => (lightMotion ? "0ms" : `${ms}ms`);

  return (
    <div
      id="intro"
      ref={trackRef}
      className={cn(
        "relative bg-[var(--bg)] transition-colors duration-300",
        !lightMotion && "md:h-[260svh]",
      )}
    >
      <header
        ref={headerRef}
        data-ready={ready ? "true" : "false"}
        className={cn(
          "relative bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300 selection:bg-[var(--fg)] selection:text-[var(--bg)]",
          !lightMotion && "md:sticky md:top-0 md:h-[100svh] md:overflow-hidden",
        )}
      >
        <div
          ref={stageRef}
          className="flex min-h-[100svh] flex-col justify-between pt-24 pb-20 will-change-transform sm:pt-28 lg:pb-8"
        >
          {/* Main DBDC-Style Monumental Statement */}
          <div className="shell flex flex-1 flex-col justify-center py-6 sm:py-8 lg:pr-28">
            <div
              className="swiss-fade mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mb-5"
              style={{ transitionDelay: delay(30) }}
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.08em] text-[var(--fg)] sm:text-sm">
                Zidan Ahammed
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] sm:text-[11px]">
                / Full-Stack Developer · React · Angular · Ionic · Node · Laravel
              </span>
            </div>

            <h1
              aria-label="Thoughtfully engineered. Purposefully designed. Built to matter."
              className="font-display text-[clamp(2.25rem,6.8vw,6.6rem)] font-bold uppercase leading-[0.89] tracking-[-0.045em] text-[var(--fg)] select-none"
            >
              {HERO_LINES.map((line, i) => (
                <span key={line} className="swiss-line">
                  <span
                    className="swiss-line-inner"
                    style={{ transitionDelay: delay(70 + i * 80) }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* Above-the-Fold Quick Actions */}
            <div
              className="swiss-fade mt-6 flex flex-wrap items-center gap-3 sm:mt-8"
              style={{ transitionDelay: delay(260) }}
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-[var(--fg)] bg-[var(--fg)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--bg)] transition-colors duration-200 hover:bg-transparent hover:text-[var(--fg)] focus-visible:outline-[var(--fg)] sm:px-5 sm:py-3"
              >
                Explore Work ↓
              </a>
              <button
                type="button"
                onClick={openResumeDrawer}
                className="cursor-pointer border border-[var(--hairline-color)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors duration-200 hover:border-[var(--fg)] focus-visible:outline-[var(--fg)] sm:px-5 sm:py-3"
              >
                Preview Resume ↗
              </button>
            </div>
          </div>

          {/* Monochrome Project Strip (Pinned 2-Phase Scroll Reel) */}
          <div
            className="swiss-fade relative border-t border-[var(--hairline-color)] pt-4"
            style={{ transitionDelay: delay(300) }}
          >
            <div className="shell mb-3 flex items-center justify-between gap-4 lg:pr-28">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  Selected Work Reel
                </span>
                <span
                  ref={reelCounterRef}
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)]"
                >
                  01 / 0{projects.length}
                </span>
              </div>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={openResumeDrawer}
                  className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors duration-200 hover:text-[var(--fg)] focus-visible:outline-[var(--fg)]"
                >
                  Resume ↗
                </button>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-[var(--fg)]"
                >
                  <span ref={scrollLabelRef}>Scroll</span>
                  <span
                    aria-hidden="true"
                    className="swiss-scroll-arrow inline-block"
                  >
                    ↓
                  </span>
                </a>
              </div>
            </div>

            {/* Horizontal Scrub Progress Hairline (Desktop) */}
            {!lightMotion && (
              <div
                aria-hidden="true"
                className="shell mb-3 hidden md:block lg:pr-28"
              >
                <div className="h-px w-full bg-[var(--hairline-color)]">
                  <div
                    ref={progressBarRef}
                    className="h-full origin-left bg-[var(--fg)] will-change-transform"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </div>
            )}

            {/* Horizontal Reel Viewport */}
            <div ref={viewportRef} className="overflow-x-auto md:overflow-hidden">
              <div
                ref={reelRef}
                className="flex w-max snap-x snap-mandatory gap-3 px-[clamp(1rem,0.3rem+3.2vw,4.5rem)] pb-2 will-change-transform md:snap-none md:gap-5 lg:pr-32"
              >
                {projects.map((project, idx) => (
                  <Link
                    key={project.slug}
                    to="/work/$slug"
                    params={{ slug: project.slug }}
                    viewTransition
                    className="group w-[72vw] shrink-0 snap-start border border-[var(--hairline-color)] bg-[var(--surface)] p-2 transition-colors duration-300 hover:border-[var(--fg)]/50 focus-visible:outline-[var(--fg)] sm:w-[46vw] md:w-[36vw] lg:w-[33vw]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface-deep)]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        decoding="async"
                        className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] md:grayscale md:contrast-115 md:group-hover:grayscale-0 md:group-hover:contrast-100"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                      <span className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg)]">
                        {project.index} / {project.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[10px] text-[var(--fg-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
                      >
                        ↗
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
