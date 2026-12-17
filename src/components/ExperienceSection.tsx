import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import type { Experience } from "@/lib/storage";
import ImageLightbox from "./ImageLightbox";
import { getAssetPath } from "@/lib/utils";
import { TextReveal } from "./animations/TextReveal";
import { ChevronDown } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface ExperienceSectionProps {
  experiences: Experience[];
}

const ExperienceSection = ({ experiences }: ExperienceSectionProps) => {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isMobile = useIsMobile();
  
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionRef, { amount: 0.02 });

  // Background opacity scroll progress (usingframer-motion for this one is fine)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 0]);

  // Lenis-compatible scroll tracking: listen directly to native scroll events
  const rawLineProgress = useMotionValue(0);
  // モバイルではスプリングをよりタイトに（遅延を減らす）
  const smoothLineProgress = useSpring(rawLineProgress, 
    isMobile 
      ? { stiffness: 200, damping: 40, restDelta: 0.001 }
      : { stiffness: 100, damping: 30, restDelta: 0.001 }
  );
  const lineScaleY = useTransform(smoothLineProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const updateProgress = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      // Start when top of element is 80% down viewport, end when bottom is at 80% down viewport
      const start = rect.top - viewportH * 0.8;
      const end = rect.bottom - viewportH * 0.8;
      const total = end - start;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -start / total));
      rawLineProgress.set(progress);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, [rawLineProgress]);

  if (experiences.length === 0) return null;

  const toggleAccordion = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <>
      <section ref={sectionRef} id="experience" className="py-32 bg-secondary/30 relative overflow-hidden">
        {/* Animated background element */}
        <motion.div
          style={{ opacity: backgroundOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <div
            className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
            }}
          />
        </motion.div>

        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-16"
          >
            <p className="text-amber-600 text-xs font-display font-bold tracking-[0.3em] uppercase mb-4">
              Works &amp; Experience <span className="text-amber-600/80 ml-2 font-bold tracking-normal text-sm lowercase leading-none">| 2021 — 2026</span>
            </p>
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <div className="flex flex-col md:flex-row md:items-baseline gap-4">
                <TextReveal className="font-display text-4xl md:text-5xl font-bold" wordMode={false}>
                  これまでの経歴
                </TextReveal>
                <motion.span 
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-muted-foreground text-lg md:text-xl font-display font-medium"
                >
                  — デザイナー歴約5年
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative max-w-6xl mx-auto">
            {/* Vertical line - animated on scroll */}
            <div className="absolute left-2 md:left-8 top-4 bottom-8 w-px bg-border">
              <motion.div
                style={{ scaleY: lineScaleY, originY: 0 }}
                className="w-full h-full bg-gradient-to-b from-primary to-primary/30"
              />
            </div>

            <div className="space-y-12">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="relative pl-6 sm:pl-8 md:pl-20"
                >
                  {/* Timeline dot - animated */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="absolute left-[1.5px] md:left-[23px] top-4 md:top-3 w-3.5 h-3.5 md:w-5 md:h-5 rounded-full bg-primary ring-2 md:ring-4 ring-background"
                  >
                    {!isMobile && isSectionInView && (
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    )}
                  </motion.div>

                  <motion.div
                    whileHover={isMobile ? undefined : { y: -8 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="surface-elevated rounded-2xl overflow-hidden card-shadow hover:shadow-xl transition-all duration-500 border border-slate-200/80 hover:border-primary/40 bg-white/95 md:backdrop-blur-md"
                  >
                    <div className="p-[12px] md:p-8">
                      <div className="flex flex-col lg:flex-row gap-3 md:gap-10">
                        {/* LEFT: Image Block */}
                        <div className="w-full lg:w-[52%] flex-shrink-0 space-y-4 md:space-y-6">
                          {/* Main Large Image */}
                          {exp.images && exp.images.length > 0 && (
                            <div 
                              className="w-full aspect-video rounded-3xl overflow-hidden border border-slate-200/80 shadow-md group/main cursor-pointer bg-slate-100/80 relative"
                              onClick={() => setLightbox({ images: exp.images!, index: 0 })}
                            >
                              <img 
                                src={getAssetPath(exp.images[0])} 
                                alt={`${exp.company} Main`}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain transition-transform duration-700 group-hover/main:scale-105"
                              />
                              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/main:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="bg-primary/90 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg backdrop-blur-md translate-y-2 group-hover/main:translate-y-0 transition-transform duration-500">
                                  拡大する
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Thumbnails Grid */}
                          {exp.images && exp.images.length > 1 && (
                            <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5 gap-2 pt-1">
                              {exp.images.slice(1).map((img, idx) => (
                                <div 
                                  key={idx}
                                  className="aspect-square rounded-xl overflow-hidden border border-slate-200/80 cursor-pointer hover:border-primary/50 transition-all hover:scale-105 bg-slate-100 group/thumb relative"
                                  onClick={() => setLightbox({ images: exp.images!, index: idx + 1 })}
                                >
                                  <img 
                                    src={getAssetPath(img)} 
                                    alt={`${exp.company} Thumbnail ${idx + 1}`}
                                    className="w-full h-full object-cover opacity-75 group-hover/thumb:opacity-100 transition-opacity"
                                  />
                                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
 
                        {/* RIGHT: Text Content */}
                        <div className="flex-grow min-w-0 flex flex-col pt-2 justify-between">
                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <span className="text-xs md:text-[11px] px-3 py-1 rounded-full bg-primary/10 text-primary font-display font-bold tracking-widest uppercase border border-primary/20 leading-relaxed text-center">
                                {exp.period}
                              </span>
                            </div>
                            
                            <div>
                              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-2 leading-tight text-foreground group-hover:text-primary transition-colors">
                                {exp.company}
                              </h3>
                              <p className="text-sm md:text-base text-primary font-display font-medium">
                                役割：{exp.role}
                              </p>
                            </div>

                            {/* Extra Details Box (Moved above description for better Scanability and Information Hierarchy) */}
                            {(exp.overview || exp.team) && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-4 md:p-5 rounded-xl bg-secondary/70 border border-slate-200/80">
                                {exp.overview && (
                                  <div className="space-y-1.5">
                                    <h4 className="text-xs md:text-[11px] font-display font-bold uppercase tracking-[0.18em] text-amber-700/85">制作ポイント</h4>
                                    <p className="text-[14px] md:text-sm text-muted-foreground leading-relaxed font-body">
                                      {exp.overview}
                                    </p>
                                  </div>
                                )}
                                {exp.team && (
                                  <div className="space-y-1.5">
                                    <h4 className="text-xs md:text-[11px] font-display font-bold uppercase tracking-[0.18em] text-amber-700/85">制作体制</h4>
                                    <p className="text-[14px] md:text-sm text-muted-foreground leading-relaxed font-body">
                                      {exp.team}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}

                            <p className="text-[14.5px] md:text-base text-muted-foreground font-body leading-relaxed whitespace-pre-wrap">
                              {exp.description}
                            </p>
                          </div>

                          {/* Tags Section */}
                          {exp.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-6">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[11.5px] md:text-[10.5px] font-display font-bold px-2.5 py-1 rounded-lg bg-secondary text-secondary-foreground border border-slate-200/80 tracking-wider hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-colors"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 課題・制作プロセス・改善のポイント アコーディオンをここに配置して横幅全体に拡張 */}
                      {(exp.challenges?.length || exp.process?.length || exp.improvements?.length) && (
                        <div className="mt-6 md:mt-8 border-t border-slate-200/80 pt-6 md:pt-8">
                          <button
                            type="button"
                            onClick={() => toggleAccordion(exp.id)}
                            aria-expanded={expandedId === exp.id}
                            className="w-full flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-secondary/50 px-4 py-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
                          >
                            <span className="text-[13.5px] md:text-sm font-display font-bold tracking-wide text-foreground">
                              課題・制作プロセス・改善のポイント
                            </span>
                            <motion.span
                              animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                              transition={{ duration: 0.25 }}
                              className="text-primary"
                            >
                              <ChevronDown size={18} />
                            </motion.span>
                          </button>

                          <AnimatePresence initial={false}>
                            {expandedId === exp.id && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="pt-5">
                                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                                    {exp.challenges && exp.challenges.length > 0 && (
                                      <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-4">
                                        <h4 className="text-xs md:text-[11px] font-display font-bold uppercase tracking-[0.18em] text-amber-700 mb-3">
                                          プロジェクトの課題
                                        </h4>
                                        <ul className="grid grid-cols-1 gap-3">
                                          {exp.challenges.map((challenge, index) => (
                                            <li key={challenge} className="flex gap-3 rounded-lg bg-white/90 border border-amber-100 p-3 text-[14px] md:text-sm text-muted-foreground leading-relaxed shadow-sm">
                                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
                                                {index + 1}
                                              </span>
                                              <span>{challenge}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}

                                    {exp.process && exp.process.length > 0 && (
                                      <div className="rounded-xl bg-secondary/50 border border-slate-200/80 p-4">
                                        <h4 className="text-xs md:text-[11px] font-display font-bold uppercase tracking-[0.18em] text-amber-700 mb-3">
                                          制作プロセス
                                        </h4>
                                        <ol className="space-y-3">
                                          {exp.process.map((step, index) => (
                                            <li key={step} className="flex gap-3 text-[14px] md:text-sm text-muted-foreground leading-relaxed">
                                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
                                                {index + 1}
                                              </span>
                                              <span>{step}</span>
                                            </li>
                                          ))}
                                        </ol>
                                      </div>
                                    )}

                                    {exp.improvements && exp.improvements.length > 0 && (
                                      <div className="rounded-xl bg-secondary/50 border border-slate-200/80 p-4">
                                        <h4 className="text-xs md:text-[11px] font-display font-bold uppercase tracking-[0.18em] text-amber-700 mb-3">
                                          改善・工夫したポイント
                                        </h4>
                                        <ul className="space-y-3">
                                          {exp.improvements.map((improvement) => (
                                            <li key={improvement} className="flex gap-3 text-[14px] md:text-sm text-muted-foreground leading-relaxed">
                                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                              <span>{improvement}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={lightbox?.images ?? []}
        currentIndex={lightbox?.index ?? 0}
        isOpen={!!lightbox}
        onClose={() => setLightbox(null)}
      />
    </>
  );
};

export default ExperienceSection;
