import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WIPE_PATH =
  "M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001";

export const LoadWipe = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!visible) return;
    // Failsafe so overlay is guaranteed to clear even if animation is interrupted
    const failsafe = window.setTimeout(() => setVisible(false), 2600);
    return () => window.clearTimeout(failsafe);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-pdf-hide
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[1000] pointer-events-none overflow-hidden print:hidden"
        >
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <motion.path
              d={WIPE_PATH}
              fill="none"
              stroke="#ef4a23"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{
                pathLength: 1,
                pathOffset: 0,
                strokeWidth: 320,
              }}
              animate={{
                pathLength: 0,
                pathOffset: 1,
                strokeWidth: 45,
              }}
              transition={{
                delay: 0.35,
                duration: 1.25,
                ease: [0.42, 0, 0.58, 1],
              }}
              onAnimationComplete={() => setVisible(false)}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
