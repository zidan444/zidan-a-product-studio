import { useEffect, useRef, useState } from "react";
import { useLightMotion } from "@/hooks/use-light-motion";

export function HeadingReveal({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const lightMotion = useLightMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (lightMotion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [lightMotion]);

  return (
    <h2
      ref={ref}
      data-ready={visible || lightMotion ? "true" : "false"}
      className={className}
    >
      {lines.map((line, i) => (
        <span key={line} className="swiss-line">
          <span
            className="swiss-line-inner"
            style={{
              transitionDelay: lightMotion ? "0ms" : `${i * 75}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </h2>
  );
}
