import { motion } from "motion/react";
import portraitImg from "@/assets/portrait.jpg";

export function About() {
  return (
    <section
      id="about"
      className="relative px-6 md:px-10 py-32 md:py-40 border-t border-foreground/10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
        <div className="md:col-span-7">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent-red">
            §02 — The Intelligence
          </span>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] text-balance"
          >
            I believe design is a{" "}
            <span className="text-foreground/40">technical discipline</span>{" "}
            wrapped in an aesthetic shell. My work exists at the intersection of{" "}
            <span className="text-accent-yellow">kinetic motion</span> and
            functional rigor.
          </motion.p>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <Stat label="Years Practicing" value="12" />
            <Stat label="Studios Shipped" value="47" />
            <Stat label="Awards" value="09" accent />
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden ring-1 ring-foreground/10 group">
            <img
              src={portraitImg}
              alt="Portrait of Mariano Perez, designer and art director"
              loading="lazy"
              width={800}
              height={1000}
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
            <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end text-[10px] font-semibold uppercase tracking-[0.2em]">
              <span>Mariano Perez</span>
              <span className="text-accent-yellow">b. 1991</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex flex-col gap-2 border-t border-foreground/10 pt-4">
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
        {label}
      </span>
      <span
        className={`text-3xl font-extrabold tracking-tighter ${accent ? "text-accent-yellow" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
