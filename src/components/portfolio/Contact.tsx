import { useState, type FormEvent } from "react";
import { contact } from "@/data/portfolio";
import { HeadingReveal } from "./HeadingReveal";
import { openResumeDrawer } from "./ResumeDrawer";
import { ScrollStage } from "./ScrollStage";

const linkedinHandle = contact.linkedin.split("/").filter(Boolean).pop() ?? "";
const githubHandle = contact.github.split("/").filter(Boolean).pop() ?? "";

const CHANNELS = [
  {
    index: "01",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    external: false,
  },
  {
    index: "02",
    label: "LinkedIn",
    value: `in/${linkedinHandle}`,
    href: contact.linkedin,
    external: true,
  },
  {
    index: "03",
    label: "GitHub",
    value: `@${githubHandle}`,
    href: contact.github,
    external: true,
  },
  {
    index: "04",
    label: "Resume",
    value: "Download Curriculum Vitae (PDF)",
    href: "/api/resume",
    external: true,
  },
] as const;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const year = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API is restricted
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setInquirySent(true);
    window.setTimeout(() => setInquirySent(false), 3000);
  };

  return (
    <ScrollStage
      id="contact"
      disableCompression
      className="pt-20 pb-28 sm:pt-28 lg:pt-32 lg:pb-12"
    >
      <div className="shell lg:pr-28">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
          07 / Contact
        </p>

        {/* Oversized Closing Typography */}
        <HeadingReveal
          lines={["Let's build", "something", "useful."]}
          className="mt-6 font-display text-[clamp(2.75rem,9.5vw,8.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em] text-[var(--fg)]"
        />

        {/* Primary Quick Actions */}
        <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 border border-[var(--fg)] bg-[var(--fg)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--bg)] transition-colors duration-200 hover:bg-transparent hover:text-[var(--fg)] focus-visible:outline-[var(--fg)] sm:text-[11px]"
          >
            Send an Email ↗
          </a>
          <button
            type="button"
            onClick={() => setInquiryOpen((v) => !v)}
            aria-expanded={inquiryOpen}
            className="cursor-pointer border border-[var(--hairline-color)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors duration-200 hover:border-[var(--fg)] focus-visible:outline-[var(--fg)] sm:text-[11px]"
          >
            {inquiryOpen ? "Close Inquiry ×" : "Quick Inquiry →"}
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="cursor-pointer border border-[var(--hairline-color)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-colors duration-200 hover:border-[var(--fg)] focus-visible:outline-[var(--fg)] sm:text-[11px]"
          >
            {copied ? "Email Copied ✓" : "Copy Email"}
          </button>
          <button
            type="button"
            onClick={openResumeDrawer}
            className="cursor-pointer border border-[var(--hairline-color)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors duration-200 hover:border-[var(--fg)] hover:text-[var(--fg)] focus-visible:outline-[var(--fg)] sm:text-[11px]"
          >
            Preview Resume ↗
          </button>
        </div>

        {/* Inline Quick Inquiry Drawer */}
        {inquiryOpen && (
          <form
            onSubmit={handleInquirySubmit}
            className="mt-8 grid gap-4 border border-[var(--hairline-color)] bg-[var(--surface)] p-5 sm:grid-cols-2 sm:p-6"
          >
            <div>
              <label
                htmlFor="inq-name"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
              >
                Your Name
              </label>
              <input
                id="inq-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-2 w-full border border-[var(--hairline-color)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inq-email"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
              >
                Your Email
              </label>
              <input
                id="inq-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="jane@company.com"
                className="mt-2 w-full border border-[var(--hairline-color)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="inq-msg"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]"
              >
                Role or Project Brief
              </label>
              <textarea
                id="inq-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or product you're building..."
                className="mt-2 w-full border border-[var(--hairline-color)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Opens your default mail client pre-filled to {contact.email}
              </p>
              <button
                type="submit"
                className="cursor-pointer border border-[var(--fg)] bg-[var(--fg)] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--bg)] transition-colors hover:bg-transparent hover:text-[var(--fg)]"
              >
                {inquirySent ? "Draft Opened ✓" : "Send Inquiry ↗"}
              </button>
            </div>
          </form>
        )}

        {/* Direct Channels */}
        <ul className="mt-12 border-t border-[var(--hairline-color)]">
          {CHANNELS.map((ch) => (
            <li
              key={ch.label}
              className="border-b border-[var(--hairline-color)]"
            >
              {ch.label === "Resume" ? (
                <button
                  type="button"
                  onClick={openResumeDrawer}
                  className="group grid w-full cursor-pointer grid-cols-12 items-center gap-3 px-3 py-5 text-left transition-colors duration-200 hover:bg-[var(--fg)] focus-visible:outline-[var(--fg)] sm:px-4 sm:py-6"
                >
                  <span className="col-span-2 font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[var(--bg)]/80 sm:col-span-1">
                    {ch.index}
                  </span>
                  <span className="col-span-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[var(--bg)]/80 sm:col-span-2">
                    {ch.label}
                  </span>
                  <span className="col-span-6 truncate font-display text-sm font-medium tracking-[-0.01em] text-[var(--fg)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--bg)] sm:col-span-8 sm:text-xl">
                    Preview Curriculum Vitae (PDF)
                  </span>
                  <span className="col-span-1 flex justify-end font-mono text-xs text-[var(--fg-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--bg)]">
                    ↗
                  </span>
                </button>
              ) : (
                <a
                  href={ch.href}
                  target={ch.external ? "_blank" : undefined}
                  rel={ch.external ? "noreferrer" : undefined}
                  className="group grid grid-cols-12 items-center gap-3 px-3 py-5 transition-colors duration-200 hover:bg-[var(--fg)] focus-visible:outline-[var(--fg)] sm:px-4 sm:py-6"
                >
                  <span className="col-span-2 font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[var(--bg)]/80 sm:col-span-1">
                    {ch.index}
                  </span>
                  <span className="col-span-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[var(--bg)]/80 sm:col-span-2">
                    {ch.label}
                  </span>
                  <span className="col-span-6 truncate font-display text-sm font-medium tracking-[-0.01em] text-[var(--fg)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--bg)] sm:col-span-8 sm:text-xl">
                    {ch.value}
                  </span>
                  <span className="col-span-1 flex justify-end font-mono text-xs text-[var(--fg-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--bg)]">
                    ↗
                  </span>
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Closing Colophon */}
        <footer className="mt-16 flex flex-col gap-3 border-t border-[var(--hairline-color)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            Based in India · Product &amp; Full-Stack Engineering
          </p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              © {year} Zidan Ahammed
            </p>
            <a
              href="#intro"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] transition-opacity hover:opacity-65 focus-visible:outline-[var(--fg)]"
            >
              Back to Top ↑
            </a>
          </div>
        </footer>
      </div>
    </ScrollStage>
  );
}
