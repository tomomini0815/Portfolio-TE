import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Sparkles, Monitor, Smartphone, Layers, ChevronLeft, ChevronRight, Pause, Play, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/storage";
import { getAssetPath } from "@/lib/utils";
import ImageLightbox from "./ImageLightbox";

interface AinanceScreen {
  id: string;
  label: string;
  caption: string;
  pc: string;
  mobile: string;
}

const AINANCE_SCREENS: AinanceScreen[] = [
  {
    id: "dashboard",
    label: "財務サマリー",
    caption: "売上・経費・収支バランスと月次キャッシュフロー推移を一画面で俯瞰",
    pc: "/thumbnails/ainance/pc-01-dashboard.png",
    mobile: "/thumbnails/ainance/mobile-01-dashboard.png",
  },
  {
    id: "transactions",
    label: "取引一覧",
    caption: "検索・フィルタで日々の取引履歴や勘定科目をスムーズに確認・編集",
    pc: "/thumbnails/ainance/pc-02-transactions.png",
    mobile: "/thumbnails/ainance/mobile-02-transactions.png",
  },
  {
    id: "inbox",
    label: "確認待ち",
    caption: "AIレシート読取・音声入力で自動起票された未承認データを一括承認",
    pc: "/thumbnails/ainance/pc-03-inbox.png",
    mobile: "/thumbnails/ainance/mobile-03-inbox.png",
  },
  {
    id: "analysis",
    label: "経営分析",
    caption: "収益・支出・利益の推移とカテゴリ別内訳をインタラクティブに可視化",
    pc: "/thumbnails/ainance/pc-04-analysis.png",
    mobile: "/thumbnails/ainance/mobile-04-analysis.png",
  },
  {
    id: "pl",
    label: "損益計算書",
    caption: "青色申告決算書ベースの損益計算書（P/L）をリアルタイムにプレビュー",
    pc: "/thumbnails/ainance/pc-05-pl.png",
    mobile: "/thumbnails/ainance/mobile-05-pl.png",
  },
];

type DeviceViewMode = "dual" | "pc" | "mobile";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 56 : -56,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    opacity: 0,
  }),
};

const PhoneFrame = ({
  src,
  alt,
  className = "",
  onClick,
  title,
}: {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  title?: string;
}) => (
  <div
    onClick={onClick}
    title={title}
    className={`relative rounded-[1.55rem] p-[5px] bg-slate-900 shadow-[0_20px_42px_-10px_rgba(15,23,42,0.35)] ring-1 ring-slate-700/80 ${className}`}
  >
    {/* Exact 1000x2080 mobile screen ratio with matching top dark bezel bar */}
    <div className="rounded-[1.25rem] overflow-hidden bg-[#0B1221] flex flex-col">
      <div className="h-3.5 bg-[#0B1221] flex items-center justify-center shrink-0">
        <div className="w-10 h-1 rounded-full bg-slate-700/90" />
      </div>
      <div className="w-full aspect-[1000/2080] overflow-hidden bg-white">
        <img
          src={getAssetPath(src)}
          alt={alt}
          className="w-full h-full block object-cover render-crisp"
        />
      </div>
    </div>
  </div>
);

const AUTO_SLIDE_MS = 3500;

