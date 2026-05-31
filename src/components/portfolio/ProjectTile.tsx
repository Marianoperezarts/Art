import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import type { Project } from "./data";

export function ProjectTile({ project, delay = 0 }: { project: Project; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const x = useSpring(mvX, { stiffness: 150, damping: 18 });
  const y = useSpring(mvY, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(y, [-1, 1], [4, -4]);
  const rotateY = useTransform(x, [-1, 1], [-4, 4]);
  const dotX = useTransform(x, (v) => v * 30);
  const dotY = useTransform(y, (v) => v * 30);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mvX.set(px * 2);
    mvY.set(py * 2);
  };
  const handleLeave = () => {
    mvX.set(0);
    mvY.set(0);
  };

  const accentText = project.accent === "yellow" ? "text-accent-yellow" : "text-accent-red";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1000 }}
      className={`group relative overflow-hidden bg-white/[0.04] ring-1 ring-foreground/5 ${project.span} min-h-[280px]`}
    >
      <Link
        to="/work/$slug"
        params={{ slug: project.id }}
        aria-label={`Open case study: ${project.title}`}
        className="absolute inset-0 z-10"
      />
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full pointer-events-none"
      >
        <img
          src={project.img}
          alt={project.imgAlt}
          loading="lazy"
          width={1200}
          height={1200}
          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/0 to-background/0" />

        <div className="absolute top-5 left-5 right-5 flex justify-between items-start text-[10px] font-semibold uppercase tracking-[0.2em]">
          <span className={accentText}>{project.index} / {project.category}</span>
          <span className="text-foreground/40">{project.year}</span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col gap-2">
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-none">
            {project.title}
          </h3>
          <div className="flex items-end justify-between gap-4">
            <p className="text-sm text-foreground/60 max-w-md leading-relaxed text-pretty opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
              {project.caption}
            </p>
            <span
              className={`shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] ${accentText} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
            >
              View ↗
            </span>
          </div>
        </div>

        <motion.span
          style={{ x: dotX, y: dotY }}
          className={`pointer-events-none absolute top-1/2 left-1/2 size-2 -ml-1 -mt-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            project.accent === "yellow" ? "bg-accent-yellow" : "bg-accent-red"
          }`}
        />
      </motion.div>
    </motion.div>
  );
}
