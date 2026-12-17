import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { getAssetPath } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useIsMobile";

interface ArchiveItem {
  id: string;
  src: string;
  label: string;
  tag: string;
  side: "left" | "right";
  offsetClass: string;
  topPercent: string;
  widthClass: string;
  rotate: number;
  speed: number;
}

const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "a1",
    src: "/thumbnails/ainance/pc-01-dashboard.png",
    label: "Ainance Dashboard",
    tag: "FINTECH SAAS",
    side: "left",
    offsetClass: "left-[2.5vw]",
    topPercent: "6%",
    widthClass: "w-[220px] xl:w-[270px]",
    rotate: -4,
    speed: 1.0,
  },
  {
    id: "a2",
    src: "/thumbnails/lifebridge/01-lp.jpg",
    label: "LifeBridge LP",
    tag: "AI NAVIGATION",
    side: "right",
    offsetClass: "right-[3vw]",
    topPercent: "4%",
    widthClass: "w-[230px] xl:w-[280px]",
    rotate: 4,
    speed: 0.75,
  },
  {
    id: "a3",
    src: "/thumbnails/stock-scout-hub/01-market.jpg",
    label: "株Navi 市況ダッシュボード",
    tag: "MARKET UI",
    side: "left",
    offsetClass: "left-[18vw]",
    topPercent: "29%",
    widthClass: "w-[220px] xl:w-[265px]",
    rotate: 3,
    speed: 0.65,
  },
  {
    id: "a4",
    src: "/experiences/projects/project1_1.png",
    label: "覆面調査ダッシュボード",
    tag: "RESPONSIVE UI",
    side: "right",
    offsetClass: "right-[19vw]",
    topPercent: "27%",
    widthClass: "w-[215px] xl:w-[260px]",
    rotate: -5,
    speed: 1.2,
  },
  {
    id: "a5",
    src: "/thumbnails/lifebridge/04-roadmap.jpg",
    label: "Life Event Roadmap",
    tag: "LIFE SUPPORT",
    side: "left",
    offsetClass: "left-[3vw]",
    topPercent: "54%",
    widthClass: "w-[225px] xl:w-[275px]",
    rotate: 5,
    speed: 1.25,
  },
  {
    id: "a6",
    src: "/experiences/projects/project2_4.png",
    label: "建設DX 現場モバイル",
    tag: "FIELD MOBILE",
    side: "right",
    offsetClass: "right-[2.5vw]",
    topPercent: "52%",
    widthClass: "w-[210px] xl:w-[255px]",
    rotate: -3,
    speed: 0.85,
  },
  {
    id: "a7",
    src: "/experiences/earth-scope/01_globe_dashboard.png",
    label: "EarthScope 3D",
    tag: "3D WEBGL",
    side: "left",
    offsetClass: "left-[4vw] xl:left-[6vw]",
    topPercent: "82%",
    widthClass: "w-[220px] xl:w-[265px]",
    rotate: -4,
    speed: 0.9,
  },
  {
    id: "a8",
    src: "/thumbnails/earth-scope/04-puzzle.jpg",
    label: "EarthScope 世界地図パズル",
    tag: "WORLD PUZZLE",
    side: "right",
    offsetClass: "right-[4vw] xl:right-[6vw]",
    topPercent: "80%",
    widthClass: "w-[220px] xl:w-[265px]",
    rotate: 4,
    speed: 1.15,
  },
];

const ParallaxCard = ({
  item,
  scrollYProgress,
}: {
  item: ArchiveItem;
  scrollYProgress: MotionValue<number>;
}) => {
  const distance = 190 * item.speed;
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div
      style={{
        y,
        top: item.topPercent,
        rotate: item.rotate,
      }}
      whileHover={{
        scale: 1.06,
        rotate: item.rotate > 0 ? item.rotate + 3 : item.rotate - 3,
        y: -12,
        transition: { type: "spring", stiffness: 280, damping: 16 },
      }}
      className={`absolute ${item.offsetClass} ${item.widthClass} pointer-events-auto cursor-pointer`}
    >
      <div className="rounded-xl overflow-hidden bg-[#e9dcc6] p-1.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
        <div className="rounded-lg overflow-hidden bg-white">
          <img
            src={getAssetPath(item.src)}
            alt={item.label}
            loading="lazy"
            className="w-full h-auto block object-cover"
          />
        </div>
      </div>
      {/* Kolibrie-style cream tag */}
      <div className="absolute -bottom-3 left-3 bg-[#faf3e4] text-[#141110] px-2.5 py-0.5 rounded-xs shadow-md font-editorial uppercase text-[10px] tracking-wider">
        {item.tag}
      </div>
    </motion.div>
  );
};

