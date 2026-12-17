import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";

const VisualResearch = ({ active }: { active: boolean }) => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500/5 to-amber-500/5 group-hover:from-orange-500/10 group-hover:to-amber-500/10 transition-colors duration-500">
    <motion.div
      className="w-32 h-24 bg-background/90 border border-orange-500/20 rounded-xl shadow-[0_4px_20px_-4px_rgba(249,115,22,0.1)] p-3 flex flex-col justify-end relative overflow-hidden"
      whileHover={{ scale: 1.05 }}
    >
      {/* Chart line */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          d="M 0,80 Q 25,60 50,70 T 100,30"
          fill="none"
          stroke="currentColor"
          className="text-orange-500"
          strokeWidth="3"
          strokeOpacity="0.5"
          initial={{ pathLength: 1 }}
          animate={active ? { pathLength: [0, 1] } : { pathLength: 1 }}
          transition={active ? { duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" } : { duration: 0.2 }}
        />
        <motion.path
          d="M 100,30 L 100,100 L 0,100 Z"
          fill="currentColor"
          className="text-yellow-500"
          opacity="0.1"
          initial={{ opacity: 0.1 }}
          animate={active ? { opacity: [0, 0.1] } : { opacity: 0.1 }}
          transition={active ? { duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" } : { duration: 0.2 }}
        />
      </svg>
      {/* User interview bubbles */}
      <motion.div 
        animate={active ? { y: [0, -4, 0] } : { y: 0 }}
        transition={active ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
        className="absolute top-3 left-3 w-10 h-6 bg-background border border-yellow-500/30 rounded-lg rounded-bl-sm shadow-sm flex items-center justify-center z-10"
      >
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-orange-500/50 rounded-full" />
          <div className="w-1 h-1 bg-orange-500/50 rounded-full" />
          <div className="w-1 h-1 bg-orange-500/50 rounded-full" />
        </div>
      </motion.div>
      <motion.div 
        animate={active ? { y: [0, -3, 0] } : { y: 0 }}
        transition={active ? { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 } : { duration: 0.2 }}
        className="absolute top-8 right-2 w-8 h-5 bg-background border border-amber-500/30 rounded-lg rounded-br-sm shadow-sm flex items-center justify-center z-10"
      >
        <div className="w-4 h-1 bg-amber-500/50 rounded-full" />
      </motion.div>
    </motion.div>
  </div>
);

const VisualDefine = ({ active }: { active: boolean }) => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500/5 to-orange-500/5 group-hover:from-amber-500/10 group-hover:to-orange-500/10 transition-colors duration-500">
    {/* Flowchart/Tree structure */}
    <div className="relative flex flex-col items-center gap-4 mt-2">
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-16 h-8 bg-amber-500/10 border border-amber-500/30 rounded-md flex items-center justify-center shadow-sm z-10 relative"
      >
        <div className="w-8 h-1.5 bg-amber-500/50 rounded-full" />
        {/* Connection line down */}
        <div className="absolute -bottom-4 left-1/2 w-px h-4 bg-amber-500/30" />
      </motion.div>
      
      <div className="flex gap-6 relative">
        {/* Horizontal connection line */}
        <div className="absolute -top-4 left-[25%] right-[25%] h-px bg-amber-500/30" />
        {/* Vertical connection lines */}
        <div className="absolute -top-4 left-[25%] w-px h-4 bg-amber-500/30" />
        <div className="absolute -top-4 right-[25%] w-px h-4 bg-amber-500/30" />

        <motion.div
          whileHover={{ scale: 1.1, y: -2 }}
          className="w-14 h-16 bg-background/90 border border-amber-500/20 rounded-md shadow-sm flex flex-col p-2 gap-1.5 z-10 relative overflow-hidden"
        >
          <div className="w-full h-4 bg-amber-500/10 rounded-[3px]" />
          <div className="w-full h-1.5 bg-muted-foreground/20 rounded-full mt-auto" />
          <div className="w-2/3 h-1.5 bg-muted-foreground/20 rounded-full" />
          {/* Animated scanline */}
          <motion.div 
            className="absolute top-0 left-0 right-0 h-0.5 bg-amber-500/30"
            animate={active ? { y: [0, 64, 0] } : { y: 20 }}
            transition={active ? { duration: 3, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}
          />
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.1, y: -2 }}
          className="w-14 h-16 bg-background/90 border border-amber-500/20 rounded-md shadow-sm flex flex-col p-2 gap-1.5 z-10 relative overflow-hidden"
        >
          <div className="w-full h-4 bg-amber-500/10 rounded-[3px]" />
          <div className="w-5/6 h-1.5 bg-muted-foreground/20 rounded-full mt-auto" />
          <div className="w-1/2 h-1.5 bg-muted-foreground/20 rounded-full" />
        </motion.div>
      </div>
    </div>
  </div>
);

const VisualPrototype = ({ active }: { active: boolean }) => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500/5 to-yellow-500/5 group-hover:from-orange-500/10 group-hover:to-yellow-500/10 transition-colors duration-500 overflow-hidden">
    <motion.div
      className="w-36 h-24 bg-background/90 border border-orange-500/20 rounded-xl shadow-[0_4px_20px_-4px_rgba(249,115,22,0.15)] p-3 flex flex-col gap-2 relative"
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex justify-between items-center mb-1">
        <div className="w-14 h-2 bg-orange-500/40 rounded-full" />
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-muted-foreground/20" />
          <div className="w-2 h-2 rounded-full bg-muted-foreground/20" />
        </div>
      </div>
      
      {/* List item skeleton */}
      <div className="w-full h-3 bg-muted-foreground/10 rounded-sm" />
      
      {/* Interactive Toggle Row */}
      <div className="flex justify-between items-center mt-1 p-2 bg-orange-500/5 rounded-lg border border-orange-500/10">
        <div className="flex flex-col gap-1.5 w-1/2">
            <div className="w-full h-1.5 bg-orange-500/40 rounded-full" />
            <div className="w-2/3 h-1 bg-muted-foreground/20 rounded-full" />
        </div>
        <motion.div 
          className="w-8 h-4 rounded-full p-0.5 flex items-center shadow-inner"
          animate={active ? { backgroundColor: ["rgba(249, 115, 22, 0.1)", "rgba(249, 115, 22, 0.8)", "rgba(249, 115, 22, 0.1)"] } : { backgroundColor: "rgba(249, 115, 22, 0.65)" }}
          transition={active ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
        >
          <motion.div 
            className="w-3 h-3 bg-white rounded-full shadow-sm"
            animate={active ? { x: [0, 16, 0] } : { x: 14 }}
            transition={active ? { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 1] } : { duration: 0.2 }}
          />
        </motion.div>
      </div>

      {/* Animated Cursor */}
      <motion.div
        className="absolute w-5 h-5 z-20"
        animate={active ? { 
          x: [20, 95, 20], 
          y: [30, 25, 30],
        } : { x: 85, y: 26 }}
        transition={active ? { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 1] } : { duration: 0.2 }}
      >
         <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-foreground drop-shadow-md">
           <path d="M4 4L9 20L12 14L18 17L20 13L14 10L19 5L4 4Z" fill="currentColor" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
         </svg>
         {/* Click Ripple Effect */}
         <motion.div 
            className="absolute top-0 left-0 w-2 h-2 rounded-full border border-orange-500/50"
            animate={active ? { scale: [0, 3, 0], opacity: [0, 1, 0] } : { scale: 0, opacity: 0 }}
            transition={active ? { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 1] } : { duration: 0.2 }}
            style={{ x: -2, y: -2 }}
         />
      </motion.div>
    </motion.div>
  </div>
);