const AinanceShowcase = ({
  onZoomImage,
}: {
  onZoomImage: (images: string[], index: number) => void;
}) => {
  const [[activeIdx, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [viewMode, setViewMode] = useState<DeviceViewMode>("dual");
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = AINANCE_SCREENS.length;
  const current = AINANCE_SCREENS[activeIdx];
  const prevIdx = (activeIdx - 1 + total) % total;
  const nextIdx = (activeIdx + 1) % total;

  const openFullZoom = () => {
    const imgs = viewMode === "mobile"
      ? AINANCE_SCREENS.map((s) => s.mobile)
      : AINANCE_SCREENS.map((s) => s.pc);
    onZoomImage(imgs, activeIdx);
  };

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, activeIdx, total]);

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => [(prev + newDirection + total) % total, newDirection]);
  };

  const goTo = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    const dir = targetIdx > activeIdx ? 1 : -1;
    setSlide([targetIdx, dir]);
  };

  return (
    <div
      className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-slate-50 via-blue-50/40 to-emerald-50/30 p-3.5 sm:p-5 select-none relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Bar: Screen Index + Auto-play toggle + Device View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 pr-12 md:pr-0 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-blue-600/10 text-blue-700 font-mono text-[11px] font-bold">
            0{activeIdx + 1} / 0{total}
          </span>
          <span className="text-xs sm:text-sm font-bold text-slate-800">{current.label}</span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "自動スライドを一時停止" : "自動スライドを再開"}
            title={isAutoPlaying ? "自動スライド中（クリックで一時停止）" : "一時停止中（クリックで再開）"}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors cursor-pointer ${
              isAutoPlaying
                ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/25 hover:bg-emerald-500/20"
                : "bg-slate-200/70 text-slate-600 border-slate-300 hover:bg-slate-200"
            }`}
          >
            {isAutoPlaying ? <Pause size={10} /> : <Play size={10} />}
            <span>{isAutoPlaying ? "AUTO" : "PAUSE"}</span>
          </button>
        </div>

        {/* View Mode Segmented Control + Full Zoom */}
        <div className="flex items-center gap-1.5">
          <div className="inline-flex items-center rounded-full bg-white/90 border border-slate-200/90 p-0.5 shadow-xs">
            {(
              [
                { id: "dual", label: "PC+スマホ", Icon: Layers },
                { id: "pc", label: "PC", Icon: Monitor },
                { id: "mobile", label: "スマホ", Icon: Smartphone },
              ] as const
            ).map(({ id, label, Icon }) => {
              const isActive = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon size={12} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={openFullZoom}
            title="原寸サイズで拡大表示"
            aria-label="原寸サイズで拡大表示"
            className="p-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-600 hover:text-slate-950 shadow-xs transition-colors cursor-pointer"
          >
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      {/* Main Interactive Slide Stage */}
      <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] md:min-h-[410px] flex items-center justify-center py-4 overflow-hidden">
        {/* Prev / Next Floating Controls */}
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="前の画面"
          className="absolute left-0.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="次の画面"
          className="absolute right-0.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        <AnimatePresence mode="wait" custom={direction}>
          {viewMode === "dual" && (
            <motion.div
              key={`dual-${current.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[540px] px-7 flex items-center justify-center"
            >
              {/* PC Browser Mockup (exact 2560x1600 = 16/10 ratio) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                onClick={() => setViewMode("pc")}
                title="クリックしてPC画面を拡大表示"
                className="w-[86%] mr-auto rounded-xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.18)] cursor-zoom-in"
              >
                <div className="h-5 bg-slate-100 border-b border-slate-200/80 px-2.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[9px] font-mono text-slate-400 truncate">
                    ainance.jp/{current.id}
                  </span>
                </div>
                <div className="w-full aspect-[16/10] bg-white">
                  <img
                    src={getAssetPath(current.pc)}
                    alt={`Ainance PC - ${current.label}`}
                    className="w-full h-full block object-cover render-crisp"
                  />
                </div>
              </motion.div>

              {/* Floating Mobile Frame (Exact 1000x2080 ratio, Bottom Right Overlap) */}
              <motion.div
                whileHover={{ y: -5, scale: 1.03 }}
                transition={{ duration: 0.25 }}
                className="absolute right-5 sm:right-6 bottom-[-8px] w-[112px] sm:w-[126px] z-20"
              >
                <PhoneFrame
                  src={current.mobile}
                  alt={`Ainance Mobile - ${current.label}`}
                  onClick={() => setViewMode("mobile")}
                  title="クリックしてスマホ画面をスライド表示"
                  className="cursor-zoom-in"
                />
              </motion.div>
            </motion.div>
          )}

          {viewMode === "pc" && (
            <motion.div
              key={`pc-${current.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setViewMode("dual")}
              title="クリックしてPC+スマホ表示に戻る"
              className="w-full px-8 cursor-zoom-out"
            >
              <div className="rounded-xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.2)]">
                <div className="h-5 bg-slate-100 border-b border-slate-200/80 px-2.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[9px] font-mono text-slate-400">
                    ainance.jp/{current.id}
                  </span>
                </div>
                <div className="w-full aspect-[16/10] bg-white">
                  <img
                    src={getAssetPath(current.pc)}
                    alt={`Ainance PC - ${current.label}`}
                    className="w-full h-full block object-cover render-crisp"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {viewMode === "mobile" && (
            <motion.div
              key={`mobile-${current.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex items-center justify-center gap-4 sm:gap-6 px-8"
            >
              {/* Peeking Previous Mobile Slide */}
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label={`前の画面: ${AINANCE_SCREENS[prevIdx].label}`}
                className="hidden sm:block w-[124px] opacity-45 hover:opacity-75 scale-90 transition-all cursor-pointer shrink-0 focus:outline-none"
              >
                <PhoneFrame
                  src={AINANCE_SCREENS[prevIdx].mobile}
                  alt={`Ainance Mobile - ${AINANCE_SCREENS[prevIdx].label}`}
                />
              </button>

              {/* Center Active Mobile Slide (Exact 1000x2080 aspect ratio) */}
              <div className="w-[186px] sm:w-[202px] shrink-0 z-20">
                <PhoneFrame
                  src={current.mobile}
                  alt={`Ainance Mobile - ${current.label}`}
                  onClick={openFullZoom}
                  title="クリックして原寸サイズで拡大表示"
                  className="cursor-zoom-in"
                />
              </div>

              {/* Peeking Next Mobile Slide */}
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label={`次の画面: ${AINANCE_SCREENS[nextIdx].label}`}
                className="hidden sm:block w-[124px] opacity-45 hover:opacity-75 scale-90 transition-all cursor-pointer shrink-0 focus:outline-none"
              >
                <PhoneFrame
                  src={AINANCE_SCREENS[nextIdx].mobile}
                  alt={`Ainance Mobile - ${AINANCE_SCREENS[nextIdx].label}`}
                />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Area: Auto-slide Progress + Feature Caption + 5-Screen Pill Selector */}
      <div className="pt-3 border-t border-slate-200/80 space-y-2.5 relative">
        {isAutoPlaying && !isHovered && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-200/60 overflow-hidden">
            <motion.div
              key={`progress-${activeIdx}-${viewMode}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
              className="h-full bg-blue-600/75 origin-left"
            />
          </div>
        )}
        <p className="text-[11.5px] sm:text-xs text-slate-600 text-center font-medium leading-relaxed min-h-[1.5rem]">
          {current.caption}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {AINANCE_SCREENS.map((screen, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-white/85 text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1">0{idx + 1}</span>
                {screen.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const LIFEBRIDGE_SLIDES = [
  {
    id: "lp",
    label: "トップ・LP",
    caption: "11のライフイベントから選ぶだけで、必要な手続きと給付金をAIがロードマップ化",
    image: "/thumbnails/lifebridge/01-lp.jpg",
  },
  {
    id: "dashboard",
    label: "全体ダッシュボード",
    caption: "全体進捗・獲得済み給付金・優先タスクとライフイベント別の達成状況を一目で把握",
    image: "/thumbnails/lifebridge/02-dashboard.jpg",
  },
  {
    id: "recommendations",
    label: "おすすめ給付金",
    caption: "出産育児一時金・児童手当など、申請漏れしやすい給付金を「あなたへのおすすめ」で提案",
    image: "/thumbnails/lifebridge/03-recommendations.jpg",
  },
  {
    id: "roadmap",
    label: "イベント別手順",
    caption: "「子どもが生まれた」等の転機ごとに、期限・優先度・給付額・申請方法をチェックリスト化",
    image: "/thumbnails/lifebridge/04-roadmap.jpg",
  },
];

const LifeBridgeShowcase = ({
  onZoomImage,
}: {
  onZoomImage: (images: string[], index: number) => void;
}) => {
  const [[activeIdx, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = LIFEBRIDGE_SLIDES.length;
  const current = LIFEBRIDGE_SLIDES[activeIdx];

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, activeIdx, total]);

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => [(prev + newDirection + total) % total, newDirection]);
  };

  const goTo = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    const dir = targetIdx > activeIdx ? 1 : -1;
    setSlide([targetIdx, dir]);
  };

  const openFullZoom = () => {
    onZoomImage(
      LIFEBRIDGE_SLIDES.map((s) => s.image),
      activeIdx
    );
  };

  return (
    <div
      className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#f3f8ee] via-[#edf5e4] to-[#e4efd9] p-3.5 sm:p-5 select-none relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Bar: Index + Auto toggle + Full Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 pr-12 md:pr-0 border-b border-emerald-900/10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-emerald-800/10 text-emerald-900 font-mono text-[11px] font-bold">
            0{activeIdx + 1} / 0{total}
          </span>
          <span className="text-xs sm:text-sm font-bold text-emerald-950">{current.label}</span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "自動スライドを一時停止" : "自動スライドを再開"}
            title={isAutoPlaying ? "自動スライド中（クリックで一時停止）" : "一時停止中（クリックで再開）"}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors cursor-pointer ${
              isAutoPlaying
                ? "bg-emerald-700/10 text-emerald-900 border-emerald-700/25 hover:bg-emerald-700/20"
                : "bg-white/70 text-slate-600 border-slate-300 hover:bg-white"
            }`}
          >
            {isAutoPlaying ? <Pause size={10} /> : <Play size={10} />}
            <span>{isAutoPlaying ? "AUTO" : "PAUSE"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={openFullZoom}
          title="原寸サイズで拡大表示"
          aria-label="原寸サイズで拡大表示"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white border border-emerald-900/15 text-[11px] font-semibold text-emerald-950 shadow-xs transition-colors cursor-pointer"
        >
          <Maximize2 size={12} />
          <span>拡大</span>
        </button>
      </div>

      {/* Main Auto-Slide Stage */}
      <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] md:min-h-[390px] flex items-center justify-center py-3 overflow-hidden">
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="前の画面"
          className="absolute left-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-emerald-900/15 shadow-md flex items-center justify-center text-emerald-950 transition-all cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="次の画面"
          className="absolute right-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-emerald-900/15 shadow-md flex items-center justify-center text-emerald-950 transition-all cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={openFullZoom}
            title="クリックして原寸サイズで拡大表示"
            className="w-full px-6 sm:px-7 cursor-zoom-in"
          >
            <div className="w-full rounded-xl overflow-hidden shadow-[0_18px_42px_-12px_rgba(17,75,51,0.18)] border border-emerald-900/10 bg-[#e7f0de]">
              <img
                src={getAssetPath(current.image)}
                alt={`LifeBridge - ${current.label}`}
                className="w-full h-auto block object-contain"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Area: Progress + Caption + 4-Step Tabs */}
      <div className="pt-3 border-t border-emerald-900/10 space-y-2.5 relative">
        {isAutoPlaying && !isHovered && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-900/10 overflow-hidden">
            <motion.div
              key={`lb-progress-${activeIdx}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
              className="h-full bg-emerald-800/80 origin-left"
            />
          </div>
        )}
        <p className="text-[11.5px] sm:text-xs text-emerald-950/80 text-center font-medium leading-relaxed min-h-[1.5rem]">
          {current.caption}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {LIFEBRIDGE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                    : "bg-white/85 text-emerald-950/80 border-emerald-900/15 hover:border-emerald-700/40 hover:text-emerald-950"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1">0{idx + 1}</span>
                {slide.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const STOCK_SCOUT_SLIDES = [
  {
    id: "market",
    label: "市況・主要指数",
    caption: "日経平均・TOPIX・米国株・為替・コモディティの主要指数と資金フローを一目で俯瞰",
    image: "/thumbnails/stock-scout-hub/01-market.jpg",
  },
  {
    id: "screening",
    label: "スクリーニング",
    caption: "株価・騰落率・テーマ別の条件絞り込みとセクター別ヒートマップで注目銘柄を瞬時に抽出",
    image: "/thumbnails/stock-scout-hub/02-screening.jpg",
  },
  {
    id: "chart",
    label: "銘柄・チャート",
    caption: "ローソク足・移動平均線・出来高チャートと銘柄カルテをPC・スマホ双方で快適に分析",
    image: "/thumbnails/stock-scout-hub/03-chart.jpg",
  },
];

const StockScoutShowcase = ({
  onZoomImage,
}: {
  onZoomImage: (images: string[], index: number) => void;
}) => {
  const [[activeIdx, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = STOCK_SCOUT_SLIDES.length;
  const current = STOCK_SCOUT_SLIDES[activeIdx];

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, activeIdx, total]);

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => [(prev + newDirection + total) % total, newDirection]);
  };

  const goTo = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    const dir = targetIdx > activeIdx ? 1 : -1;
    setSlide([targetIdx, dir]);
  };

  const openFullZoom = () => {
    onZoomImage(
      STOCK_SCOUT_SLIDES.map((s) => s.image),
      activeIdx
    );
  };

  return (
    <div
      className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#eef2f8] via-[#e8eef6] to-[#dfe7f2] p-3.5 sm:p-5 select-none relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Bar: Index + Auto toggle + Full Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 pr-12 md:pr-0 border-b border-slate-900/10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[#13233a]/10 text-[#13233a] font-mono text-[11px] font-bold">
            0{activeIdx + 1} / 0{total}
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#13233a]">{current.label}</span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "自動スライドを一時停止" : "自動スライドを再開"}
            title={isAutoPlaying ? "自動スライド中（クリックで一時停止）" : "一時停止中（クリックで再開）"}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors cursor-pointer ${
              isAutoPlaying
                ? "bg-[#13233a]/10 text-[#13233a] border-[#13233a]/25 hover:bg-[#13233a]/20"
                : "bg-white/70 text-slate-600 border-slate-300 hover:bg-white"
            }`}
          >
            {isAutoPlaying ? <Pause size={10} /> : <Play size={10} />}
            <span>{isAutoPlaying ? "AUTO" : "PAUSE"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={openFullZoom}
          title="原寸サイズで拡大表示"
          aria-label="原寸サイズで拡大表示"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white border border-slate-900/15 text-[11px] font-semibold text-[#13233a] shadow-xs transition-colors cursor-pointer"
        >
          <Maximize2 size={12} />
          <span>拡大</span>
        </button>
      </div>

      {/* Main Auto-Slide Stage */}
      <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] md:min-h-[390px] flex items-center justify-center py-3 overflow-hidden">
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="前の画面"
          className="absolute left-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-slate-900/15 shadow-md flex items-center justify-center text-[#13233a] transition-all cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="次の画面"
          className="absolute right-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-slate-900/15 shadow-md flex items-center justify-center text-[#13233a] transition-all cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={openFullZoom}
            title="クリックして原寸サイズで拡大表示"
            className="w-full px-6 sm:px-7 cursor-zoom-in"
          >
            <div className="w-full rounded-xl overflow-hidden shadow-[0_18px_42px_-12px_rgba(19,35,58,0.2)] border border-slate-900/10 bg-[#e6ecf5]">
              <img
                src={getAssetPath(current.image)}
                alt={`株Navi - ${current.label}`}
                className="w-full h-auto block object-contain"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Area: Progress + Caption + 3-Step Tabs */}
      <div className="pt-3 border-t border-slate-900/10 space-y-2.5 relative">
        {isAutoPlaying && !isHovered && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-900/10 overflow-hidden">
            <motion.div
              key={`ss-progress-${activeIdx}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
              className="h-full bg-[#13233a]/85 origin-left"
            />
          </div>
        )}
        <p className="text-[11.5px] sm:text-xs text-[#13233a]/80 text-center font-medium leading-relaxed min-h-[1.5rem]">
          {current.caption}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {STOCK_SCOUT_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#13233a] text-white border-[#13233a] shadow-sm"
                    : "bg-white/85 text-[#13233a]/80 border-slate-900/15 hover:border-[#13233a]/40 hover:text-[#13233a]"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1">0{idx + 1}</span>
                {slide.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const EARTH_SCOPE_SLIDES = [
  {
    id: "globe",
    label: "3D地球儀トップ",
    caption: "回転・ズーム可能な3D地球儀から全世界198ヵ国の地理・歴史・文化・受験ポイントを直感的に探索",
    image: "/thumbnails/earth-scope/01-globe.jpg",
  },
  {
    id: "puzzle",
    label: "世界地図パズル",
    caption: "国の形と位置を直感的に当てはめながら世界の地理感覚を楽しく身につけられるインタラクティブパズル",
    image: "/thumbnails/earth-scope/04-puzzle.jpg",
  },
  {
    id: "quiz",
    label: "世界地理クイズ",
    caption: "出題範囲や学年別の難易度を選んで挑戦できる4択クイズで、楽しみながら知識を定着",
    image: "/thumbnails/earth-scope/02-quiz.jpg",
  },
  {
    id: "compare",
    label: "国データ統計比較",
    caption: "最大10ヵ国の人口・面積・GDPなどの統計指標を棒グラフとソート表で一目で比較分析",
    image: "/thumbnails/earth-scope/03-compare.jpg",
  },
];

const EarthScopeShowcase = ({
  onZoomImage,
}: {
  onZoomImage: (images: string[], index: number) => void;
}) => {
  const [[activeIdx, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const total = EARTH_SCOPE_SLIDES.length;
  const current = EARTH_SCOPE_SLIDES[activeIdx];

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, activeIdx, total]);

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => [(prev + newDirection + total) % total, newDirection]);
  };

  const goTo = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    const dir = targetIdx > activeIdx ? 1 : -1;
    setSlide([targetIdx, dir]);
  };

  const openFullZoom = () => {
    onZoomImage(
      EARTH_SCOPE_SLIDES.map((s) => s.image),
      activeIdx
    );
  };

  return (
    <div
      className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#eaf4fc] via-[#e2effa] to-[#d6e7f6] p-3.5 sm:p-5 select-none relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Bar: Index + Auto toggle + Full Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 pr-12 md:pr-0 border-b border-sky-900/10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-sky-700/10 text-sky-900 font-mono text-[11px] font-bold">
            0{activeIdx + 1} / 0{total}
          </span>
          <span className="text-xs sm:text-sm font-bold text-sky-950">{current.label}</span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? "自動スライドを一時停止" : "自動スライドを再開"}
            title={isAutoPlaying ? "自動スライド中（クリックで一時停止）" : "一時停止中（クリックで再開）"}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors cursor-pointer ${
              isAutoPlaying
                ? "bg-sky-700/10 text-sky-900 border-sky-700/25 hover:bg-sky-700/20"
                : "bg-white/70 text-slate-600 border-slate-300 hover:bg-white"
            }`}
          >
            {isAutoPlaying ? <Pause size={10} /> : <Play size={10} />}
            <span>{isAutoPlaying ? "AUTO" : "PAUSE"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={openFullZoom}
          title="原寸サイズで拡大表示"
          aria-label="原寸サイズで拡大表示"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white border border-sky-900/15 text-[11px] font-semibold text-sky-950 shadow-xs transition-colors cursor-pointer"
        >
          <Maximize2 size={12} />
          <span>拡大</span>
        </button>
      </div>

      {/* Main Auto-Slide Stage */}
      <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] md:min-h-[390px] flex items-center justify-center py-3 overflow-hidden">
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="前の画面"
          className="absolute left-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-sky-900/15 shadow-md flex items-center justify-center text-sky-950 transition-all cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="次の画面"
          className="absolute right-1 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-sky-900/15 shadow-md flex items-center justify-center text-sky-950 transition-all cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={openFullZoom}
            title="クリックして原寸サイズで拡大表示"
            className="w-full px-6 sm:px-7 cursor-zoom-in"
          >
            <div className="w-full rounded-xl overflow-hidden shadow-[0_18px_42px_-12px_rgba(2,132,199,0.2)] border border-sky-900/10 bg-[#dceaf6]">
              <img
                src={getAssetPath(current.image)}
                alt={`EarthScope - ${current.label}`}
                className="w-full h-auto block object-contain"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Area: Progress + Caption + 3-Step Tabs */}
      <div className="pt-3 border-t border-sky-900/10 space-y-2.5 relative">
        {isAutoPlaying && !isHovered && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-sky-900/10 overflow-hidden">
            <motion.div
              key={`es-progress-${activeIdx}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_SLIDE_MS / 1000, ease: "linear" }}
              className="h-full bg-sky-700/85 origin-left"
            />
          </div>
        )}
        <p className="text-[11.5px] sm:text-xs text-sky-950/80 text-center font-medium leading-relaxed min-h-[1.5rem]">
          {current.caption}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {EARTH_SCOPE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-sky-700 text-white border-sky-700 shadow-sm"
                    : "bg-white/85 text-sky-950/80 border-sky-900/15 hover:border-sky-700/40 hover:text-sky-950"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75 mr-1">0{idx + 1}</span>
                {slide.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [zoomLightbox, setZoomLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    if (isOpen && project?.id === 'melodymuse' && project.images.length > 0) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
      }, 3500);
      return () => clearInterval(interval);
    } else {
      setCurrentImageIndex(0);
    }
  }, [isOpen, project]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      setVideoError(false);
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [isOpen, project]);

  if (!project) return null;

  // Gradient colors per project
  const gradients: Record<string, string> = {
    "stock-scout-hub": "from-slate-200/60 via-blue-100/40 to-transparent",
    ainance: "from-indigo-500/10 via-emerald-500/5 to-transparent",
    journify: "from-emerald-500/10 via-cyan-500/5 to-transparent",
    lifebridge: "from-teal-500/10 via-emerald-500/5 to-transparent",
    "earth-scope": "from-sky-500/10 via-teal-500/5 to-transparent",
  };

  const accentColors: Record<string, string> = {
    "stock-scout-hub": "text-[#13233a]",
    ainance: "text-blue-600",
    journify: "text-cyan-600",
    lifebridge: "text-emerald-800",
    "earth-scope": "text-sky-700",
  };

  const borderColors: Record<string, string> = {
    "stock-scout-hub": "border-[#13233a]/25",
    ainance: "border-blue-600/30",
    journify: "border-cyan-500/30",
    lifebridge: "border-emerald-800/25",
    "earth-scope": "border-sky-700/25",
  };

  const btnGradients: Record<string, string> = {
    "stock-scout-hub": "from-[#13233a] to-[#1e3a5f]",
    ainance: "from-blue-600 to-blue-700",
    journify: "from-emerald-500 to-cyan-500",
    lifebridge: "from-emerald-800 to-emerald-900",
    "earth-scope": "from-sky-600 to-teal-600",
  };

  const gradient = gradients[project.id] || gradients.ainance;
  const accent = accentColors[project.id] || accentColors.ainance;
  const border = borderColors[project.id] || borderColors.ainance;
  const btnGrad = btnGradients[project.id] || btnGradients.ainance;
  const scrollDuration = project.id === 'stock-scout-hub'
    ? 28
    : project.id === 'lifebridge'
      ? 30
      : project.images.length * 5;

  return (
    <>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-8"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full max-w-6xl overflow-hidden rounded-2xl md:rounded-3xl border ${border} bg-card/95 backdrop-blur-2xl shadow-[0_32px_100px_rgba(15,23,42,0.18)] ring-1 ring-slate-200`}
          >
            {/* Gradient accent */}
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} pointer-events-none`} />

            {/* Close button */}
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-3 right-3 md:top-4 md:right-4 z-30 p-2 rounded-full bg-secondary/80 backdrop-blur-md hover:bg-surface-hover transition-colors shadow-sm"
            >
              <X size={20} />
            </motion.button>

            {/* Scrollable Container (data-lenis-prevent allows native wheel/touch scroll inside modal) */}
            <div
              data-lenis-prevent
              className="relative z-10 max-h-[92vh] md:max-h-[90vh] overflow-y-auto overscroll-contain w-full"
            >
              <div className={`grid gap-0 ${(project.id === 'ainance' || project.id === 'lifebridge' || project.id === 'stock-scout-hub' || project.id === 'earth-scope') ? 'md:grid-cols-12' : 'md:grid-cols-2'}`}>
              {/* Left: Video / Image */}
              <div className={`p-0 md:p-6 flex items-center justify-center ${(project.id === 'ainance' || project.id === 'lifebridge' || project.id === 'stock-scout-hub' || project.id === 'earth-scope') ? 'md:col-span-7' : ''}`}>
                <div className={`w-full rounded-t-2xl md:rounded-2xl overflow-hidden bg-secondary/50 border-b md:border border-border/50 shadow-sm md:shadow-lg relative flex-shrink-0 ${
                  (project.id === 'ainance' || project.id === 'lifebridge' || project.id === 'stock-scout-hub' || project.id === 'earth-scope') ? 'min-h-[460px] md:h-[630px]' : 'h-[250px] sm:h-[350px] md:h-[600px]'
                }`}>
                  {project.id === 'ainance' ? (
                    <AinanceShowcase onZoomImage={(images, index) => setZoomLightbox({ images, index })} />
                  ) : project.id === 'lifebridge' ? (
                    <LifeBridgeShowcase onZoomImage={(images, index) => setZoomLightbox({ images, index })} />
                  ) : project.id === 'stock-scout-hub' ? (
                    <StockScoutShowcase onZoomImage={(images, index) => setZoomLightbox({ images, index })} />
                  ) : project.id === 'earth-scope' ? (
                    <EarthScopeShowcase onZoomImage={(images, index) => setZoomLightbox({ images, index })} />
                  ) : project.images.length > 0 ? (
                    project.id === 'melodymuse' ? (
                      <div className="relative w-full h-full bg-black/20">
                        <AnimatePresence>
                          <motion.img
                            key={currentImageIndex}
                            src={getAssetPath(project.images[currentImageIndex])}
                            alt={`${project.title} screenshot ${currentImageIndex}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0 w-full h-full object-contain bg-secondary/20"
                          />
                        </AnimatePresence>
                      </div>
                    ) : (
                      <motion.div
                        className="flex flex-col w-full"
                        animate={{ y: ["0%", "-50%"] }}
                        transition={{
                          repeat: Infinity,
                          repeatType: "loop",
                          duration: scrollDuration,
                          ease: "linear",
                        }}
                      >
                        {/* シームレスなループのために画像を2周分展開 */}
                        {[...project.images, ...project.images].map((img, idx) => (
                          <img
                            key={idx}
                            src={getAssetPath(img)}
                            alt={`${project.title} screenshot ${idx}`}
                            className="w-full h-auto object-cover block shadow-sm border-b border-white/5 render-crisp"
                            style={{ 
                              imageRendering: '-webkit-optimize-contrast' as any,
                              clipPath: project.id === 'lifebridge' ? 'inset(0 2px 0 0)' : undefined 
                            }}
                          />
                        ))}
                      </motion.div>
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${btnGrad} flex items-center justify-center mx-auto mb-3`}>
                          <span className="text-3xl font-display font-bold text-white">
                            {project.title[0]}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm">No preview available</p>
                      </div>
                    </div>
                  )}
                  
                  {/*上下のグラデーションオーバーレイでスクロールの境界を柔らかくする*/}
                  {project.id !== 'ainance' && project.id !== 'lifebridge' && project.id !== 'stock-scout-hub' && project.id !== 'earth-scope' && (
                    <>
                      <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-secondary/80 to-transparent pointer-events-none z-10" />
                      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-secondary/80 to-transparent pointer-events-none z-10" />
                    </>
                  )}
                </div>
              </div>

              {/* Right: Details */}
              <div className={`px-5 pt-5 pb-12 md:p-8 flex flex-col justify-center ${(project.id === 'ainance' || project.id === 'lifebridge' || project.id === 'stock-scout-hub' || project.id === 'earth-scope') ? 'md:col-span-5' : ''}`}>
                {/* Category */}
                <motion.p
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`${accent} text-xs font-display font-medium tracking-[0.2em] uppercase mb-2`}
                >
                  {project.category}
                </motion.p>

                {/* Title */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <div className="flex items-start justify-between">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 flex items-baseline gap-2 md:gap-3 flex-wrap leading-tight">
                      <span>{project.title}</span>
                      {project.titleKatakana && (
                        <span className="text-base sm:text-lg md:text-xl font-body font-normal text-muted-foreground mt-1 md:mt-0">
                          {project.titleKatakana}
                        </span>
                      )}
                    </h2>
                  </div>
                </motion.div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-muted-foreground text-sm md:text-base leading-relaxed font-body mb-6"
                >
                  {project.description}
                </motion.p>

                {/* Highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 }}
                    className="mb-6"
                  >
                    <p className="text-xs font-display font-medium tracking-wider uppercase text-muted-foreground mb-3">
                      主な機能
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.highlights.map((highlight, i) => (
                        <motion.div
                          key={highlight}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + i * 0.05 }}
                          className="flex items-start gap-2"
                        >
                          <Sparkles size={14} className={`${accent} mt-0.5 flex-shrink-0`} />
                          <span className="text-sm text-foreground/80 font-body">{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-3 py-1.5 rounded-full border ${border} bg-secondary/50 text-secondary-foreground font-display`}
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                {/* CTA */}
                {project.link && project.link !== '#' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="flex md:justify-end"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 bg-gradient-to-r ${btnGrad} text-white px-6 py-3 md:py-3.5 rounded-full font-display font-medium text-sm md:text-base tracking-wide hover:opacity-90 transition-opacity shadow-lg w-full md:w-auto`}
                    >
                      <ExternalLink size={18} />
                      サイトを見る
                    </a>
                  </motion.div>
                )}
              </div>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    <ImageLightbox
      images={zoomLightbox?.images ?? []}
      currentIndex={zoomLightbox?.index ?? 0}
      isOpen={!!zoomLightbox}
      onClose={() => setZoomLightbox(null)}
      autoPlay={true}
    />
    </>
  );
};

export default ProjectDetailModal;
