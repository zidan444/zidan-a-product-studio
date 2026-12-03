import { useEffect, useRef, type ReactNode } from "react";
import { useLightMotion } from "@/hooks/use-light-motion";
import { cn } from "@/lib/utils";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Wraps a portfolio chapter so that on desktop it smoothly expands as it enters
 * the viewport and gradually compresses as the visitor scrolls past it.
 * On mobile / reduced-motion devices it renders with natural vertical flow.
 */
export function ScrollStage({
  id,
  children,
  className,
  disableCompression = false,
  tone = "navy",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  disableCompression?: boolean;
  tone?: "navy" | "ivory";
}) {
  const ref = useRef<HTMLElement>(null);
  const lightMotion = useLightMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (lightMotion || disableCompression) {
      el.style.setProperty("--stage-scale", "1");
      el.style.setProperty("--stage-y", "0px");
      el.style.setProperty("--stage-opacity", "1");
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Enter progress: 0 when top is at bottom of viewport, 1 when top reaches 25% of viewport
      const enterP = clamp01((vh - rect.top) / (vh * 0.75));
      // Exit progress: 0 while bottom is below 35% of viewport, 1 when section has scrolled past
      const exitP = clamp01((vh * 0.35 - rect.bottom) / (vh * 0.65));

      const scale = 0.965 + enterP * 0.035 - exitP * 0.055;
      const y = (1 - enterP) * 26 - exitP * 24;
      const opacity = Math.min(0.35 + enterP * 0.65, 1 - exitP * 0.72);

      el.style.setProperty("--stage-scale", scale.toFixed(4));
      el.style.setProperty("--stage-y", `${y.toFixed(2)}px`);
      el.style.setProperty("--stage-opacity", clamp01(opacity).toFixed(4));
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
  }, [lightMotion, disableCompression]);

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "relative border-t",
        tone === "ivory"
          ? "border-[var(--bg)]/16 bg-[var(--fg)] text-[var(--bg)] selection:bg-[var(--bg)] selection:text-[var(--fg)]"
          : "border-[var(--hairline-color)] bg-[var(--bg)] text-[var(--fg)] selection:bg-[var(--fg)] selection:text-[var(--bg)]",
        className,
      )}
    >
      <div
        className="will-change-transform"
        style={
          lightMotion || disableCompression
            ? undefined
            : {
                transform:
                  "translate3d(0, var(--stage-y, 0px), 0) scale(var(--stage-scale, 1))",
                opacity: "var(--stage-opacity, 1)",
                transformOrigin: "center top",
              }
        }
      >
        {children}
      </div>
    </section>
  );
}
