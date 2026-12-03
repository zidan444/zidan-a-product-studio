import { useEffect, useRef, useState } from "react";

const RESUME_EVENT = "open-resume-drawer";

export function openResumeDrawer() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(RESUME_EVENT));
  }
}

export function ResumeDrawer() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const pagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(RESUME_EVENT, onOpen);
    return () => window.removeEventListener(RESUME_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    const renderPdf = async () => {
      try {
        const [pdfjsLib, workerMod, response] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
          fetch("/api/resume?preview=1", { cache: "no-store" }),
        ]);

        if (!response.ok) throw new Error("Failed to load resume");
        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        pdfjsLib.GlobalWorkerOptions.workerSrc = workerMod.default;
        const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
        if (cancelled) return;

        const container = pagesContainerRef.current;
        if (!container) return;
        container.innerHTML = "";

        const containerWidth = Math.max(container.clientWidth - 24, 280);
        const targetWidth = Math.min(containerWidth, 820);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const scale = targetWidth / baseViewport.width;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.className =
            "mx-auto block border border-[var(--hairline-color)] bg-white shadow-sm";

          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          }

          if (!cancelled) {
            container.appendChild(canvas);
          }
        }
      } catch {
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Preview"
      className="fixed inset-0 z-[95] flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-4xl flex-col border-l border-[var(--hairline-color)] bg-[var(--bg)] text-[var(--fg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-color)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Curriculum Vitae · PDF
            </p>
            <p className="mt-0.5 font-display text-sm font-bold uppercase tracking-[-0.02em] sm:text-base">
              Zidan Ahammed — Full-Stack Developer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
            <a
              href="/api/resume?download=1"
              download="zidan-ahammed-resume.pdf"
              className="border border-[var(--fg)] bg-[var(--fg)] px-3 py-1.5 text-[var(--bg)] transition-colors hover:bg-transparent hover:text-[var(--fg)] focus-visible:outline-[var(--fg)]"
            >
              Download ↓
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer border border-[var(--hairline-color)] px-3 py-1.5 text-[var(--fg-muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] focus-visible:outline-[var(--fg)]"
            >
              [ Close · Esc ]
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-y-auto bg-[var(--surface-deep)] p-3 sm:p-6">
          {loading && (
            <div className="flex h-full min-h-[260px] items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Rendering Resume Preview...
            </div>
          )}

          {loadError ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-4 p-6 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Unable to render inline preview.
              </p>
              <a
                href="/api/resume?download=1"
                download="zidan-ahammed-resume.pdf"
                className="border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bg)]"
              >
                Download PDF ↓
              </a>
            </div>
          ) : (
            <div ref={pagesContainerRef} className="space-y-4" />
          )}
        </div>
      </div>
    </div>
  );
}