const VisualTest = ({ active }: { active: boolean }) => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-yellow-500/5 to-orange-500/5 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition-colors duration-500 gap-4">
    {/* Option A */}
    <motion.div
      className="w-16 h-24 bg-background/60 border border-muted-foreground/20 rounded-xl flex flex-col items-center pt-3 p-2 relative shadow-sm"
      animate={active ? { opacity: [1, 0.5, 1] } : { opacity: 0.7 }}
      transition={active ? { duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 1] } : { duration: 0.2 }}
    >
      <div className="w-8 h-8 rounded-full bg-muted-foreground/10 mb-2.5" />
      <div className="w-full h-1.5 bg-muted-foreground/10 rounded-full mb-1.5" />
      <div className="w-3/4 h-1.5 bg-muted-foreground/10 rounded-full mb-3" />
      <div className="w-full h-4 bg-muted-foreground/10 rounded-md mt-auto" />
      <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] uppercase font-display font-medium text-muted-foreground/50 bg-background px-1">A</span>
    </motion.div>

    {/* VS text */}
    <div className="text-xs font-bold text-muted-foreground/30 font-display italic">VS</div>

    {/* Option B (Winning) */}
    <motion.div
      className="w-16 h-24 bg-background/95 border border-orange-500/40 rounded-xl flex flex-col items-center pt-3 p-2 relative shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)]"
      animate={active ? { scale: [1, 1.05, 1] } : { scale: 1.03 }}
      transition={active ? { duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 1], delay: 0.1 } : { duration: 0.2 }}
    >
      <div className="w-8 h-8 rounded-full bg-orange-500/10 mb-2.5 relative">
        <div className="absolute inset-1 bg-orange-500/20 rounded-full" />
      </div>
      <div className="w-full h-1.5 bg-orange-500/30 rounded-full mb-1.5" />
      <div className="w-3/4 h-1.5 bg-orange-500/30 rounded-full mb-3" />
      <div className="w-full h-4 bg-orange-500/80 rounded-md mt-auto shadow-[0_2px_8px_rgba(249,115,22,0.4)]" />
      
      <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] uppercase font-display font-bold text-orange-500 bg-background px-1 rounded-sm">B</span>
      
      {/* Success Badge */}
      <motion.div 
        className="absolute -top-3 -right-4 bg-gradient-to-tr from-orange-400 to-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-md z-10 border border-white/20"
        animate={active ? { y: [0, -4, 0], scale: [1, 1.1, 1] } : { y: 0, scale: 1 }}
        transition={active ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
      >
        +84%
      </motion.div>
    </motion.div>
  </div>
);

