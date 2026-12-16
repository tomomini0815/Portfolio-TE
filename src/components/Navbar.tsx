import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Loader2, Download } from "lucide-react";
import { useExcelDownload } from "@/hooks/useExcelDownload";
import { DrawUnderline } from "./animations/DrawUnderline";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { downloadExcel, isExporting } = useExcelDownload();

  const navItems = [
    { href: "#about", en: "About", ja: "私について" },
    { href: "#experience", en: "Works", ja: "実務実績・経歴" },
    { href: "#projects", en: "Projects", ja: "自主制作" },
    { href: "#visual-archive", en: "Craft", ja: "UIギャラリー" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6 py-4">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between relative">
        {/* Left: Editorial Script Logo */}
        <a
          href="#"
          className="pointer-events-auto inline-block font-yellowtail text-3xl sm:text-4xl text-[#ef4a23] leading-none -rotate-[6deg] origin-left hover:scale-105 transition-transform drop-shadow-xs"
        >
          Portfolio<span className="text-[#141110]">.</span>
        </a>

        {/* Center: Kolibrie-style Floating White Pill Nav */}
        <div className="hidden md:flex pointer-events-auto absolute left-1/2 -translate-x-1/2 items-center gap-7 h-11 px-6 rounded-full bg-white/95 backdrop-blur-md border border-[#141110]/10 shadow-[0_6px_24px_-8px_rgba(20,17,16,0.12)]">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-center text-[#141110]"
            >
              <DrawUnderline variantIndex={idx}>
                <span className="font-editorial uppercase text-[14px] tracking-tight leading-none">
                  {item.en}
                </span>
              </DrawUnderline>
            </a>
          ))}
        </div>

        {/* Right: Excel Skill Sheet Button (Kolibrie Contact-pill style with tomato dot) */}
        <div className="hidden md:flex pointer-events-auto items-center">
          <motion.button
            onClick={downloadExcel}
            disabled={isExporting}
            whileHover={{ scale: isExporting ? 1 : 1.04 }}
            whileTap={{ scale: isExporting ? 1 : 0.97 }}
            className="inline-flex items-center gap-2.5 h-11 px-5 rounded-full bg-white/95 hover:bg-white text-[#141110] border border-[#141110]/10 shadow-[0_6px_24px_-8px_rgba(20,17,16,0.14)] font-editorial text-xs uppercase tracking-wide transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            aria-label="Download Excel"
          >
            <span className="w-2 h-2 rounded-full bg-[#ef4a23] shrink-0" />
            {isExporting ? (
              <Loader2 size={14} className="animate-spin text-[#ef4a23]" />
            ) : (
              <Download size={14} className="text-[#141110]" />
            )}
            <span className="font-sans font-bold normal-case text-xs tracking-tight">
              {isExporting ? "生成中..." : "スキルシート (Excel)"}
            </span>
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMobileOpen(!mobileOpen);
          }}
          className="md:hidden pointer-events-auto p-2.5 rounded-full bg-white/95 border border-[#141110]/10 text-[#141110] shadow-sm transition-colors"
          type="button"
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden pointer-events-auto mt-3 rounded-2xl bg-white/95 backdrop-blur-lg border border-[#141110]/10 shadow-xl overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    const id = item.href.replace("#", "");
                    setTimeout(
                      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
                      100
                    );
                  }}
                  className="flex items-baseline justify-between py-3 px-3 rounded-xl hover:bg-[#faf3e4] transition-colors"
                >
                  <span className="font-editorial uppercase text-base text-[#141110]">
                    {item.en}
                  </span>
                  <span className="text-[11px] text-[#141110]/55 font-body">{item.ja}</span>
                </a>
              ))}

              <button
                onClick={() => {
                  setMobileOpen(false);
                  downloadExcel();
                }}
                disabled={isExporting}
                className="mt-2 flex items-center justify-center gap-2 bg-[#141110] text-[#faf3e4] px-4 py-3 rounded-xl font-bold text-sm disabled:opacity-60 w-full"
              >
                {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                {isExporting ? "生成中..." : "スキルシート（Excel）"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
