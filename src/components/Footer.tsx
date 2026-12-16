import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { DrawUnderline } from "./animations/DrawUnderline";

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden pt-20 pb-14 bg-[#141110] text-[#faf3e4] border-t border-[#faf3e4]/12"
    >
      {/* 背景：控えめな温かみのあるオーブ */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.06, 0.11, 0.06] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] max-w-[540px] max-h-[540px] rounded-full bg-[#ef4a23] blur-3xl"
        />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center gap-6">
        {/* 区切り線 + ラベル */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 text-[#ef4a23]"
        >
          <div className="h-px w-10 bg-[#ef4a23]/45" />
          <span className="text-[11px] font-mono font-bold tracking-[0.35em] uppercase">
            End of Portfolio
          </span>
          <div className="h-px w-10 bg-[#ef4a23]/45" />
        </motion.div>

        {/* メインコピー */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-[1.2] text-[#faf3e4]"
        >
          Thank you for watching{" "}
          <DrawUnderline always variantIndex={0} colorClass="text-[#ef4a23]">
            <span className="text-gradient">to the end.</span>
          </DrawUnderline>
        </motion.h2>

        {/* サブコピー */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#faf3e4]/75 font-body text-base md:text-lg leading-relaxed max-w-md mt-1"
        >
          Let's make something{" "}
          <em className="not-italic text-[#ffd46e] font-semibold">great</em>{" "}
          together.
        </motion.p>

        {/* Back to Top ボタン */}
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#faf3e4]/10 hover:bg-[#ef4a23] text-[#faf3e4] border border-[#faf3e4]/18 hover:border-[#ef4a23] text-xs font-mono font-bold tracking-widest uppercase transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp size={14} />
        </motion.button>

        {/* ブランドロゴ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <p className="font-yellowtail text-3xl sm:text-4xl text-[#ef4a23] leading-none -rotate-[4deg]">
            Portfolio<span className="text-[#faf3e4]">.</span>
          </p>
        </motion.div>

        {/* ボーダー区切り */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-[#faf3e4]/25 to-transparent origin-center"
        />

        {/* コピーライト */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xs text-[#faf3e4]/50 font-body tracking-wider"
        >
          © {new Date().getFullYear()} All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
