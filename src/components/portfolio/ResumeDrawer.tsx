import { useEffect, useState } from "react";

const RESUME_EVENT = "open-resume-drawer";

export function openResumeDrawer() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(RESUME_EVENT));
  }
}

export function ResumeDrawer() {
  const [open, setOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(RESUME_EVENT, onOpen);
    return () => window.removeEventListener(RESUME_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    let revoked = false;
    let objectUrl: string | null = null;
    setLoadError(false);

    fetch("/api/resume?preview=1", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load resume");
        return res.blob();
      })
      .then((blob) => {
        if (revoked) return;
        const pdfBlob = new Blob([blob], { type: "application/pdf" });
        objectUrl = URL.createObjectURL(pdfBlob);
        setPreviewUrl(objectUrl);
      })
      .catch(() => {
        if (!revoked) setLoadError(true);
      });

    return () => {
      revoked = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setPreviewUrl(null);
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-color)] px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Curriculum Vitae · PDF
            </p>
            <p className="mt-0.5 font-display text-base font-bold uppercase tracking-[-0.02em]">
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

        <div className="relative flex-1 bg-[var(--surface-deep)]">
          {loadError ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Unable to render inline preview on this browser.
              </p>
              <a
                href="/api/resume?download=1"
                download="zidan-ahammed-resume.pdf"
                className="border border-[var(--fg)] bg-[var(--fg)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bg)]"
              >
                Download PDF ↓
              </a>
            </div>
          ) : previewUrl ? (
            <iframe
              src={`${previewUrl}#toolbar=0&navpanes=0`}
              title="Zidan Ahammed Curriculum Vitae"
              className="h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Loading Resume Preview...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
