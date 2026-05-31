import { projects } from "./data";
import { ProjectTile } from "./ProjectTile";

export function WorkGrid() {
  return (
    <section id="work" className="relative px-6 md:px-10 py-24 md:py-32">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16 border-b border-foreground/10 pb-6">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-red">
            §01 — Selected Works
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tighter">
            Ten artifacts. <span className="text-foreground/40">2022–2025.</span>
          </h2>
        </div>
        <p className="text-sm text-foreground/50 max-w-xs leading-relaxed">
          Long-form case studies on request. Each project documented with
          process, system, and aftermath.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[110px]">
        {projects.map((p, i) => (
          <ProjectTile key={p.id} project={p} delay={i * 0.08} />
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <a
          href="#contact"
          className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/60 hover:text-accent-yellow transition-colors"
        >
          Full Archive on request
          <span className="size-1.5 rounded-full bg-accent-red group-hover:scale-150 transition-transform" />
        </a>
      </div>
    </section>
  );
}
