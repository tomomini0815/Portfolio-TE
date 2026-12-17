import { motion, AnimatePresence, useMotionValue, useSpring, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getAssetPath } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useIsMobile";
import { DrawUnderline } from "./animations/DrawUnderline";

const HERO_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261110_231342_88260d66-aa30-4612-9157-d7f1b5a66d8c.mp4";
const HERO_POSTER_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261110_224241_f6feccd5-1c45-4d22-b369-f927916f9973.png&w=2048&q=85";

const SHOWCASE_CARDS = [
  { src: "/thumbnails/lifebridge_mockup.jpg", label: "LifeBridge" },
  { src: "/thumbnails/ainance_mockup.png", label: "Ainance" },
  { src: "/thumbnails/lifebridge/01-lp.jpg", label: "LifeBridge LP" },
  { src: "/thumbnails/ainance/pc-01-dashboard.png", label: "Ainance UI" },
  { src: "/thumbnails/stock-scout-hub/01-market.jpg", label: "株Navi" },
  { src: "/experiences/earth-scope/01_globe_dashboard.png", label: "EarthScope" },
];

const SPECIALTIES = [
  "UI/UX DESIGN",
  "B2B SAAS",
  "MOBILE APP",
  "DESIGN SYSTEM",
  "PROTOTYPING",
  "HUMAN-CENTERED DESIGN",
];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useIsMobile();
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [mobileCardIdx, setMobileCardIdx] = useState(0);

  // Cursor-following card spring physics (desktop)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRot = useMotionValue(0);
  const cardX = useSpring(rawX, { stiffness: 90, damping: 20, mass: 0.8 });
  const cardY = useSpring(rawY, { stiffness: 90, damping: 20, mass: 0.8 });
  const cardRot = useSpring(rawRot, { stiffness: 120, damping: 18 });

  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const travelRef = useRef(0);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause background video when Hero is scrolled out of view or tab is hidden
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const syncPlayback = () => {
      if (isInView && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [isInView, reducedMotion]);

  // Gentle auto-cycle for the mobile/tablet studio preview card (only while Hero is visible)
  useEffect(() => {
    if (reducedMotion || !isInView) return;
    const timer = window.setInterval(() => {
      setMobileCardIdx((prev) => (prev + 1) % 2);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isInView]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 992) return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) {
      setCardVisible(false);
      return;
    }

    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    if (!lastPosRef.current) {
      rawX.jump(relX);
      rawY.jump(relY);
      lastPosRef.current = { x: relX, y: relY };
      setCardVisible(true);
      return;
    }

    const dx = (relX - lastPosRef.current.x) / 2;
    const dy = (relY - lastPosRef.current.y) / 2;
    lastPosRef.current = { x: relX, y: relY };

    rawX.set(relX);
    rawY.set(relY);
    rawRot.set(Math.max(-12, Math.min(12, dx * 0.45)));
    setCardVisible(true);

    travelRef.current += Math.abs(dx) + Math.abs(dy);
    if (travelRef.current > 260) {
      travelRef.current = 0;
      setCardIdx((prev) => (prev + 1) % SHOWCASE_CARDS.length);
    }

    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      rawRot.set(0);
    }, 90);
  };

  const handleMouseLeave = () => {
    setCardVisible(false);
    lastPosRef.current = null;
    rawRot.set(0);
  };

  const activeDesktopCard = SHOWCASE_CARDS[cardIdx];
  const activeMobileCard = SHOWCASE_CARDS[mobileCardIdx];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#faf3e4]"
    >
      {/* Full-bleed Looping Video Background (swaying olive branch & terracotta wall) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {reducedMotion ? (
          <img
            src={HERO_POSTER_URL}
            alt=""
            className="w-full h-full object-cover object-[8%_50%] md:object-center"
          />
        ) : (
          <video
            ref={videoRef}
            src={HERO_VIDEO_URL}
            poster={HERO_POSTER_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="w-full h-full object-cover object-[8%_50%] md:object-center"
          />
        )}
        {/* Soft warm center readability glow (keeps olive leaves & terracotta wall vibrant) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(250,243,228,0.68) 0%, rgba(250,243,228,0.28) 55%, rgba(250,243,228,0.08) 100%)",
          }}
        />
      </div>

      {/* Desktop Trailing Cursor Portfolio Card (exact 16:10 uncropped preview behind headline) */}
      {!isMobile && (
        <motion.div
          style={{
            x: cardX,
            y: cardY,
            rotate: cardRot,
            translate: "-50% -50%",
          }}
          animate={{
            opacity: cardVisible ? 1 : 0,
            scale: cardVisible ? 1 : 0.9,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="hidden lg:block absolute left-1/2 top-1/2 z-[1] w-[264px] rounded-xl overflow-hidden shadow-[0_24px_50px_-12px_rgba(20,17,16,0.28)] border-[5px] border-[#faf3e4] bg-white pointer-events-none"
        >
          <div className="aspect-[16/10] w-full bg-white overflow-hidden">
            <img
              src={getAssetPath(activeDesktopCard.src)}
              alt={activeDesktopCard.label}
              className={`w-full h-full ${
                activeDesktopCard.src.includes("ainance_mockup")
                  ? "object-contain p-1.5"
                  : "object-cover object-center"
              }`}
            />
          </div>
        </motion.div>
      )}

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-14 sm:h-16 lg:h-20 shrink-0" />

      {/* Centered Editorial Content */}
      <div className="relative z-10 container flex-1 flex flex-col items-center justify-center text-center px-5 pt-1 pb-3 sm:py-5 lg:py-6">
        {/* Mobile / Tablet Clean 16:10 Studio Preview Card (no awkward square cropping) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="lg:hidden mb-4 sm:mb-6 relative"
        >
          <div className="w-[248px] sm:w-[290px] aspect-[16/10] -rotate-[2.5deg] rounded-xl overflow-hidden bg-white border-[4px] border-white shadow-[0_18px_38px_-10px_rgba(20,17,16,0.22)] ring-1 ring-[#141110]/8">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeMobileCard.src}
                src={getAssetPath(activeMobileCard.src)}
                alt={activeMobileCard.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className={`w-full h-full ${
                  activeMobileCard.src.includes("ainance_mockup")
                    ? "object-contain p-2 bg-white"
                    : "object-cover object-center"
                }`}
              />
            </AnimatePresence>
          </div>
          <span className="absolute -bottom-2.5 -right-2 bg-[#141110] text-[#faf3e4] text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full shadow-sm">
            {activeMobileCard.label}
          </span>
        </motion.div>

        {/* Refined Designer Identity Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-[#141110]/10 shadow-2xs mb-3.5 sm:mb-5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#ef4a23]" />
          <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase text-[#141110]/80">
            UI/UX Designer · T.E
          </span>
        </motion.div>

        {/* Poster-Grade Condensed + Italic Serif Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="uppercase tracking-[-0.025em] leading-[0.84] text-[#141110] mb-4 sm:mb-6"
        >
          <span
            className="block font-editorial text-[3.1rem] sm:text-7xl md:text-8xl lg:text-[8.2rem]"
            style={{ fontVariationSettings: '"wght" 800, "wdth" 68' }}
          >
            DESIGN THAT
          </span>
          <span className="block text-[3.1rem] sm:text-7xl md:text-8xl lg:text-[8.2rem]">
            <span
              className="font-editorial mr-3 sm:mr-5"
              style={{ fontVariationSettings: '"wght" 800, "wdth" 68' }}
            >
              GETS
            </span>
            <span className="font-editorial-serif italic font-light text-[#ef4a23] tracking-[-0.03em]">
              felt
            </span>
          </span>
        </motion.h1>

        {/* Balanced, Widow-Free Japanese Copy */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="text-[16px] sm:text-[18px] md:text-[20px] text-[#141110]/85 font-body max-w-lg leading-[1.8] mb-5 sm:mb-8 lg:mb-9"
        >
          使いやすさと分かりやすさを大切に、
          <br />
          人の行動に馴染む設計を心がけています。
        </motion.p>

        {/* Primary Kolibrie-style CTA with Hand-Drawn Underline + Sliding Arrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="flex items-center justify-center"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-[#141110] hover:text-[#ef4a23] transition-colors"
          >
            <DrawUnderline always variantIndex={0}>
              <span className="font-editorial-serif text-xl sm:text-2xl font-medium tracking-tight leading-none">
                Explore portfolio
              </span>
            </DrawUnderline>
            <span className="w-7 h-7 rounded-md bg-[#ef4a23] text-[#faf3e4] inline-flex items-center justify-center overflow-hidden relative shrink-0 shadow-md shadow-[#ef4a23]/25">
              <span className="inline-flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:translate-y-7">
                <svg
                  viewBox="0 0 14 13"
                  fill="currentColor"
                  className="w-3.5 h-3.5 -translate-y-7 absolute left-1/2 -translate-x-1/2"
                >
                  <path d="M12.94 5.7 9.95 8 6.9 10.37l.84 1.86V0h-2.55v12.23l.85-1.86L3 8 0 5.7V9.05l6.47 4.95 6.47-4.95z" />
                </svg>
                <svg viewBox="0 0 14 13" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M12.94 5.7 9.95 8 6.9 10.37l.84 1.86V0h-2.55v12.23l.85-1.86L3 8 0 5.7V9.05l6.47 4.95 6.47-4.95z" />
                </svg>
              </span>
            </span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Editorial Specialty Marquee Strip (grounds the first view) */}
      <div className="relative z-10 w-full border-t border-[#141110]/10 bg-[#faf3e4]/65 backdrop-blur-xs py-2.5 sm:py-3 overflow-hidden shrink-0">
        <div className="flex whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex items-center shrink-0 animate-cursor-marquee"
              style={{
                animationDuration: "24s",
                animationPlayState: isInView && !reducedMotion ? "running" : "paused",
              }}
              aria-hidden={copy === 1}
            >
              {SPECIALTIES.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="inline-flex items-center gap-5 mx-5 text-xs font-editorial tracking-[0.18em] text-[#141110]/65 uppercase"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ef4a23]/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