const StringHeart = ({ isVisible }: { isVisible: boolean }) => {
  // Diagonal, stylish one-stroke calligraphic string: sweeps up from lower-left -> slanted heart -> long dynamic tail to upper-right
  const heartPath =
    "M 2 64 C 22 64, 40 58, 56 50 C 76 36, 86 15, 76 7 C 67 0, 56 10, 54 20 C 51 10, 39 5, 32 14 C 25 23, 35 41, 56 50 C 78 46, 106 34, 138 10";

  return (
    <motion.span
      initial={{ scale: 0.94, rotate: -18 }}
      animate={isVisible ? { scale: [0.94, 1.07, 1], rotate: -18 } : { scale: 0.94, rotate: -18 }}
      transition={{ delay: 1.55, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block w-20 h-11 sm:w-28 sm:h-14 align-middle -mt-2 ml-0.5 sm:ml-1 shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 144 72" fill="none" className="w-full h-full overflow-visible">
        <motion.path
          d={heartPath}
          stroke="#ef4a23"
          strokeOpacity="0.22"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(0 2.5)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isVisible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.45, delay: 0.35, ease: [0.32, 0, 0.18, 1] }}
        />
        <motion.path
          d={heartPath}
          stroke="#ef4a23"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isVisible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.45, delay: 0.35, ease: [0.32, 0, 0.18, 1] }}
        />
      </svg>
    </motion.span>
  );
};

const VisualArchiveSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const desktopThankYouRef = useRef<HTMLDivElement>(null);
  const mobileThankYouRef = useRef<HTMLDivElement>(null);
  const isDesktopThankYouInView = useInView(desktopThankYouRef, {
    once: true,
    amount: 0.65,
    margin: "-12% 0px -12% 0px",
  });
  const isMobileThankYouInView = useInView(mobileThankYouRef, {
    once: true,
    amount: 0.65,
    margin: "-10% 0px -10% 0px",
  });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Smooth Kolibrie page theme switch: cream -> night #141110 while in this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          document.documentElement.setAttribute("data-theme", "dark");
        } else {
          document.documentElement.removeAttribute("data-theme");
        }
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-theme");
    };
  }, []);

  return (
    <section
      id="visual-archive"
      ref={sectionRef}
      data-page-theme="dark"
      className="relative lg:h-[168vh] pt-20 pb-12 sm:pb-14 lg:py-0 overflow-x-clip"
    >
      {/* ── DESKTOP (lg+): Sticky Centered Editorial Heading + Floating Parallax UI Layer ── */}
      <div className="hidden lg:flex sticky top-0 h-[72vh] min-h-[480px] pt-12 items-center justify-center z-10 pointer-events-none">
        <div className="relative text-center max-w-xl px-6">
          {/* Kolibrie-style Oval Studio Stamp */}
          <motion.div
            whileHover={{ rotate: -18, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 260, damping: 14 }}
            className="pointer-events-auto inline-block absolute -left-8 -top-20 w-28 -rotate-[10deg] select-none cursor-pointer"
          >
            <svg viewBox="0 0 240 140" className="w-full h-auto drop-shadow-lg">
              <ellipse
                cx="120"
                cy="70"
                rx="106"
                ry="56"
                fill="#faf3e4"
                stroke="#ef4a23"
                strokeWidth="10"
              />
              <text
                x="120"
                y="84"
                textAnchor="middle"
                fill="#ef4a23"
                fontSize="48"
                className="font-yellowtail"
                transform="rotate(-7 120 70)"
              >
                T.E
              </text>
            </svg>
          </motion.div>

          <p className="font-editorial-serif text-xl xl:text-2xl text-[#faf3e4]/80 mb-3 tracking-tight">
            The craft behind every screen
          </p>

          <h2 className="leading-[0.86] tracking-tight uppercase mb-5">
            <span className="font-editorial-serif italic font-light text-6xl xl:text-7xl text-[#faf3e4] mr-3">
              CRAFT
            </span>
            <span className="font-editorial text-6xl xl:text-7xl text-[#ef4a23] mr-3">
              IN
            </span>
            <span className="font-editorial-serif italic font-light text-6xl xl:text-7xl text-[#faf3e4]">
              DETAIL
            </span>
          </h2>

          <p className="text-sm xl:text-base text-[#faf3e4]/70 font-body leading-relaxed max-w-md mx-auto">
            余白のリズム、迷わない情報階層、現場で機能する操作性。
            <br />
            これまで手がけた実務・自主制作のUIハイライトをまとめました。
          </p>

          {/* Handwritten Thank-You + Diagonal String Heart Animation */}
          <motion.div
            ref={desktopThankYouRef}
            initial={{ opacity: 0, y: 16 }}
            animate={isDesktopThankYouInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 inline-flex flex-col items-center justify-center -rotate-[4deg]"
          >
            <span className="font-yomogi font-bold text-[26px] xl:text-[32px] text-[#faf3e4] leading-snug tracking-wide">
              最後までご覧いただき
            </span>
            <span className="inline-flex items-center justify-center font-yomogi font-bold text-[26px] xl:text-[32px] text-[#faf3e4] leading-snug tracking-wide">
              ありがとうございました
              <StringHeart isVisible={isDesktopThankYouInView} />
            </span>
          </motion.div>
        </div>
      </div>

      {/* Desktop Floating Parallax Layer (z-20 above sticky title; unmounted on mobile to avoid offscreen scroll transforms) */}
      {!isMobile && (
        <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none overflow-hidden">
          {ARCHIVE_ITEMS.map((item) => (
            <ParallaxCard key={item.id} item={item} scrollYProgress={scrollYProgress} />
          ))}
        </div>
      )}

      {/* ── MOBILE / TABLET (< lg): Clean Dark Showcase Grid ── */}
      <div className="lg:hidden container px-4">
        <div className="text-center max-w-md mx-auto mb-10">
          <p className="font-editorial-serif text-lg text-[#faf3e4]/80 mb-2">
            The craft behind every screen
          </p>
          <h2 className="leading-[0.9] tracking-tight uppercase mb-4">
            <span className="font-editorial-serif italic font-light text-4xl text-[#faf3e4] mr-2">
              CRAFT
            </span>
            <span className="font-editorial text-4xl text-[#ef4a23] mr-2">IN</span>
            <span className="font-editorial-serif italic font-light text-4xl text-[#faf3e4]">
              DETAIL
            </span>
          </h2>
          <p className="text-sm text-[#faf3e4]/75 font-body leading-relaxed">
            余白のリズム、迷わない情報階層、現場で機能する操作性。これまでのUIハイライトです。
          </p>

          {/* Handwritten Thank-You + Diagonal String Heart Animation (Mobile) */}
          <motion.div
            ref={mobileThankYouRef}
            initial={{ opacity: 0, y: 14 }}
            animate={isMobileThankYouInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 inline-flex flex-col items-center justify-center -rotate-[4deg]"
          >
            <span className="font-yomogi font-bold text-[21px] sm:text-2xl text-[#faf3e4] leading-snug tracking-wide whitespace-nowrap">
              最後までご覧いただき
            </span>
            <span className="inline-flex items-center justify-center font-yomogi font-bold text-[21px] sm:text-2xl text-[#faf3e4] leading-snug tracking-wide whitespace-nowrap">
              ありがとうございました
              <StringHeart isVisible={isMobileThankYouInView} />
            </span>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {ARCHIVE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="relative rounded-xl overflow-hidden bg-[#e9dcc6] p-1 shadow-lg"
            >
              <div className="aspect-[16/10] rounded-lg overflow-hidden bg-white">
                <img
                  src={getAssetPath(item.src)}
                  alt={item.label}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-1.5 px-1.5 pb-1 flex items-center justify-between">
                <span className="font-editorial uppercase text-[9px] text-[#141110] tracking-wider">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisualArchiveSection;
