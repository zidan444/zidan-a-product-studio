import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const CHAPTERS = [
  { id: "intro", index: "01", label: "Intro" },
  { id: "work", index: "02", label: "Work" },
  { id: "gscope", index: "03", label: "GScope" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "expertise", index: "05", label: "Expertise" },
  { id: "about", index: "06", label: "About" },
  { id: "contact", index: "07", label: "Contact" },
] as const;

const TOP_NAV = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

function useScrollSync() {
  const [active, setActive] = useState<string>("intro");
  const [progress, setProgress] = useState(0);
  const lockRef = useRef(0);

  const compute = useCallback(() => {
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    }

    if (Date.now() < lockRef.current) return;
    const line = window.scrollY + window.innerHeight * 0.35;
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;

    let current: string = CHAPTERS[0].id;
    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= line) current = ch.id;
    }
    if (atBottom) {
      current = CHAPTERS[CHAPTERS.length - 1]?.id ?? CHAPTERS[0].id;
    }
    setActive((prev) => (prev === current ? prev : current));
  }, []);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        compute();
      });
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [compute]);

  const select = useCallback((id: string) => {
    setActive(id);
    lockRef.current = Date.now() + 750;
  }, []);

  return { active, select };
}

function useThemeMode() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const light = saved === "light";
    setIsLight(light);
    document.documentElement.classList.toggle("theme-light", light);

    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.classList.contains("theme-light"));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const toggle = useCallback(() => {
    setIsLight((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("theme-light", next);
      window.localStorage.setItem("portfolio-theme", next ? "light" : "dark");
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", next ? "#e7e5df" : "#1b1b19");
      return next;
    });
  }, []);

  return { isLight, toggle };
}

