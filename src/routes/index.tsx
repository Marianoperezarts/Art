import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
import { About } from "@/components/portfolio/About";
import { Footer } from "@/components/portfolio/Footer";
import { Cursor } from "@/components/portfolio/Cursor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mariano Perez — Designer & Art Director" },
      {
        name: "description",
        content:
          "Selected works by Mariano Perez. Editorial systems, spatial computing, sustainability identity and product design — 2024–2026.",
      },
      { property: "og:title", content: "Mariano Perez — Designer & Art Director" },
      {
        property: "og:description",
        content:
          "Multidisciplinary designer crafting digital artifacts for the next generation of publishing, spatial computing and brand systems.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <WorkGrid />
        <About />
      </main>
      <Footer />
    </div>
  );
}
