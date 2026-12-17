import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Loader2, Download, Check, FileSpreadsheet } from "lucide-react";
import { useExcelDownload } from "@/hooks/useExcelDownload";
import { DrawUnderline } from "./animations/DrawUnderline";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const { downloadExcel, isExporting, isCompleted } = useExcelDownload();

  useEffect(() => {
    if (!downloadDialogOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDownloadDialogOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [downloadDialogOpen]);

  const handleConfirmDownload = () => {
    setDownloadDialogOpen(false);
    downloadExcel();
  };

  const navItems = [
    { href: "#about", en: "About", ja: "私について" },
    { href: "#experience", en: "Works", ja: "実務実績・経歴" },
    { href: "#projects", en: "Projects", ja: "自主制作" },
    { href: "#visual-archive", en: "Craft", ja: "UIギャラリー" },
  ];

  return (
    <>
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

        {/* Right: White Pill Skill Sheet Button (unified with nav pill + orange download icon + EN/JA 2-line) */}
        <div className="hidden md:flex pointer-events-auto items-center">
          <motion.button
            type="button"
            onClick={() => setDownloadDialogOpen(true)}
            disabled={isExporting}
            whileHover={{ scale: isExporting ? 1 : 1.03 }}
            whileTap={{ scale: isExporting ? 1 : 0.97 }}
            className={`group inline-flex items-center gap-2.5 h-11 px-5 rounded-full backdrop-blur-md border shadow-[0_6px_24px_-8px_rgba(20,17,16,0.14)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer ${
              isCompleted
                ? "bg-emerald-50 text-emerald-700 border-emerald-500/30"
                : "bg-white/95 hover:bg-white text-[#141110] border-[#141110]/10"
            }`}
            aria-label="スキルシート（Excel）をダウンロード"
          >
            <span
              className={`inline-flex items-center justify-center w-5 h-5 shrink-0 overflow-hidden relative ${
                isCompleted ? "text-emerald-600" : "text-[#ef4a23]"
              }`}
            >
              {isExporting ? (
                <Loader2 size={18} className="animate-spin" />
              ) : isCompleted ? (
                <Check size={18} strokeWidth={2.5} />
              ) : (
                <span className="inline-flex flex-col transition-transform duration-300 ease-out group-hover:translate-y-6">
                  <Download size={18} strokeWidth={2.2} className="-translate-y-6 absolute left-1/2 -translate-x-1/2" />
                  <Download size={18} strokeWidth={2.2} />
                </span>
              )}
            </span>
            <span className="flex flex-col items-start text-left">
              <span className="font-editorial font-bold text-[12px] tracking-[0.12em] uppercase leading-none">
                {isExporting ? "LOADING..." : isCompleted ? "DOWNLOADED" : "SKILL SHEET"}
              </span>
              <span
                className={`font-body text-[9.5px] font-medium leading-none mt-1 tracking-wide ${
                  isCompleted ? "text-emerald-700/80" : "text-[#141110]/60"
                }`}
              >
                {isExporting ? "準備中..." : isCompleted ? "ダウンロード完了" : "スキルシート · Excel"}
              </span>
            </span>
          </motion.button>
        </div>

        {/* Mobile Right: White Pill Skill Sheet Button + Menu Toggle */}
        <div className="md:hidden pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDownloadDialogOpen(true)}
            disabled={isExporting}
            className={`inline-flex items-center gap-2 h-10 px-3.5 rounded-full backdrop-blur-md border shadow-sm transition-all disabled:opacity-70 cursor-pointer ${
              isCompleted
                ? "bg-emerald-50 text-emerald-700 border-emerald-500/30"
                : "bg-white/95 text-[#141110] border-[#141110]/10"
            }`}
            aria-label="スキルシート（Excel）をダウンロード"
          >
            {isExporting ? (
              <Loader2 size={17} className="animate-spin shrink-0 text-[#ef4a23]" />
            ) : isCompleted ? (
              <Check size={17} strokeWidth={2.5} className="shrink-0 text-emerald-600" />
            ) : (
              <Download size={17} strokeWidth={2.2} className="shrink-0 text-[#ef4a23]" />
            )}
            <span className="flex flex-col items-start text-left">
              <span className="font-editorial font-bold text-[10.5px] tracking-[0.1em] uppercase leading-none">
                {isExporting ? "LOADING" : isCompleted ? "DONE" : "SKILL SHEET"}
              </span>
              <span
                className={`font-body text-[8.5px] font-medium leading-none mt-0.5 ${
                  isCompleted ? "text-emerald-700/80" : "text-[#141110]/60"
                }`}
              >
                {isExporting ? "準備中..." : isCompleted ? "完了" : "スキルシート"}
              </span>
            </span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setMobileOpen(!mobileOpen);
            }}
            className="p-2.5 rounded-full bg-white/95 border border-[#141110]/10 text-[#141110] shadow-sm transition-colors"
            type="button"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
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
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setDownloadDialogOpen(true);
                }}
                disabled={isExporting}
                className="mt-2 flex items-center justify-center gap-2.5 bg-white hover:bg-[#faf3e4] text-[#141110] border border-[#141110]/15 px-5 py-3 rounded-full shadow-sm transition-colors disabled:opacity-60 w-full cursor-pointer"
              >
                {isExporting ? <Loader2 size={18} className="animate-spin shrink-0 text-[#ef4a23]" /> : <Download size={18} strokeWidth={2.2} className="shrink-0 text-[#ef4a23]" />}
                <span className="flex flex-col items-start text-left">
                  <span className="font-editorial font-bold text-xs tracking-[0.14em] uppercase leading-none">
                    {isExporting ? "LOADING..." : "SKILL SHEET"}
                  </span>
                  <span className="font-body text-[10px] font-medium text-[#141110]/60 leading-none mt-1">
                    {isExporting ? "準備中..." : "スキルシートをダウンロード (Excel)"}
                  </span>
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>

    {/* Skill Sheet Download Confirmation Dialog */}
    <AnimatePresence>
      {downloadDialogOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#141110]/45 backdrop-blur-xs"
          onClick={() => setDownloadDialogOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="skillsheet-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white border border-[#141110]/10 shadow-2xl p-6 relative overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setDownloadDialogOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#141110]/50 hover:text-[#141110] hover:bg-[#141110]/5 transition-colors cursor-pointer"
              aria-label="閉じる"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[#ef4a23]/10 text-[#ef4a23] flex items-center justify-center shrink-0">
                <FileSpreadsheet size={22} />
              </div>
              <div>
                <p className="font-editorial text-[10px] font-bold tracking-[0.18em] uppercase text-[#ef4a23] leading-none mb-1">
                  SKILL SHEET · XLSX
                </p>
                <h3
                  id="skillsheet-dialog-title"
                  className="font-display font-bold text-base text-[#141110] leading-snug"
                >
                  スキルシートをダウンロード
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#141110]/70 font-body leading-relaxed mb-6">
              スキル一覧・職務経歴・自主制作をまとめた Excel ファイル（<span className="font-mono text-xs text-[#141110]/90">.xlsx</span>）をダウンロードしますか？
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDownloadDialogOpen(false)}
                className="px-4 py-2.5 rounded-full text-xs font-body font-semibold text-[#141110]/70 hover:text-[#141110] hover:bg-[#141110]/5 transition-colors cursor-pointer"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={handleConfirmDownload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ef4a23] hover:opacity-95 text-[#faf3e4] text-xs font-body font-bold shadow-md shadow-[#ef4a23]/25 transition-opacity cursor-pointer"
              >
                <Download size={15} strokeWidth={2.2} />
                <span>ダウンロードする</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};

export default Navbar;
