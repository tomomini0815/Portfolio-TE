import { motion } from "framer-motion";
import { Magnetic } from "./animations/MagneticButton";
import { DrawUnderline, KnotUnderline } from "./animations/DrawUnderline";
import { getAssetPath } from "@/lib/utils";

const AboutSection = () => {
  const skills = [
    { label: 'Design Tools', items: ['Figma/Figma Make', 'Adobe XD', 'Photoshop', 'Illustrator'] },
    { label: 'Web & App Design', items: ['Web App UI/UX', 'Mobile App UI/UX', 'Prototyping', 'Design System'] },
    { label: 'Frontend / CMS', items: ['HTML / CSS / JS (基礎知識)', 'WordPress', 'Git / GitHub'] },
    { label: 'Other Tools / AI', items: ['Notion / Miro', 'Slack / Chatwork', 'Cursor / Claude', 'Antigravity / Codex', '画像生成AI'] },
    { 
      label: 'Mindset / 大切にしていること', 
      items: [
        '本質的な課題解決: 要望の背景にある「本当のニーズ」から設計を開始します。',
        '一貫した体験設計: ブランドやシステムのトーンを揃え、どこを触っても違和感のない体験を作ります。',
        '柔軟な思考と対応: 変化やフィードバックをポジティブに捉え、より良い着地点を模索します。'
      ] 
    },
  ];

  return (
    <section id="about" className="py-24 pb-20 relative overflow-hidden bg-gradient-to-b from-background via-background to-secondary/35">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container relative">
        {/* Decorative Spheres */}
        <div className="absolute top-[-10%] right-[-5%] w-[420px] h-[420px] hidden md:block pointer-events-none z-0">
          <motion.div
            className="w-full h-full rounded-full opacity-20 mix-blend-multiply"
            style={{
              background: "radial-gradient(circle at 30% 30%, hsl(var(--primary) / 0.5), transparent 70%)",
            }}
            animate={{
              y: [0, -60, 30, 0],
              x: [0, 40, -20, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Secondary smaller orb for more depth */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full opacity-15 mix-blend-multiply"
            style={{
              background: "radial-gradient(circle at 30% 30%, hsl(var(--primary) / 0.4), transparent 70%)",
            }}
            animate={{
              y: [0, 40, -20, 0],
              x: [0, -30, 30, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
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
                  繋ぐ。
                </span>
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
                <span className="relative z-10">VIEW EXPERIENCE</span>
              </a>
            </Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 text-[#141110] hover:text-[#ef4a23] transition-colors"
            >
              <DrawUnderline always variantIndex={0}>
                <span className="font-editorial-serif text-lg md:text-xl font-medium tracking-tight leading-none">
                  See selected works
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

        <div className="space-y-4">
          {/* Mindset - Slimmer padding */}
          <div className="w-full">
            {skills.filter(s => s.label.includes('Mindset')).map((skill) => (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="surface-elevated rounded-2xl p-6 md:p-8 card-shadow border border-slate-200/80 relative group"
              >
                <div className="absolute top-0 right-0 p-6 opacity-[0.04] pointer-events-none transition-opacity group-hover:opacity-[0.08] duration-500">
                  <img src={getAssetPath("/favicon.png")} alt="" className="w-24 h-24 grayscale brightness-0" />
                </div>
                
                <h3 className="font-display font-bold text-lg text-amber-600 mb-6 flex items-center gap-4">
                  {skill.label}
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative z-10">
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
                          <div className="flex items-baseline gap-2.5 mb-2">
                            <span className="text-amber-600/60 font-display font-semibold text-xs">0{itemIdx + 1}</span>
                            <span className="text-foreground font-bold text-base">{item.split(': ')[0]}</span>
                          </div>
                          <span className="text-sm text-muted-foreground leading-relaxed font-body block pl-6 border-l-2 border-amber-500/25">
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
                  <h3 className="font-display font-bold text-[10px] text-amber-600 mb-4 uppercase tracking-[0.2em]">
                    {skill.label}
                  </h3>
                  <ul className="space-y-2">
                    {skill.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-sm text-muted-foreground font-body flex items-start gap-2.5">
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
