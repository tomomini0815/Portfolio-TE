import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Smartphone, Code } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

const DemoAppSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  // Keep Flutter Web iframe mounted only while near the viewport so WebGL/Wasm does not heat up mobile devices offscreen
  const isNearViewport = useInView(containerRef, { margin: "500px 0px 500px 0px" });
  const isVisible = useInView(containerRef, { amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // To show a loading state for iframe to prevent abrupt popping
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!isNearViewport) {
      setIframeLoaded(false);
    }
  }, [isNearViewport]);

  return (
    <section 
      ref={containerRef}
      className="relative py-24 md:py-36 overflow-hidden"
    >
      {/* Background styling with a subtle green tint for ZenLiving theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-emerald-50/30 dark:via-emerald-950/10 to-background pointer-events-none" />
      
      {/* Decorative backdrop glow (radial-gradient avoids expensive GPU blur filter) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Top Badge (Text Only) */}
            <div className="text-amber-600 text-xs font-bold uppercase tracking-[0.3em] mb-2">
              DEMO APP / 簡易デモアプリ
            </div>
            
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-foreground drop-shadow-sm leading-[1.25] mb-5">
              <span className="block">実際に触れる</span>
              <span className="block mt-2 sm:mt-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
                プロトタイプ体験
              </span>
            </h2>
            
            {/* Description Area */}
            <div className="w-full max-w-xl flex flex-col gap-4">
              <p className="text-foreground/80 text-sm sm:text-base md:text-lg leading-relaxed font-bold tracking-wide">
                「住まう」と「泊まる」が融合した、和風でモダンな宿泊予約アプリ『ZenLiving』のプロトタイプです。
              </p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-6">
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 hover:bg-emerald-500/20 transition-colors shadow-sm">
                <Code className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-sm text-foreground/90">Flutter App</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 hover:bg-emerald-500/20 transition-colors shadow-sm">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-sm text-foreground/80">Touch Enabled</span>
              </div>
            </div>

            {/* Combined Instruction & Warning Card */}
            <div className="mt-8 overflow-visible relative group w-full max-w-xl">
              {/* Premium Diffused Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/15 via-teal-400/15 to-emerald-500/15 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative bg-white/95 md:backdrop-blur-xl border border-emerald-200/80 rounded-2xl p-3 sm:p-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)] transition-all duration-500 group-hover:border-emerald-500/40 group-hover:shadow-emerald-500/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 text-amber-600 border border-amber-500/20">
                    <Smartphone className={`w-5 h-5 sm:w-6 sm:h-6 ${isVisible && !isMobile ? "animate-bounce" : ""}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground font-bold text-[13px] sm:text-[15px] md:text-lg tracking-tight leading-snug">
                      スマホの画面内で<span className="text-amber-600 text-sm sm:text-base md:text-xl ml-1">スクロール・タップ</span>して操作できます
                    </p>
                  </div>
                </div>
                
                {/* Visual Separator */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-2" />
                
                {/* Note Content Integrated */}
                <div className="flex items-start gap-2 px-1">
                  <div className="flex-shrink-0 mt-0.5 flex items-center justify-center w-4 h-4 rounded-full border border-amber-600/50 text-amber-600 text-[10px] font-bold">!</div>
                  <p className="text-[11px] sm:text-[13px] text-amber-700 leading-relaxed font-bold">
                    一部の主要機能のみ動作する簡易デモ版です。全体の雰囲気や操作感をご体験ください。
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Iframe Mockup */}
          <motion.div 
            className="flex-1 flex justify-center lg:justify-end"
            style={isMobile ? undefined : { y, opacity }}
          >
            <div className="relative group perspective-1000">
              {/* Glow effect around the phone */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 to-teal-400/20 rounded-[3.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Phone Frame */}
              <div className="relative w-[340px] sm:w-[380px] lg:w-[400px] h-[720px] sm:h-[780px] lg:h-[820px] bg-black rounded-[3rem] p-3 shadow-2xl ring-1 ring-border border-4 border-slate-900/40 dark:border-slate-800 transition-all duration-300">
                {/* Notch / Dynamic Island */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-20 flex justify-center items-end pb-1.5">
                  <div className="w-16 h-1.5 rounded-full bg-slate-800" />
                </div>
                
                {/* Screen Content */}
                <div className="relative w-full h-full rounded-[2.25rem] overflow-hidden bg-background">
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-emerald-50 dark:bg-emerald-950">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Loading Prototype...</span>
                      </div>
                    </div>
                  )}
                  
                  {/* The actual Flutter Web app iframe (mounted only when near viewport) */}
                  {isNearViewport && (
                    <iframe 
                      src="https://zenliving-flutter-mu.vercel.app/"
                      loading="lazy"
                      className="w-full h-full border-none"
                      style={{ opacity: iframeLoaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
                      onLoad={() => setIframeLoaded(true)}
                      title="ZenLiving Interactive Prototype"
                      sandbox="allow-scripts allow-same-origin allow-forms"
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default DemoAppSection;
