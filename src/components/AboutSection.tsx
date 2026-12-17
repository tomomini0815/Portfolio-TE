import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Magnetic } from "./animations/MagneticButton";
import { DrawUnderline, KnotUnderline } from "./animations/DrawUnderline";
import { useIsMobile } from "@/hooks/useIsMobile";
import { getAssetPath } from "@/lib/utils";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const animateSpheres = !isMobile && isInView;
  const blendClass = isMobile ? "" : "mix-blend-multiply";
  const skills = [
    { label: 'Design Tools', items: ['Figma/Figma Make', 'Adobe XD', 'Photoshop', 'Illustrator'] },
    { label: 'Web & App Design', items: ['Web App UI/UX', 'Mobile App UI/UX', 'Prototyping', 'Design System'] },
    { label: 'Frontend / CMS', items: ['HTML / CSS / JS (基礎知識)', 'WordPress', 'Git / GitHub'] },
    { label: 'Other Tools / AI', items: ['Notion / Miro', 'Slack / Chatwork', 'Cursor / Claude', 'Antigravity / Codex', '画像生成AI'] },
    { 
      label: 'Mindset / 大切にしていること', 
      items: [
        '本質的な課題解決: 要望の背景にある現場課題や「本当のニーズ」を深掘りし、構造から解決します。',
        '一貫した体験設計: ブランドとシステムのルールを揃え、どの画面でも迷わず違和感のないUXを作ります。',
        '直感的なUI具現化: 情報の優先度を明確にし、マニュアルなしでも直感的に操作できる画面を目指します。',
        '柔軟な思考と検証: 変化やフィードバックを柔軟に受け止め、プロトタイプ検証で最適解へ導きます。'
      ] 
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-24 pb-20 relative overflow-hidden bg-gradient-to-b from-background via-background to-secondary/35">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container relative">
        {/* Decorative Floating Spheres (Large, Medium & Small) */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-visible" aria-hidden="true">
          {/* 1. Large Top-Right Primary Sphere */}
          <motion.div
            className={`absolute -top-12 -right-12 w-[260px] h-[260px] md:w-[400px] md:h-[400px] rounded-full opacity-[0.22] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 30% 28%, rgba(239, 74, 35, 0.75), rgba(245, 130, 32, 0.25) 48%, transparent 72%)",
            }}
            animate={animateSpheres ? { y: [0, -36, 20, 0], x: [0, 24, -14, 0], scale: [1, 1.08, 0.96, 1] } : undefined}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* 2. Medium Top-Right Accent Orb */}
          <motion.div
            className={`absolute top-[11%] right-[14%] w-[96px] h-[96px] md:w-[148px] md:h-[148px] rounded-full opacity-[0.24] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 32% 28%, rgba(255, 212, 110, 0.9), rgba(239, 74, 35, 0.35) 55%, transparent 74%)",
            }}
            animate={animateSpheres ? { y: [0, 28, -18, 0], x: [0, -22, 18, 0], scale: [0.92, 1.12, 0.92] } : undefined}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          />

          {/* 3. Small Floating Droplet (Upper Center-Right) */}
          <motion.div
            className={`absolute top-[6%] right-[32%] w-[44px] h-[44px] md:w-[60px] md:h-[60px] rounded-full opacity-[0.26] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 32% 30%, rgba(239, 74, 35, 0.8), rgba(239, 74, 35, 0.15) 60%, transparent 75%)",
            }}
            animate={animateSpheres ? { y: [0, -20, 14, 0], x: [0, 14, -10, 0] } : undefined}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          />

          {/* 4. Medium-Small Upper-Left Soft Sphere */}
          <motion.div
            className={`absolute top-[18%] -left-8 md:left-[-3%] w-[90px] h-[90px] md:w-[130px] md:h-[130px] rounded-full opacity-[0.16] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 30% 30%, rgba(255, 196, 92, 0.8), rgba(239, 74, 35, 0.2) 55%, transparent 74%)",
            }}
            animate={animateSpheres ? { y: [0, 24, -16, 0], x: [0, 18, -12, 0] } : undefined}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />

          {/* 5. Medium Mid-Right Warm Sphere */}
          <motion.div
            className={`hidden md:block absolute top-[46%] right-[4%] w-[165px] h-[165px] rounded-full opacity-[0.18] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 28% 28%, rgba(239, 74, 35, 0.65), rgba(255, 212, 110, 0.25) 54%, transparent 74%)",
            }}
            animate={animateSpheres ? { y: [0, -30, 18, 0], x: [0, -16, 20, 0], scale: [1, 1.06, 0.95, 1] } : undefined}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          />

          {/* 6. Small Mid-Left Pearl */}
          <motion.div
            className={`absolute top-[52%] left-[4%] w-[42px] h-[42px] md:w-[58px] md:h-[58px] rounded-full opacity-[0.24] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 30% 30%, rgba(245, 130, 32, 0.85), rgba(239, 74, 35, 0.2) 58%, transparent 75%)",
            }}
            animate={animateSpheres ? { y: [0, 22, -14, 0], x: [0, 12, -12, 0] } : undefined}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />

          {/* 7. Large Bottom-Left Grounding Sphere */}
          <motion.div
            className={`absolute -bottom-16 -left-16 w-[240px] h-[240px] md:w-[360px] md:h-[360px] rounded-full opacity-[0.18] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 32% 30%, rgba(255, 212, 110, 0.85), rgba(239, 74, 35, 0.28) 52%, transparent 74%)",
            }}
            animate={animateSpheres ? { y: [0, -28, 22, 0], x: [0, 26, -16, 0], scale: [1, 1.07, 0.95, 1] } : undefined}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          />

          {/* 8. Medium Bottom-Right Sphere */}
          <motion.div
            className={`hidden sm:block absolute bottom-[4%] right-[16%] w-[110px] h-[110px] md:w-[155px] md:h-[155px] rounded-full opacity-[0.18] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 30% 28%, rgba(239, 74, 35, 0.7), rgba(255, 196, 92, 0.22) 55%, transparent 74%)",
            }}
            animate={animateSpheres ? { y: [0, 24, -20, 0], x: [0, -20, 14, 0] } : undefined}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          />

          {/* 9. Tiny Bottom-Center Accent Droplet */}
          <motion.div
            className={`absolute bottom-[14%] left-[44%] w-[34px] h-[34px] md:w-[46px] md:h-[46px] rounded-full opacity-[0.22] ${blendClass}`}
            style={{
              background: "radial-gradient(circle at 32% 30%, rgba(239, 74, 35, 0.85), rgba(255, 212, 110, 0.25) 60%, transparent 76%)",
            }}
            animate={animateSpheres ? { y: [0, -16, 12, 0], x: [0, 10, -10, 0] } : undefined}
            transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
          />
        </div>

        {/* Intro Section */}
        <div className="max-w-4xl mb-14 md:mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/10 border border-amber-600/20 text-amber-700 text-xs font-display font-bold tracking-[0.25em] uppercase">
              UI/UX Designer
            </span>
            <div className="h-px w-10 bg-amber-600/30" />
            <span className="text-muted-foreground text-xs font-display font-semibold tracking-[0.25em] uppercase">
              About
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[24px] sm:text-4xl md:text-5xl font-bold mb-7 leading-[1.25] tracking-tight"
          >
            <span className="block">ユーザーの想いと、</span>
            <span className="inline-flex flex-wrap items-baseline">
              <span>プロダクトの価値を</span>
              <KnotUnderline className="ml-1">
                <span className="font-handwriting-bold font-normal text-[#ef4a23] text-[1.12em] inline-block -rotate-[2deg] tracking-wide">
                  繋ぐ
                </span>
                <span className="sr-only">。</span>
              </KnotUnderline>
            </span>
          </motion.h2>
          
          <div className="space-y-4 text-muted-foreground font-body leading-relaxed md:text-lg max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              B2B SaaSの業務ダッシュボードやモバイルアプリを中心に、約5年間UI/UXデザインに携わってきました。
              複雑な要件や業務フローを整理し、誰が見ても迷わず目的へ辿り着ける情報設計を得意としています。
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              リサーチや要件整理の段階から関わり、プロトタイプ検証やデザインシステム構築まで一貫して推進。
              表層の整え方にとどまらず、運用しやすさや開発チームとの連携まで見据えたアウトプットを大切にしています。
            </motion.p>
          </div>

          {/* Integrated CTA Buttons + Kolibrie-style drawn underline link */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8"
          >
            <Magnetic strength={24}>
              <a
                href="#experience"
                className="group relative inline-flex items-center justify-center gap-2 bg-[#ef4a23] text-[#faf3e4] px-6 py-3 md:px-8 md:py-3.5 rounded-full font-editorial font-bold text-xs md:text-sm tracking-widest uppercase overflow-hidden shadow-lg shadow-[#ef4a23]/25 hover:opacity-95 transition-opacity"
              >
                <span className="relative z-10">VIEW WORKS</span>
              </a>
            </Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 text-[#141110] hover:text-[#ef4a23] transition-colors"
            >
              <DrawUnderline always variantIndex={0}>
                <span className="font-editorial-serif text-lg md:text-xl font-medium tracking-tight leading-none">
                  Personal projects
                </span>
              </DrawUnderline>
              <span className="w-6 h-6 rounded-sm bg-[#ef4a23] text-[#faf3e4] inline-flex items-center justify-center overflow-hidden relative shrink-0">
                <span className="inline-flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:translate-y-6">
                  <svg viewBox="0 0 14 13" fill="currentColor" className="w-3 h-3 -translate-y-6 absolute left-1/2 -translate-x-1/2">
                    <path d="M12.94 5.7 9.95 8 6.9 10.37l.84 1.86V0h-2.55v12.23l.85-1.86L3 8 0 5.7V9.05l6.47 4.95 6.47-4.95z" />
                  </svg>
                  <svg viewBox="0 0 14 13" fill="currentColor" className="w-3 h-3">
                    <path d="M12.94 5.7 9.95 8 6.9 10.37l.84 1.86V0h-2.55v12.23l.85-1.86L3 8 0 5.7V9.05l6.47 4.95 6.47-4.95z" />
                  </svg>
                </span>
              </span>
            </a>
          </motion.div>
        </div>

        <div className="space-y-4 relative z-10">
          {/* Mindset */}
          <div className="w-full relative">
            {skills.filter(s => s.label.includes('Mindset')).map((skill) => (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="surface-elevated rounded-2xl p-5 md:p-6 card-shadow border border-slate-200/80 relative z-10 group"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h3 className="font-display font-bold text-base md:text-lg text-amber-600 flex items-center gap-3">
                    {skill.label}
                  </h3>
                  <span className="text-xs font-body text-muted-foreground tracking-wider">
                    4つの行動指針
                  </span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7 relative z-10">
                  {skill.items.map((item, itemIdx) => (
                    <motion.li
                      key={itemIdx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + (0.05 * itemIdx), duration: 0.5 }}
                    >
                      {item.includes(': ') ? (
                        <>
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-amber-600/80 font-display font-bold text-xs tracking-wider">0{itemIdx + 1}</span>
                            <span className="text-foreground font-bold text-base tracking-tight">{item.split(': ')[0]}</span>
                          </div>
                          <span className="text-[15px] text-muted-foreground leading-[1.75] font-body block pl-3.5 ml-1 border-l-2 border-amber-500/25">
                            {item.split(': ')[1]}
                          </span>
                        </>
                      ) : (
                        item
                      )}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Skills Heading + 4-Column Skills Grid */}
          <div className="pt-6">
            <div className="flex items-center gap-4 mb-4">
              <h3 className="font-yellowtail text-3xl sm:text-4xl text-[#ef4a23] leading-none -rotate-[4deg] origin-left shrink-0">
                Skills
              </h3>
              <div className="h-px flex-1 bg-gradient-to-r from-[#ef4a23]/30 via-border to-transparent" />
              <span className="text-xs font-body text-muted-foreground tracking-wider shrink-0">
                スキル・対応ツール
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.filter(s => !s.label.includes('Mindset')).map((skill, i) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="surface-elevated rounded-xl p-5 card-shadow border border-slate-200/80 flex flex-col"
                >
                  <h3 className="font-display font-bold text-[11.5px] md:text-[10px] text-amber-600 mb-3.5 md:mb-4 uppercase tracking-[0.18em]">
                    {skill.label}
                  </h3>
                  <ul className="space-y-2">
                    {skill.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-[14.5px] md:text-sm text-muted-foreground font-body flex items-start gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-amber-600/50 mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