const processes = [
  {
    id: "01",
    title: "利用状況の把握",
    subtitle: "Context of Use",
    description: "「誰が・どんな環境で・何に追われながら使うのか」を具体的に捉えます。利用端末やITリテラシーの差、業務の前後関係まで整理し、現場で本当に機能する前提条件を見極めます。",
    Visual: VisualResearch,
    caseNote: {
      project: "建設DX SaaS",
      memo: "オフィス管理者と現場作業員で目的・端末・ITリテラシーが異なる実態を整理し、機能混在による迷いを特定。",
      tilt: "-rotate-[0.8deg]",
    },
    details: {
      overview: "ユーザーの言葉だけでなく、利用環境・端末・業務の前後関係・ITリテラシーの差といった「使われる文脈（Context of Use）」を多角的に整理します。問い合わせ傾向や日々の作業の詰まりから、改善インパクトの大きい起点を見極めます。",
      methods: [
        "業務フロー・利用環境の観察",
        "ヘルプ・問い合わせ頻度の分析",
        "既存画面の操作ボトルネック調査",
        "ユーザーインタビュー・競合調査"
      ],
      outputs: ["業務フロー図", "ペルソナ・利用シナリオ", "カスタマージャーニーマップ", "課題整理レポート"],
    }
  },
  {
    id: "02",
    title: "要求事項の定義",
    subtitle: "Define Requirements",
    description: "ユーザーの本当の願いとビジネスゴールをていねいにすり合わせ、プロダクトが解決すべき「真のテーマ」を一緒に見極めて整理します。",
    Visual: VisualDefine,
    caseNote: {
      project: "翻訳管理システム",
      memo: "3権限（一般・テナント・管理者）の役割を整理し、誤操作を防ぐ画面分離を定義。",
      tilt: "rotate-[0.7deg]",
    },
    details: {
      overview: "リサーチ結果をもとに「本当に解決すべき本質的な課題」を特定し、プロダクトが提供するコアバリュー（価値）を定義します。ビジネス要件とユーザー要件のバランスを取ります。",
      methods: ["課題の再定義", "コンセプト設計", "情報アーキテクチャ（IA）設計"],
      outputs: ["ユーザーストーリー", "要件定義書", "サイトマップ", "UIフローチャート"],
    }
  },
  {
    id: "03",
    title: "設計とプロトタイピング",
    subtitle: "Ideate & Prototype",
    description: "課題を解決するアイデアをすばやくビジュアルにし、実際に触って試せるプロトタイプを作ることで、頭の中の仮説を具体的なカタチにしていきます。",
    Visual: VisualPrototype,
    caseNote: {
      project: "覆面調査ダッシュボード",
      memo: "Figmaプロトタイプと共通デザインシステムの整備で開発工数を約40%削減。",
      tilt: "-rotate-[0.6deg]",
    },
    details: {
      overview: "要件定義に基づき、ユーザーが直感的に操作できるインターフェースへと視覚化します。ワイヤーフレームによる情報設計から始まり、実際の操作感やインタラクションを検証可能な高忠実度（High-Fi）のプロトタイプまで構築します。",
      methods: ["ワイヤーフレーム作成", "UIデザイン（表層設計）", "インタラクション設計", "ユーザビリティレビュー"],
      outputs: ["ワイヤーフレーム", "UIモックアップ", "UIコンポーネント", "クリッカブルプロトタイプ（Figma）"],
    }
  },
  {
    id: "04",
    title: "評価と検証",
    subtitle: "Test & Evaluate",
    description: "実際のユーザーにプロダクトを体験してもらうテストを行い、生の声やリアルな反応をもとに、使いやすさをさらに心地よい体験へと磨き上げていきます。",
    Visual: VisualTest,
    caseNote: {
      project: "車載IoT 安全運転アプリ",
      memo: "実機テストからエラー時の迷いを特定し、1画面1アクションの導線へ改善。",
      tilt: "rotate-[0.8deg]",
    },
    details: {
      overview: "作成したプロトタイプを実際のターゲットユーザーに触ってもらい、使いやすさや目標の達成しやすさを検証します。得られたフィードバックから反復的に（Iterative）改善を行い、品質を高めます。",
      methods: ["ユーザビリティテスト", "ヒューリスティック評価", "A/Bテスト"],
      outputs: ["検証レポート", "定量的データ分析結果", "改善アクションリスト（UI改善案）"],
    }
  },
];

