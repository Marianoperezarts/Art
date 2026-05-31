import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-6 flex justify-between items-center mix-blend-difference pointer-events-none"
      aria-label="Primary"
    >
      <a
        href="/#top"
        className="pointer-events-auto text-2xl font-extrabold tracking-tighter text-foreground"
      >
        MP<span className="text-accent-red">.</span>
      </a>
      <div
        className={`pointer-events-auto flex items-center gap-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-70"
        }`}
      >
        <a href="/#work" className="hover:text-accent-yellow transition-colors">Selected Works</a>
        <a href="/#about" className="hover:text-accent-yellow transition-colors">Intelligence</a>
        <a href="/#contact" className="hover:text-accent-yellow transition-colors">Interface</a>
      </div>
    </nav>
  );
}
