import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { contact, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { CHAPTERS } from "./EditorialNav";
import { openResumeDrawer } from "./ResumeDrawer";

const PALETTE_EVENT = "open-command-palette";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(PALETTE_EVENT));
  }
}

type CommandItem = {
  id: string;
  group: "Sections" | "Case Studies" | "Actions";
  label: string;
  meta: string;
  keywords: string;
  run: () => void;
};

export function CommandPalette() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIdx(0);
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener(PALETTE_EVENT, onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener(PALETTE_EVENT, onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = CHAPTERS.map((ch) => ({
      id: `sec-${ch.id}`,
      group: "Sections",
      label: ch.label,
      meta: `Section ${ch.index}`,
      keywords: `${ch.index} ${ch.label} section jump`,
      run: () => {
        close();
        if (window.location.pathname === "/") {
          document.getElementById(ch.id)?.scrollIntoView({ behavior: "smooth" });
        } else {
          navigate({ to: "/", hash: ch.id });
        }
      },
    }));

    const projectItems: CommandItem[] = projects.map((p, i) => ({
      id: `proj-${p.slug}`,
      group: "Case Studies",
      label: p.title,
      meta: `${String(i + 1).padStart(3, "0")} · ${p.category}`,
      keywords: `${p.title} ${p.category} ${p.stack.join(" ")}`,
      run: () => {
        close();
        navigate({ to: "/work/$slug", params: { slug: p.slug } });
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-theme",
        group: "Actions",
        label: "Toggle Dark / Light Matte Theme",
        meta: "Theme",
        keywords: "theme dark light matte switch mode",
        run: () => {
          const isLight = document.documentElement.classList.toggle("theme-light");
          window.localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
          const meta = document.querySelector('meta[name="theme-color"]');
          if (meta) meta.setAttribute("content", isLight ? "#e7e5df" : "#1b1b19");
          close();
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Preview Curriculum Vitae (PDF)",
        meta: "Resume",
        keywords: "cv resume pdf download view",
        run: () => {
          close();
          openResumeDrawer();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${contact.email})`,
        meta: "Contact",
        keywords: "email copy contact mail",
        run: async () => {
          try {
            await navigator.clipboard.writeText(contact.email);
            setCopiedNotice(true);
            window.setTimeout(() => setCopiedNotice(false), 1800);
          } catch {
            window.location.href = `mailto:${contact.email}`;
          }
          close();
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [close, navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].run();
    }
  };

  return (
    <>
      {copiedNotice && (
        <div className="fixed right-5 bottom-5 z-[96] border border-[var(--hairline-color)] bg-[var(--fg)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--bg)]">
          Email Copied ✓
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="w-full max-w-xl overflow-hidden border border-[var(--hairline-color)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--hairline-color)] px-4 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                ⌘K
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, case study, or action..."
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                className="cursor-pointer font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                Esc
              </button>
            </div>

            <ul className="max-h-[55vh] divide-y divide-[var(--hairline-color)] overflow-y-auto">
              {filtered.length === 0 ? (
                <li className="px-4 py-8 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  No matching commands
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={item.run}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left transition-colors",
                          selected
                            ? "bg-[var(--fg)] text-[var(--bg)]"
                            : "hover:bg-[var(--surface)]",
                        )}
                      >
                        <div>
                          <span
                            className={cn(
                              "block font-mono text-[9px] uppercase tracking-[0.14em]",
                              selected ? "opacity-75" : "text-[var(--fg-muted)]",
                            )}
                          >
                            {item.group}
                          </span>
                          <span className="mt-0.5 block font-display text-sm font-semibold uppercase tracking-[-0.02em]">
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 font-mono text-[10px] uppercase tracking-[0.12em]",
                            selected ? "opacity-85" : "text-[var(--fg-muted)]",
                          )}
                        >
                          {item.meta} ↗
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
