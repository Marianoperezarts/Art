import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { Cursor } from "@/components/portfolio/Cursor";
import { getProject, projects } from "@/components/portfolio/data";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.title} — Mariano Perez` : "Case Study — Mariano Perez";
    const description = p?.caption ?? "Selected work by Mariano Perez.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(p ? [{ property: "og:image", content: p.img }] : []),
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent-red">
          404 — Off the grid
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-extrabold tracking-tighter">
          That case study<br />doesn't exist.
        </h1>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-yellow hover:underline"
        >
          ← Back to selected works
        </Link>
      </div>
    </div>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: import("@/components/portfolio/data").Project };
  const accent = project.accent === "yellow" ? "text-accent-yellow" : "text-accent-red";
  const accentBg = project.accent === "yellow" ? "bg-accent-yellow" : "bg-accent-red";

  // Adjacent navigation
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Cursor />
      <Nav />

      <main>
        {/* HERO */}
        <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.25em] mb-12">
              <Link to="/" className="text-foreground/50 hover:text-accent-yellow transition-colors">
                ← Index
              </Link>
              <span className={accent}>
                {project.index} / {project.category}
              </span>
            </div>

            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.75rem,10vw,9rem)] font-extrabold tracking-tighter leading-[0.88] text-balance"
            >
              {project.title}
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-2xl text-lg md:text-xl text-foreground/60 leading-relaxed text-pretty"
            >
              {project.caption}
            </motion.p>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-foreground/10 pt-8 text-sm">
              <Meta label="Client" value={project.client} />
              <Meta label="Year" value={project.year} />
              <Meta label="Role" value={project.role} />
              <Meta label="Discipline" value={project.category} />
            </div>
          </div>
        </section>

        {/* HERO IMAGE */}
        <section className="px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-7xl mx-auto aspect-[16/10] overflow-hidden ring-1 ring-foreground/10"
          >
            <img
              src={project.img}
              alt={project.imgAlt}
              width={1920}
              height={1200}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </section>

        {/* OVERVIEW */}
        <section className="px-6 md:px-10 py-24 md:py-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-4">
              <span className={`text-[10px] font-semibold uppercase tracking-[0.3em] ${accent}`}>
                §01 — Overview
              </span>
            </div>
            <div className="md:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl md:text-4xl font-bold tracking-tight leading-[1.15] text-balance"
              >
                {project.overview}
              </motion.p>
            </div>
          </div>
        </section>

        {/* APPROACH + SCOPE */}
        <section className="px-6 md:px-10 py-24 md:py-32 border-t border-foreground/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-4">
              <span className={`text-[10px] font-semibold uppercase tracking-[0.3em] ${accent}`}>
                §02 — Approach
              </span>
              <p className="mt-8 text-lg text-foreground/70 leading-relaxed text-pretty">
                {project.approach}
              </p>
            </div>
            <div className="md:col-span-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-foreground/40">
                Scope
              </span>
              <ul className="mt-8 space-y-3">
                {project.scope.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 text-base font-medium text-foreground/85 border-b border-foreground/10 pb-3"
                  >
                    <span className={`size-1.5 rounded-full ${accentBg}`} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-foreground/40">
                Deliverables
              </span>
              <ul className="mt-8 space-y-3">
                {project.deliverables.map((d, i) => (
                  <li
                    key={d}
                    className="flex items-baseline gap-4 text-base font-medium text-foreground/85 border-b border-foreground/10 pb-3"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-foreground/40 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* QUOTE / KICKER */}
        <section className="px-6 md:px-10 py-24 md:py-32 border-t border-foreground/10">
          <div className="max-w-6xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-[1.05] text-balance"
            >
              <span className={accent}>“</span>Built to outlast the
              quarter it shipped in. Every decision documented, every
              system handed off.<span className={accent}>”</span>
            </motion.p>
            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-foreground/40">
              — Studio Note
            </p>
          </div>
        </section>

        {/* PREV / NEXT */}
        <section className="border-t border-foreground/10">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <AdjacentLink project={prev} direction="prev" />
            <AdjacentLink project={next} direction="next" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground/40">
        {label}
      </span>
      <span className="text-sm md:text-base font-medium text-foreground/90">{value}</span>
    </div>
  );
}

function AdjacentLink({
  project,
  direction,
}: {
  project: { id: string; title: string; index: string; img: string; imgAlt: string };
  direction: "prev" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.id }}
      className={`group relative block overflow-hidden min-h-[260px] md:min-h-[320px] ${
        isNext ? "md:border-l border-foreground/10" : ""
      }`}
    >
      <img
        src={project.img}
        alt={project.imgAlt}
        className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-50 group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-[filter,opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
      <div className="absolute inset-0 bg-background/60" />
      <div
        className={`relative h-full flex flex-col justify-between p-8 md:p-12 ${
          isNext ? "items-end text-right" : "items-start"
        }`}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-foreground/40">
          {isNext ? "Next ↗" : "↖ Previous"}
        </span>
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-yellow">
            {project.index}
          </span>
          <h3 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tighter leading-none group-hover:text-accent-yellow transition-colors duration-500">
            {project.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
