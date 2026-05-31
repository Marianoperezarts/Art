import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "motion/react";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useSpring(0, { stiffness: 350, damping: 30, mass: 0.3 });
  const y = useSpring(0, { stiffness: 350, damping: 30, mass: 0.3 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovering(!!target?.closest("a, button, [data-cursor-hover]"));
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          scale: hovering ? 2.4 : 1,
          backgroundColor: hovering ? "#ffd60a" : "#fafafa",
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="size-3 rounded-full"
      />
    </motion.div>
  );
}
