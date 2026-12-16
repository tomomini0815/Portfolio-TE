import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";

export const CursorMarqueeLabel = () => {
  const isMobile = useIsMobile();
  const [label, setLabel] = useState("VIEW CASE →");
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const x = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (isMobile) return;

    const checkTarget = (clientX: number, clientY: number) => {
      const el = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
      const target = el?.closest("[data-cursor-marquee-text]") as HTMLElement | null;
      if (target) {
        const text = target.getAttribute("data-cursor-marquee-text") || "VIEW CASE →";
        setLabel(text);
        setActive(true);
      } else {
        setActive(false);
      }
    };

    let lastX = -200;
    let lastY = -200;

    const handleMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      mouseX.set(e.clientX + 14);
      mouseY.set(e.clientY + 14);
      checkTarget(e.clientX, e.clientY);
    };

    const handleScroll = () => {
      if (lastX >= 0 && lastY >= 0) {
        checkTarget(lastX, lastY);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile, mouseX, mouseY]);

  if (isMobile) return null;

  return (
    <motion.div
      style={{ x, y }}
      className="fixed top-0 left-0 z-[100] pointer-events-none print:hidden"
    >
      <div
        className="w-[9.5rem] overflow-hidden rounded-sm bg-[#ffd46e] text-[#141110] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.65,0.05,0,1)]"
        style={{
          transform: active ? "scale(1)" : "scale(0)",
          transformOrigin: "center center",
        }}
      >
        <div className="relative flex whitespace-nowrap py-1.5">
          <span
            className="font-editorial uppercase text-sm tracking-tight px-2 inline-block animate-cursor-marquee"
            style={{ animationPlayState: active ? "running" : "paused" }}
          >
            {label}&nbsp;&nbsp;{label}&nbsp;&nbsp;
          </span>
          <span
            className="font-editorial uppercase text-sm tracking-tight px-2 inline-block animate-cursor-marquee"
            style={{ animationPlayState: active ? "running" : "paused" }}
            aria-hidden="true"
          >
            {label}&nbsp;&nbsp;{label}&nbsp;&nbsp;
          </span>
        </div>
      </div>
    </motion.div>
  );
};
