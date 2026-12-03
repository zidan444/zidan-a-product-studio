import { certifications, education, experiences } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { HeadingReveal } from "./HeadingReveal";
import { ScrollStage } from "./ScrollStage";

export function Experience() {
  return (
    <ScrollStage id="experience" className="py-16 sm:py-24 lg:py-28">
      <div className="shell lg:pr-28">
        {/* Chapter Header */}
        <div className="grid gap-6 border-b border-[var(--hairline-color)] pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
              04 / Experience
            </p>
            <HeadingReveal
              lines={["Timeline"]}
              className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--fg)]"
            />
          </div>
          <p className="text-sm leading-relaxed text-[var(--fg-muted)] md:col-span-5 md:text-right">
            Production engineering and full-stack software delivery across web
            and mobile platforms.
          </p>
        </div>

        {/* Editorial Timeline */}
        <div className="mt-12 space-y-16 md:space-y-20">
          {experiences.map((exp, idx) => {
            const isCurrent = exp.date.toLowerCase().includes("present");

            return (
              <article
                key={exp.company}
                className="grid gap-8 border-b border-[var(--hairline-color)] pb-14 md:grid-cols-12 md:items-start"
              >
                {/* Left Column: Date, Status, Company & Role */}
                <div className="md:sticky md:top-24 md:col-span-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-5 bg-[var(--hairline-color)]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)]">
                      {exp.date}
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1.5 border border-[var(--fg)]/35 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--fg)]"
                        />
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[var(--fg)] sm:text-3xl">
                    {exp.company}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)]/80">
                    {exp.role.join(" ")}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {exp.description}
                  </p>
                </div>

                {/* Right Column: Contributions Ledger */}
                <div className="md:col-span-7 md:col-start-6">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                      Key Contributions
                    </p>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                      {String(exp.responsibilities.length).padStart(2, "0")}{" "}
                      Items
                    </span>
                  </div>
                  <ul className="border-t border-[var(--hairline-color)]">
                    {exp.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className={cn(
                          "grid grid-cols-[2.25rem_1fr] items-baseline gap-2 border-b border-[var(--hairline-color)] px-2 py-3.5 text-sm leading-snug text-[var(--fg)]/90 transition-colors duration-150 hover:bg-[var(--surface)] sm:text-[15px]",
                        )}
                      >
                        <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Education & Certifications Architectural Ledger */}
        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <div className="border border-[var(--hairline-color)] bg-[var(--surface)] p-5 md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Education
            </p>
            {education.map((edu) => (
              <div key={edu.degree} className="mt-4">
                <p className="font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[var(--fg)]">
                  {edu.degree} {edu.major}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {edu.university}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                  {edu.date} · {edu.grade}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-[var(--hairline-color)] bg-[var(--surface)] p-5 md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Certifications
            </p>
            <ul className="mt-3 border-t border-[var(--hairline-color)]">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-color)] py-3 last:border-b-0"
                >
                  <span className="text-sm font-medium text-[var(--fg)]">
                    {cert.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                    {cert.issuer} · {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
