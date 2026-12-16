import React from 'react';

interface CoverPdfSheetProps {
  onPrintSingle?: () => void;
  isSimple?: boolean;
}

export const CoverPdfSheet: React.FC<CoverPdfSheetProps> = ({ onPrintSingle, isSimple = false }) => {
  const works = [
    { num: '01', title: 'RESPONSIVE', jaCategory: 'レスポンシブ', jaTitle: '覆面調査ダッシュボード', desc: 'Covert Inspection' },
    { num: '02', title: 'B2B SaaS', jaCategory: 'B2B SaaS', jaTitle: '建設業界向けSaaS', desc: 'Construction DX' },
    { num: '03', title: 'DATA UI', jaCategory: 'データUI', jaTitle: 'アパレルデータ可視化', desc: 'Apparel Analytics' },
    { num: '04', title: 'ACCESSIBLE', jaCategory: 'アクセシビリティ', jaTitle: '翻訳管理・テナントUI', desc: 'Multi-Tenant System' },
    { num: '05', title: 'IoT UX', jaCategory: '車載IoT', jaTitle: '車載IoT安全運転アプリ', desc: 'Safe Driving App' },
    { num: '06', title: '3D WEBGL', jaCategory: '3D WebGL', jaTitle: 'EarthScope (自主制作)', desc: 'Interactive Learning' },
  ];

  if (isSimple) {
    return (
      <div className="pdf-sheet cover-sheet a4-landscape relative bg-white text-neutral-800 flex border border-neutral-200 rounded-xl box-border overflow-hidden p-0">
        {/* ── Left Main Area (67%) ── */}
        <div className="relative flex-1 h-full p-12 flex flex-col justify-between">
          {/* Top Header Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-neutral-900 tracking-wider">
                UI/UX デザイナー
              </span>
              <span className="text-neutral-300">|</span>
              <span className="text-sm text-neutral-600">
                実務実績集 · ポートフォリオ
              </span>
            </div>
            <span className="text-sm font-mono font-medium text-neutral-500">
              2021 — 2026
            </span>
          </div>

          {/* Center Title & Concept */}
          <div className="my-auto py-8">
            <h1 className="text-6xl font-black text-neutral-900 tracking-tight leading-none mb-6 font-sans">
              PORTFOLIO
            </h1>
            <p className="text-xl text-neutral-800 font-bold mb-3 leading-snug">
              複雑な業務課題を整理し、現場で迷わず使える直感的な体験へ。
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed mb-6 max-w-xl">
              ユーザーの行動心理と業務フローを深く理解し、手戻りのない要件整理・情報設計から、エンジニアと協調するデザインシステム構築まで一貫して推進します。
            </p>
            {/* Tagline */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-600 font-medium">
              <span>B2B SaaS</span>
              <span>·</span>
              <span>業務基幹システム</span>
              <span>·</span>
              <span>モバイル現場アプリ</span>
              <span>·</span>
              <span>デザインシステム</span>
              <span>·</span>
              <span>データ可視化</span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-end justify-between border-t border-neutral-200 pt-5">
            <div>
              <div className="flex items-baseline gap-3 mb-1.5">
                <span className="text-3xl font-black tracking-wide text-neutral-900 font-mono">
                  T.E
                </span>
                <span className="text-sm font-medium text-neutral-700">
                  UI/UX デザイナー（実務歴 約5年）
                </span>
              </div>
              <p className="text-xs text-neutral-500">
                課題分析 · 要件整理 · 情報設計 (IA) · プロトタイピング · デザインシステム構築
              </p>
            </div>

            {onPrintSingle && (
              <button
                onClick={onPrintSingle}
                data-pdf-hide
                className="text-xs px-3.5 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-all cursor-pointer font-medium"
              >
                表紙のみ保存
              </button>
            )}
          </div>
        </div>

        {/* ── Right Index Sidebar (33%) ── */}
        <div className="w-[33%] h-full flex flex-col justify-between bg-neutral-50 border-l border-neutral-200 p-9">
          <div>
            <div className="border-b border-neutral-200 pb-3 mb-5">
              <span className="text-xs font-mono font-bold text-neutral-400 tracking-wider block mb-1">
                INDEX
              </span>
              <h2 className="text-lg font-bold text-neutral-900">
                収録プロジェクト
              </h2>
            </div>

            <div className="space-y-4">
              {works.map((w) => (
                <div key={w.num} className="flex items-baseline gap-3.5">
                  <span className="text-sm font-mono font-bold text-neutral-400 shrink-0 w-5">
                    {w.num}
                  </span>
                  <div>
                    <div className="text-[14px] font-bold text-neutral-900 leading-snug">
                      {w.jaTitle}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      {w.jaCategory}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 text-right">
            <span className="text-xs text-neutral-400 font-mono">
              T.E UI/UX DESIGN PORTFOLIO
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-sheet cover-sheet a4-landscape relative bg-[#07131D] text-white flex border border-neutral-800 shadow-2xl rounded-xl box-border overflow-hidden p-0">
      {/* ── Left Main Area (74%) ── */}
      <div className="relative flex-1 h-full p-10 flex flex-col justify-between overflow-hidden">
        {/* Subtle Architectural Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, #1E3A52 1px, transparent 1px),
              linear-gradient(to bottom, #1E3A52 1px, transparent 1px)
            `,
            backgroundSize: '44px 44px',
          }}
        />

        {/* Ambient Subtle Radial Glow behind typography */}
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#00BFA5]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-1/3 w-[540px] h-[540px] bg-[#0284C7]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-12 w-[320px] h-[320px] bg-[#C6EF58]/6 rounded-full blur-3xl pointer-events-none" />

        {/* Minimalist Framing Line with Modern Corner Plus Marks */}
        <div className="absolute inset-6 border border-white/40 pointer-events-none z-10">
          <span className="absolute -top-2 -left-2 text-[11px] font-mono text-white/80 select-none">+</span>
          <span className="absolute -top-2 -right-2 text-[11px] font-mono text-white/80 select-none">+</span>
          <span className="absolute -bottom-2 -left-2 text-[11px] font-mono text-white/80 select-none">+</span>
          <span className="absolute -bottom-2 -right-2 text-[11px] font-mono text-white/80 select-none">+</span>
        </div>

        {/* Top Header Row: Role & Document Type */}
        <div className="relative z-20 pt-1 pl-2 flex items-center justify-between pr-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6EF58]" />
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#C6EF58] uppercase font-bold">
                UI / UX DESIGNER
              </span>
            </div>
            <span className="text-[10.5px] font-mono tracking-widest text-neutral-400 uppercase font-medium">
              SELECTED WORKS COLLECTION
            </span>
          </div>

          <div className="text-[10px] font-mono text-neutral-400 tracking-widest uppercase flex items-center gap-2">
            <span>DOC /</span>
            <span className="text-white/80 font-bold">PORTFOLIO DECK</span>
          </div>
        </div>

        {/* Center: Extra Large Stylish Layered PORTFOLIO Typography */}
        <div className="relative z-20 my-auto pl-2 pr-3">
          <div className="relative inline-block">
            {/* Elegant Handwritten Script Overlay "Creative" with Outline Separation */}
            <span
              className="absolute -top-[76px] -left-3 z-30 font-script text-[92px] text-[#C6EF58] tracking-normal -rotate-[8deg] select-none"
              style={{
                WebkitTextStroke: '4px #07131D',
                paintOrder: 'stroke fill',
                filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))',
              }}
            >
              Creative
            </span>

            {/* Main Big Bold PORTFOLIO Typography */}
            <h1 className="font-bebas text-[172px] leading-[0.84] tracking-[0.04em] text-white uppercase select-none drop-shadow-xl relative z-20">
              PORTFOLIO
            </h1>
          </div>

          {/* Tagline & Design Pillars */}
          <div className="mt-8 flex items-center gap-4">
            <p className="text-base text-neutral-200 font-semibold tracking-wide">
              Complex products, made clear.
            </p>
            <div className="h-4 w-[1px] bg-white/20" />
            <div className="flex items-center gap-2 text-[10.5px] font-mono text-neutral-300 tracking-wider">
              <span className="bg-white/5 px-2.5 py-0.5 rounded border border-white/10">B2B SaaS</span>
              <span>·</span>
              <span className="bg-white/5 px-2.5 py-0.5 rounded border border-white/10">Mobile App</span>
              <span>·</span>
              <span className="bg-white/5 px-2.5 py-0.5 rounded border border-white/10">Design System</span>
              <span>·</span>
              <span className="bg-white/5 px-2.5 py-0.5 rounded border border-white/10">3D WebGL</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Designer Name, Period Badge & Single Print */}
        <div className="relative z-20 pb-1 pl-2 pr-3 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-3xl font-black tracking-wider text-white font-mono">
                T.E
              </span>
              <span className="h-4 w-[1px] bg-white/25" />
              <span className="text-xs font-mono font-medium text-neutral-300 tracking-widest">
                UI/UX Designer
              </span>
              <span className="text-[11px] font-mono font-bold text-[#07131D] bg-[#C6EF58] px-2.5 py-0.5 rounded tracking-wider shadow-xs">
                2021 — 2026
              </span>
            </div>
            <div className="text-[10px] font-mono text-neutral-400 tracking-widest uppercase font-medium flex items-center gap-2">
              <span>PRODUCT DESIGN</span>
              <span className="text-neutral-600">·</span>
              <span>USER EXPERIENCE</span>
              <span className="text-neutral-600">·</span>
              <span>DESIGN SYSTEM</span>
              <span className="text-neutral-600">·</span>
              <span>PROTOTYPING</span>
            </div>
          </div>

          {onPrintSingle && (
            <button
              onClick={onPrintSingle}
              data-pdf-hide
              className="text-xs px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/20 font-medium flex items-center gap-1.5 shadow-sm"
            >
              <span>表紙のみPDF保存</span>
            </button>
          )}
        </div>
      </div>

      {/* ── Right Accent Sidebar (26%) ── */}
      <div className="w-[26%] h-full flex flex-col relative z-20 bg-gradient-to-b from-[#00BFA5] to-[#00A892] text-[#07131D]">
        {/* Top Lime Accent Block: Stylish Index Header */}
        <div className="h-[14%] w-full bg-[#C6EF58] px-5 flex items-center border-b border-[#07131D]/10">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-black tracking-[0.25em] text-[#07131D]/70 uppercase">
              INDEX / CATALOG
            </span>
            <span className="text-xl font-black tracking-tight text-[#07131D] font-sans">
              PROJECTS
            </span>
          </div>
        </div>

        {/* Works List (01 - 06 Unified Design) */}
        <div className="flex-1 px-5 py-2.5 flex flex-col justify-around">
          {works.map((w, idx) => (
            <div
              key={idx}
              className="border-b border-[#07131D]/15 pb-2 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black text-[#07131D] bg-[#07131D]/15 w-5 h-4 rounded flex items-center justify-center shrink-0">
                  {w.num}
                </span>
                <span className="text-[10px] font-mono font-extrabold tracking-wider text-[#07131D]/80 uppercase">
                  {w.title}
                </span>
              </div>
              <div className="pl-7 mt-0.5">
                <div className="text-[11.5px] font-bold text-[#07131D] leading-tight font-sans">
                  {w.jaTitle}
                </div>
                <div className="text-[9px] font-mono text-[#07131D]/70 font-medium">
                  {w.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Archive Meta */}
        <div className="p-4 pt-0 text-right border-t border-[#07131D]/15 pt-2.5">
          <span className="text-[9.5px] font-mono tracking-widest text-[#07131D]/90 font-bold uppercase block">
            SELECTED WORKS ARCHIVE
          </span>
          <span className="text-[9px] font-mono text-[#07131D]/70 block mt-0.5">
            ALL RIGHTS RESERVED · T.E
          </span>
        </div>
      </div>
    </div>
  );
};
