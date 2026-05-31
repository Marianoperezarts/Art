import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-10"
    >
      {/* Kinetic background marquee */}
      <div
        className="absolute inset-0 flex items-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: marqueeX }}
          className="whitespace-nowrap text-[24vw] font-extrabold tracking-tighter leading-none text-foreground/[0.06] animate-marquee"
        >
          MARIANO PEREZ MARIANO PEREZ MARIANO PEREZ MARIANO PEREZ
        </motion.div>
      </div>

      {/* Top-line meta */}
      <div className="absolute top-28 left-6 md:left-10 right-6 md:right-10 flex justify-between items-end text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
        <span>Portfolio — 2026 / Edition 07</span>
        <span className="hidden md:inline">Buenos Aires ↔ Globally</span>
      </div>

      <motion.div style={{ y: titleY }} className="relative z-10 max-w-5xl">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(3rem,11vw,10rem)] font-extrabold tracking-tighter leading-[0.88] text-balance"
        >
          Precision{" "}
          <span className="text-accent-yellow italic font-normal">Built</span>
          <br />
          To <span className="text-accent-red">Endure.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 text-lg md:text-xl text-foreground/60 max-w-lg leading-relaxed text-pretty"
        >
          Mariano Perez — multidisciplinary designer crafting digital artifacts
          for the next generation of publishing, spatial computing and brand
          systems.
        </motion.p>
      </motion.div>

      {/* Bottom indicator */}
      <div className="absolute bottom-10 left-6 md:left-10 right-6 md:right-10 flex justify-between items-end text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
        <div className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-accent-red animate-pulse" />
          <span>Available — Q3 2026</span>
        </div>
        <a href="#work" className="hover:text-accent-yellow transition-colors">
          Scroll — Selected Works ↓
        </a>
      </div>
    </section>
  );
}