/* Hand-drawn SVG accents for editorial warmth */
const SketchUnderline = () => (
  <svg
    viewBox="0 0 280 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-48 md:w-64 h-3.5 text-amber-500/75 mt-1"
    aria-hidden="true"
  >
    <path
      d="M3 10.5C68 3.5 178 2.2 277 8.5"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M28 12.2C102 8.2 195 7.4 252 10.8"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
  </svg>
);

const SketchCurvedArrowRight = () => (
  <svg
    viewBox="0 0 36 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-8 h-5 text-amber-600/60"
    aria-hidden="true"
  >
    <path
      d="M2 13.5C11 7.5 21 7.5 31 11.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M25.5 6.5L32 11.8L25 16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SketchIterationLoop = () => (
  <div className="flex flex-col items-center mt-6 select-none">
    <svg
      viewBox="0 0 920 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hidden lg:block w-full max-w-4xl h-14 text-amber-600/55"
      aria-hidden="true"
    >
      {/* Hand-drawn dashed return curve from Step 04 back to Step 01 */}
      <path
        d="M845 6 C842 42, 740 50, 460 50 C180 50, 78 42, 75 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      {/* Hand-drawn arrowhead pointing up to Step 01 */}
      <path
        d="M68 18 L75 8 L83 17"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <div className="lg:-mt-4 inline-flex items-center gap-2 bg-amber-50/90 border border-dashed border-amber-400/70 rounded-full px-4 py-1.5 shadow-xs">
      <span className="font-caveat text-base font-bold text-amber-700 leading-none">Iteration ↺</span>
      <span className="text-amber-500/60">·</span>
      <span className="font-handwriting text-[13px] md:text-[13px] font-semibold text-amber-900/85 tracking-wide">
        検証で得た気づきを、次の改善サイクルへ循環させる
      </span>
    </div>
  </div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const ProcessCard = ({ 
  process, 
  index, 
  isExpanded, 
  onToggle,
  isSectionInView,
}: { 
  process: typeof processes[0], 
  index: number,
  isExpanded: boolean,
  onToggle: () => void,
  isSectionInView: boolean,
}) => {
  return (
    <motion.div
      variants={itemVariants}
      layout
      transition={{ duration: 0.4, ease: "easeInOut" }}
      data-card-id={process.id}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        // If clicking inside expanded accordion details, don't toggle
        if (target.closest('.accordion-content')) {
          return;
        }
        onToggle();
      }}
      className={`group relative overflow-hidden md:backdrop-blur-sm border rounded-2xl transition-all duration-500 flex flex-col cursor-pointer ${
        isExpanded
          ? "bg-white border-primary/40 shadow-[0_12px_32px_-4px_rgba(217,119,6,0.14)] h-auto"
          : "bg-white/95 border-slate-200/80 hover:bg-white hover:border-primary/35 card-shadow hover:shadow-lg md:min-h-[475px] lg:min-h-[530px]"
      }`}
    >
      {/* Number indicator */}
      <div className="absolute top-4 right-5 text-4xl md:text-5xl font-display font-bold text-primary/10 transition-colors duration-500 group-hover:text-primary/15 select-none z-0">
        {process.id}
      </div>

      <div className="p-5 md:p-6 pb-4 flex-1 flex flex-col relative z-20">
        {/* Graphical Illustration Area */}
        <div className="relative w-full h-32 md:h-36 mb-5 rounded-xl bg-secondary/50 border border-slate-200/70 overflow-hidden z-10 transition-transform duration-500 shrink-0">
          <process.Visual active={isSectionInView} />
        </div>

        <div className="relative z-10 flex flex-col flex-1">
          <h3 className="text-[19px] md:text-xl font-display font-semibold mb-1 flex items-baseline gap-2">
            {process.title}
          </h3>
          <p className="text-primary tracking-widest text-xs font-display uppercase mb-3 opacity-80">
            {process.subtitle}
          </p>
          <p className="text-muted-foreground text-[14.5px] md:text-sm leading-relaxed font-body">
            {process.description}
          </p>

          {/* Hand-drawn Real-World Case Note (実務との紐づけメモ) */}
          <div
            className={`mt-4 rounded-xl bg-amber-50/75 border border-dashed border-amber-400/70 p-3.5 md:p-3 relative transition-transform duration-300 group-hover:rotate-0 ${process.caseNote.tilt}`}
          >
            {/* Subtle tape accent at top center */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-2.5 bg-amber-200/65 rounded-[2px] border border-amber-300/40 pointer-events-none" />
            <div className="flex items-center justify-between gap-2 mb-1.5 md:mb-1 pt-0.5">
              <span className="font-caveat text-base md:text-sm font-bold text-amber-700 tracking-wide leading-none">
                Case Note
              </span>
              <a
                href="#experience"
                onClick={(e) => e.stopPropagation()}
                className="text-xs md:text-[10.5px] font-bold text-amber-800 bg-white/85 hover:bg-amber-100 border border-amber-300/60 px-2.5 md:px-2 py-0.5 rounded-full transition-colors truncate max-w-[175px] md:max-w-[140px]"
                title="経歴セクションで実務詳細を見る"
              >
                {process.caseNote.project} ↗
              </a>
            </div>
            <p className="font-handwriting text-[13.5px] md:text-[12px] text-amber-950/90 leading-relaxed font-semibold">
              {process.caseNote.memo}
            </p>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="mt-auto pt-4 self-start text-sm md:text-xs font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1.5 focus:outline-none"
          >
            {isExpanded ? "閉じる" : "手法・成果物を見る"}
            <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={14} />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Accordion Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="accordion-content overflow-hidden bg-background/50 border-t border-border/50"
          >
            <div className="p-5 md:p-6 text-[14.5px] md:text-sm text-foreground space-y-4">
              <div>
                <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  概要
                </h4>
                <p className="text-muted-foreground leading-relaxed">{process.details.overview}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    具体的な手法
                  </h4>
                  <ul className="space-y-1">
                    {process.details.methods.map((method, idx) => (
                      <li key={idx} className="text-muted-foreground flex items-start gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-muted-foreground/40 before:mt-[7px] before:shrink-0">
                        <span>{method}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    主な成果物
                  </h4>
                  <ul className="space-y-1">
                    {process.details.outputs.map((output, idx) => (
                      <li key={idx} className="text-muted-foreground flex items-start gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-muted-foreground/40 before:mt-[7px] before:shrink-0">
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const HCDSection = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionRef, { amount: 0.05 });

  const handleToggle = (id: string) => {
    setExpandedIds(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section ref={sectionRef} id="hcd-philosophy" className="py-24 md:py-32 relative overflow-hidden bg-background">
      {/* Background decoration (radial-gradient avoids expensive GPU blur-3xl) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-50 pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-amber-600 font-display text-sm font-bold tracking-[0.3em] uppercase mb-4"
            >
              Design Philosophy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-5 flex flex-col gap-1.5"
            >
              <span>Human-Centered Design</span>
              <span className="text-xl md:text-2xl lg:text-3xl font-normal text-muted-foreground/80">
                人間中心設計
              </span>
              <SketchUnderline />
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg md:text-xl font-body leading-relaxed"
            >
              ユーザーの真の課題を見極め、ビジネス目標と直感的な体験を繋ぐ設計プロセス。
              美しさだけでなく、「使いやすさ」と「目的達成」を重視したプロセスを用いてプロダクトを形にします。
            </motion.p>
          </div>

          {/* Hand-drawn margin note callout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="hidden md:flex flex-col items-start lg:items-end shrink-0 -rotate-1"
          >
            <div className="bg-amber-50/85 border border-dashed border-amber-400/70 rounded-2xl px-4 py-3 max-w-[260px] shadow-xs">
              <span className="font-caveat text-sm font-bold text-amber-700 block mb-0.5">
                How I Practice ↓
              </span>
              <p className="font-handwriting text-xs text-amber-950/90 leading-relaxed font-semibold">
                各ステップの下に、実務プロジェクトでの具体的な実践メモを添えています。
              </p>
            </div>
          </motion.div>
        </div>

        {/* Custom Process Flow line between cards for larger screens */}
        <div className="relative">
          {/* Subtle connecting animated line behind the grid */}
          <div className="hidden md:block absolute top-[24%] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-amber-500/25 to-transparent z-0" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative z-10 items-start"
          >
            {processes.map((process, index) => (
              <div key={process.id} className="relative flex flex-col">
                <ProcessCard 
                  process={process} 
                  index={index} 
                  isExpanded={expandedIds.includes(process.id)}
                  onToggle={() => handleToggle(process.id)}
                  isSectionInView={isSectionInView}
                />
                
                {/* Hand-drawn Arrow Flow Indicator pointing to the next step */}
                {index < processes.length - 1 && (
                  <div className="hidden lg:flex absolute top-[150px] -right-6 z-20 w-8 h-8 items-center justify-center pointer-events-none">
                    <motion.div
                      animate={isSectionInView ? { x: [0, 4, 0] } : { x: 0 }}
                      transition={isSectionInView ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
                    >
                      <SketchCurvedArrowRight />
                    </motion.div>
                  </div>
                )}
                {/* Flow indicator for mobile only */}
                {index < processes.length - 1 && (
                  <div className="flex md:hidden justify-center my-3 relative z-20 text-amber-600/50 pointer-events-none">
                    <motion.div
                      animate={isSectionInView ? { y: [0, 5, 0] } : { y: 0 }}
                      transition={isSectionInView ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Hand-drawn Iteration Loop (Step 04 -> Step 01) */}
          <SketchIterationLoop />
        </div>
      </div>
    </section>
  );
};

export default HCDSection;