function useIndiaTime() {
  const [time, setTime] = useState("—");

  useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "IST";
      }
    };
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function EditorialNav() {
  const { active, select } = useScrollSync();
  const { isLight, toggle } = useThemeMode();
  const indiaTime = useIndiaTime();
  const [mobileOpen, setMobileOpen] = useState(false);

  const current = CHAPTERS.find((c) => c.id === active) ?? CHAPTERS[0];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      {/* DBDC-Style Persistent Top Bar */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-[var(--hairline-color)] bg-[var(--bg)]/55 text-[var(--fg)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300">
        <div className="shell py-3 sm:py-3.5">
          <div className="grid grid-cols-12 items-start gap-2 sm:items-center sm:gap-4">
            {/* Far Left: Prominent Brand Name + Micro Bio + Live Local Time */}
            <div className="col-span-9 sm:col-span-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href="#intro"
                  onClick={() => select("intro")}
                  className="shrink-0 font-display text-xl font-extrabold uppercase leading-none tracking-[-0.045em] text-[var(--fg)] transition-opacity hover:opacity-75 focus-visible:outline-[var(--fg)] sm:text-2xl md:text-[1.75rem]"
                >
                  Zidan Ahammed
                </a>
                <p className="hidden text-[9px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-[var(--fg-muted)] md:block">
                  Full-Stack Developer
                  <br />
                  Digital Products &amp; Connected Ecosystems
                </p>
              </div>
              <div className="mt-1 flex items-center gap-4 font-sans text-[9px] font-medium uppercase tracking-[0.04em] text-[var(--fg-muted)]">
                <span>{indiaTime} (India, IST)</span>
              </div>
            </div>

            {/* Center: Pill-Shaped Dark / Light Theme Toggle */}
            <div className="col-span-3 flex justify-end sm:col-span-1 sm:justify-center">
              <button
                type="button"
                role="switch"
                aria-checked={isLight}
                aria-label={
                  isLight ? "Switch to dark theme" : "Switch to light theme"
                }
                onClick={toggle}
                className="relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full bg-[var(--fg)] p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)] sm:h-7 sm:w-14"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block h-4 w-4 rounded-full bg-[var(--bg)] transition-transform duration-300 ease-out sm:h-5 sm:w-5",
                    isLight ? "translate-x-6 sm:translate-x-7" : "translate-x-0",
                  )}
                />
              </button>
            </div>

            {/* Right: Bold Uppercase Grotesque Navigation (Desktop/Tablet) */}
            <nav
              aria-label="Primary"
              className="col-span-12 hidden sm:col-span-5 sm:flex sm:justify-end"
            >
              <ul className="flex items-center gap-4 md:gap-6 lg:gap-7">
                {TOP_NAV.map((item) => {
                  const targetId = item.href.slice(1);
                  const isActive = active === targetId;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => select(targetId)}
                        className={cn(
                          "font-display text-sm font-bold uppercase tracking-[-0.03em] transition-opacity duration-200 focus-visible:outline-[var(--fg)] md:text-base lg:text-lg",
                          isActive
                            ? "text-[var(--fg)] underline decoration-2 underline-offset-4"
                            : "text-[var(--fg)]/80 hover:text-[var(--fg)]",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        {/* Mobile Compact Top Navigation Strip */}
        <nav
          aria-label="Primary mobile"
          className="border-t border-[var(--hairline-color)] sm:hidden"
        >
          <ul className="shell grid grid-cols-4">
            {TOP_NAV.map((item) => {
              const targetId = item.href.slice(1);
              const isActive = active === targetId;
              return (
                <li key={item.href} className="flex justify-center">
                  <a
                    href={item.href}
                    onClick={() => select(targetId)}
                    className={cn(
                      "inline-flex min-h-9 w-full items-center justify-center font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors",
                      isActive
                        ? "font-medium text-[var(--fg)] underline underline-offset-4"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

      </div>

      {/* Minimal Right-Edge Index Rail (Responsive Across All Screens) */}
      <nav
        aria-label="Portfolio sections"
        className="group/rail fixed right-1.5 top-1/2 z-40 -translate-y-1/2 sm:right-3 md:right-4 lg:right-5 xl:right-7 2xl:right-10"
      >
        <ul className="flex flex-col items-end gap-1 sm:gap-1.5 lg:gap-2">
          {CHAPTERS.map((ch) => {
            const isActive = active === ch.id;
            return (
              <li key={ch.id}>
                <a
                  href={`#${ch.id}`}
                  title={`${ch.index} ${ch.label}`}
                  onClick={() => select(ch.id)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`${ch.index} ${ch.label}`}
                  className={cn(
                    "group/item flex min-h-6 items-center justify-end gap-2 px-1 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-[var(--fg)] md:min-h-0 md:px-0 lg:text-[9px] lg:tracking-[0.16em]",
                    isActive
                      ? "font-medium text-[var(--fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  )}
                >
                  <span
                    className={cn(
                      "hidden whitespace-nowrap bg-[var(--bg)]/80 px-1 backdrop-blur-[2px] transition-all duration-200 md:inline xl:bg-transparent xl:px-0 xl:backdrop-blur-none",
                      isActive
                        ? "opacity-100"
                        : "pointer-events-none translate-x-1 opacity-0 group-hover/rail:pointer-events-auto group-hover/rail:translate-x-0 group-hover/rail:opacity-75 group-hover/item:opacity-100",
                    )}
                  >
                    {ch.label}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-px transition-all duration-200",
                      isActive
                        ? "w-3 bg-[var(--fg)] sm:w-3.5 lg:w-4"
                        : "w-1.5 bg-[var(--hairline-color)] group-hover/item:w-2.5 group-hover/item:bg-[var(--fg)] sm:w-2 lg:group-hover/item:w-3",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile / Tablet Compact Bottom Section Switcher */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 z-30 bg-[var(--bg)]/70 transition-opacity duration-200 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <div className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex justify-center px-3 sm:px-4 lg:hidden">
        <div className="w-full max-w-md border border-[var(--hairline-color)] bg-[var(--surface)]/95 text-[var(--fg)] backdrop-blur-md">
          <div
            id="mobile-chapter-panel"
            className={cn(
              "grid overflow-hidden transition-[grid-template-rows] duration-200 ease-out",
              mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <ul
              className={cn(
                "grid min-h-0 grid-cols-2 border-b border-[var(--hairline-color)] sm:grid-cols-3",
                !mobileOpen && "invisible",
              )}
            >
              {CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    tabIndex={mobileOpen ? undefined : -1}
                    onClick={() => {
                      select(ch.id);
                      setMobileOpen(false);
                    }}
                    aria-current={active === ch.id ? "true" : undefined}
                    className={cn(
                      "flex min-h-12 items-center gap-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em]",
                      active === ch.id
                        ? "font-medium opacity-100"
                        : "opacity-60",
                    )}
                  >
                    <span>{ch.index}</span>
                    <span className="truncate">{ch.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-chapter-panel"
            className="flex min-h-12 w-full items-center justify-between gap-3 px-4 font-mono text-[10px] uppercase tracking-[0.16em]"
          >
            <span className="flex items-center gap-2">
              <span className="font-medium">{current.index}</span>
              <span>{current.label}</span>
            </span>
            <span className="flex items-center gap-2 opacity-70">
              <span>{mobileOpen ? "Close" : "Index"}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block transition-transform duration-200",
                  mobileOpen ? "rotate-180" : "rotate-0",
                )}
              >
                ↑
              </span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
