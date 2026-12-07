import { Link } from "@tanstack/react-router";
import { useState } from "react";
import ambulanceCollage from "@/assets/ambulance collage.png";
import deliveryCollage from "@/assets/delivaary collage.jpg";
import doctorCollage from "@/assets/doctor collage.jpeg";
import hospitalCollage from "@/assets/hospital app collage.jpg";
import labCollage from "@/assets/lab collage.jpeg";
import pharmacyCollage from "@/assets/pharmacy collage.jpg";
import userCollage from "@/assets/user collage.jpeg";
import { experiences, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { HeadingReveal } from "./HeadingReveal";
import { ScrollStage } from "./ScrollStage";

type PlatformType = "App" | "Web + App" | "Web Only";

type EcosystemModule = {
  id: string;
  number: string;
  name: string;
  platform: PlatformType;
  flow: string;
  connectedIds: string[];
  connectedTo: string;
  detail: string;
  targetSlug: "gscope" | "gscope-admin";
  image?: string;
  imageAlt?: string;
};

const GSCOPE_MODULES: EcosystemModule[] = [
  {
    id: "doctor",
    number: "01",
    name: "Doctor",
    platform: "App",
    flow: "Consultation & Care",
    connectedIds: ["patient", "pharmacy", "laboratory"],
    connectedTo: "Patient · Pharmacy · Laboratory",
    detail:
      "Mobile application for consultation scheduling, patient records, and prescription workflows.",
    targetSlug: "gscope",
    image: doctorCollage,
    imageAlt:
      "GScope Doctor mobile application collage showing consultation scheduling, patient records, and prescription screens",
  },
  {
    id: "patient",
    number: "02",
    name: "Patient",
    platform: "App",
    flow: "Access & Booking",
    connectedIds: ["doctor", "hospital", "ambulance"],
    connectedTo: "Doctor · Hospital · Ambulance",
    detail:
      "Patient-facing mobile app for booking appointments, consultations, and accessing care services.",
    targetSlug: "gscope",
    image: userCollage,
    imageAlt:
      "GScope Patient mobile application collage showing appointment booking, consultations, and care access screens",
  },
  {
    id: "laboratory",
    number: "03",
    name: "Laboratory",
    platform: "App",
    flow: "Diagnostics",
    connectedIds: ["doctor", "patient", "hospital"],
    connectedTo: "Doctor · Patient · Hospital",
    detail:
      "Mobile interface for managing diagnostic test requests, sample tracking, and lab workflows.",
    targetSlug: "gscope",
    image: labCollage,
    imageAlt:
      "GScope Laboratory mobile application collage showing diagnostic test requests, sample tracking, and lab workflows",
  },
  {
    id: "pharmacy",
    number: "04",
    name: "Pharmacy",
    platform: "App",
    flow: "Orders & Inventory",
    connectedIds: ["doctor", "delivery", "admin"],
    connectedTo: "Doctor · Delivery Partner · Admin",
    detail:
      "Mobile application handling prescription orders, fulfillment status, and pharmacy inventory.",
    targetSlug: "gscope",
    image: pharmacyCollage,
    imageAlt:
      "GScope Pharmacy mobile application collage showing prescription orders, fulfillment status, and pharmacy inventory",
  },
  {
    id: "ambulance",
    number: "05",
    name: "Ambulance",
    platform: "App",
    flow: "Emergency Dispatch",
    connectedIds: ["patient", "hospital", "admin"],
    connectedTo: "Patient · Hospital · Admin",
    detail:
      "Mobile dispatch and request interface connecting emergency transport with hospital intake.",
    targetSlug: "gscope",
    image: ambulanceCollage,
    imageAlt:
      "GScope Ambulance mobile application collage showing emergency dispatch, request tracking, and hospital intake coordination",
  },
  {
    id: "delivery",
    number: "06",
    name: "Delivery Partner",
    platform: "App",
    flow: "Last-Mile Fulfillment",
    connectedIds: ["pharmacy", "patient"],
    connectedTo: "Pharmacy · Patient",
    detail:
      "Partner mobile app coordinating medicine and healthcare delivery logistics.",
    targetSlug: "gscope",
    image: deliveryCollage,
    imageAlt:
      "GScope Delivery Partner mobile application collage showing medicine and healthcare delivery logistics",
  },
  {
    id: "hospital",
    number: "07",
    name: "Hospital",
    platform: "Web + App",
    flow: "Clinical Operations",
    connectedIds: ["doctor", "ambulance", "admin"],
    connectedTo: "Doctor · Ambulance · Admin",
    detail:
      "Available across both Web and Mobile App for administrative coordination, intake, and operational screens.",
    targetSlug: "gscope",
    image: hospitalCollage,
    imageAlt:
      "GScope Hospital application collage showing administrative coordination, intake, and clinical operation screens",
  },
  {
    id: "admin",
    number: "08",
    name: "Admin Dashboard",
    platform: "Web Only",
    flow: "Central Intelligence",
    connectedIds: ["doctor", "patient", "laboratory", "pharmacy", "ambulance", "delivery", "hospital"],
    connectedTo: "All 07 Operational Surfaces",
    detail:
      "Web-only command dashboard overseeing doctors, hospitals, pharmacies, labs, and ambulance dispatch.",
    targetSlug: "gscope-admin",
  },
];

const PLATFORM_FILTERS: ("All" | PlatformType)[] = [
  "All",
  "App",
  "Web + App",
  "Web Only",
];

export function GScopeShowcase() {
  const [selectedId, setSelectedId] = useState<string>(GSCOPE_MODULES[0].id);
  const [platformFilter, setPlatformFilter] = useState<"All" | PlatformType>(
    "All",
  );

  const activeModule =
    GSCOPE_MODULES.find((m) => m.id === selectedId) ?? GSCOPE_MODULES[0];

  const gscopeApp = projects[0];
  const gscopeAdmin = projects[1];
  const dockcodeExp = experiences[0];

  const activeProject =
    activeModule.targetSlug === "gscope-admin" ? gscopeAdmin : gscopeApp;

  const previewImage = activeModule.image ?? activeProject?.image;
  const previewAlt =
    activeModule.imageAlt ?? activeProject?.imageAlt ?? activeModule.name;
  const previewLabel = activeModule.image
    ? `${activeModule.name} (${activeModule.platform})`
    : activeProject?.title;

  return (
    <ScrollStage id="gscope" className="py-16 sm:py-24 lg:py-28">
      <div className="shell lg:pr-28">
        {/* Chapter Header */}
        <div className="grid gap-6 border-b border-[var(--hairline-color)] pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-[11px]">
              03 / Flagship Ecosystem — Dockcode Infotech
            </p>
            <HeadingReveal
              lines={["GScope Healthcare"]}
              className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--fg)]"
            />
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              One connected healthcare ecosystem uniting eight specialized surfaces
              over a shared Laravel backend, REST APIs, and Firebase services.
            </p>
          </div>
        </div>

        {/* Connected Ecosystem Flow Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-color)] pb-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            Patient → Doctor → Lab / Pharmacy → Delivery / Ambulance → Hospital → Admin Web
          </p>
          <div className="flex flex-wrap items-center gap-1 border border-[var(--hairline-color)]">
            {PLATFORM_FILTERS.map((pf) => {
              const active = platformFilter === pf;
              return (
                <button
                  key={pf}
                  type="button"
                  onClick={() => {
                    setPlatformFilter(pf);
                    if (pf !== "All") {
                      const match = GSCOPE_MODULES.find(
                        (m) => m.platform === pf,
                      );
                      if (match) setSelectedId(match.id);
                    }
                  }}
                  className={cn(
                    "px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-[var(--fg)]",
                    active
                      ? "bg-[var(--fg)] text-[var(--bg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  )}
                >
                  {pf}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Module Matrix (Left) + Single Synchronized Preview Stage (Right) — Balanced Height */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  08 Connected Modules — Click any module to inspect links
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  Hospital: Web + App · Admin: Web Only
                </span>
              </div>

              <div className="grid grid-cols-2 border-t border-l border-[var(--hairline-color)]">
              {GSCOPE_MODULES.map((mod) => {
                const isActive = mod.id === selectedId;
                const isConnected = activeModule.connectedIds.includes(mod.id);
                const isFilteredOut =
                  platformFilter !== "All" && mod.platform !== platformFilter;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedId(mod.id)}
                    className={cn(
                      "flex flex-col justify-between border-r border-b border-[var(--hairline-color)] p-3 text-left transition-all duration-200 focus-visible:outline-[var(--fg)] sm:p-4",
                      isActive
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : isConnected
                          ? "bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--fg)]/[0.08]"
                          : "bg-transparent text-[var(--fg)] hover:bg-[var(--fg)]/[0.05]",
                      isFilteredOut && !isActive && "opacity-30",
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "font-mono text-[10px] tracking-[0.14em]",
                            isActive
                              ? "text-[var(--bg)]/75"
                              : "text-[var(--fg-muted)]",
                          )}
                        >
                          {mod.number}
                        </span>
                        {isConnected && !isActive && (
                          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--fg)]/70">
                            · Linked
                          </span>
                        )}
                      </div>
                      <span
                        className={cn(
                          "border px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] sm:px-1.5 sm:text-[9px] sm:tracking-[0.14em]",
                          isActive
                            ? "border-[var(--bg)]/30 text-[var(--bg)]"
                            : "border-[var(--hairline-color)] text-[var(--fg-muted)]",
                        )}
                      >
                        {mod.platform}
                      </span>
                    </div>

                    <div className="mt-3 sm:mt-4">
                      <p className="font-display text-sm font-semibold uppercase tracking-[-0.02em] sm:text-base">
                        {mod.name}
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] sm:text-[10px] sm:tracking-[0.12em]",
                          isActive
                            ? "text-[var(--bg)]/75"
                            : "text-[var(--fg-muted)]",
                        )}
                      >
                        {mod.flow}
                      </p>
                    </div>
                  </button>
                );
              })}
              </div>
            </div>

            {/* Active Module Specification Card (fills left column flush with right preview) */}
            <div className="flex flex-1 flex-col justify-between border border-[var(--hairline-color)] bg-[var(--surface)] p-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--fg)]">
                    {activeModule.number} / {activeModule.name} ({activeModule.platform})
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                    {activeModule.flow}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg)]/85">
                  {activeModule.detail}
                </p>
              </div>
              <div className="mt-3 border-t border-[var(--hairline-color)] pt-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                  Connected Surfaces: {activeModule.connectedTo}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Synchronized Product Screenshot + Technical Architecture */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Screenshot Switcher Tabs */}
            <div>
              <div className="mb-3 flex items-center justify-between border-b border-[var(--hairline-color)] pb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Active Surface Preview
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedId("doctor")}
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                      activeModule.targetSlug === "gscope"
                        ? "text-[var(--fg)] underline underline-offset-4"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                    )}
                  >
                    Mobile &amp; Web
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedId("admin")}
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                      activeModule.targetSlug === "gscope-admin"
                        ? "text-[var(--fg)] underline underline-offset-4"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                    )}
                  >
                    Admin Web
                  </button>
                </div>
              </div>

              {activeProject && (
                <Link
                  to="/work/$slug"
                  params={{ slug: activeProject.slug }}
                  viewTransition
                  className="group block border border-[var(--hairline-color)] bg-[var(--surface)] p-2.5 transition-colors hover:border-[var(--fg)]/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-deep)]">
                    <img
                      key={activeModule.id}
                      src={previewImage}
                      alt={previewAlt}
                      loading="lazy"
                      decoding="async"
                      className="swiss-img-in h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 border border-[var(--fg)] bg-[var(--bg)]/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Open Case Study ↗
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)]">
                      {previewLabel}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] group-hover:text-[var(--fg)]">
                      Case Study ↗
                    </span>
                  </div>
                </Link>
              )}
            </div>

            {/* Technical Architecture Card */}
            <div className="flex flex-1 flex-col justify-between border border-[var(--hairline-color)] bg-[var(--surface)] p-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Technical Architecture
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg)]/85 sm:text-[13px]">
                  Shared Ionic / Angular codebase for cross-platform mobile apps
                  paired with Angular web dashboards, backed by Laravel REST APIs,
                  Firebase OTP authentication, and production Android builds.
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--hairline-color)] pt-3">
                {[
                  "Angular",
                  "Ionic",
                  "Laravel",
                  "Firebase",
                  "REST APIs",
                  "Android",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--hairline-color)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Actual Contributions */}
        <div className="mt-10 border-t border-[var(--hairline-color)] pt-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Contributions &amp; Problems Solved
            </p>
            <ul className="mt-3 grid gap-3 border-t border-[var(--hairline-color)] pt-3 sm:grid-cols-2 lg:grid-cols-3">
              {dockcodeExp?.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 border-b border-[var(--hairline-color)] pb-3 text-xs leading-relaxed text-[var(--fg)]/85 sm:text-[13px]"
                >
                  <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ScrollStage>
  );
}
