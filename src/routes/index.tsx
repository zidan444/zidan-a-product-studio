import { createFileRoute } from "@tanstack/react-router";
import { EditorialNav } from "@/components/portfolio/EditorialNav";
import { Hero } from "@/components/portfolio/Hero";
import { Work } from "@/components/portfolio/Work";
import { GScopeShowcase } from "@/components/portfolio/GScopeShowcase";
import { Experience } from "@/components/portfolio/Experience";
import { Stack } from "@/components/portfolio/Stack";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { Contact } from "@/components/portfolio/Contact";

const title = "Zidan Ahammed â��⬝ Full-Stack Developer";
const description =
  "Full-stack developer building production web and mobile products with React, Angular, Ionic, Node and Laravel.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.png" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--fg)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-[var(--bg)]"
      >
        Skip to content
      </a>
      <EditorialNav />
      <Hero />
      <main>
        <Work />
        <GScopeShowcase />
        <Experience />
        <Stack />
        <AboutSection />
        <Contact />
      </main>
    </div>
  );
}
