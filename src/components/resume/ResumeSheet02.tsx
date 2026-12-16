import React from 'react';

interface ResumeSheetProps {
  onPrintSingle?: () => void;
}

export const ResumeSheet02: React.FC<ResumeSheetProps> = ({ onPrintSingle }) => {
  return (
    <div className="pdf-sheet a4-portrait bg-white text-slate-900 px-8 py-6 flex flex-col justify-between border border-slate-200 shadow-lg rounded-xl box-border overflow-hidden relative">
      {/* ── Top Mini Header ── */}
      <div className="border-b border-slate-300 pb-2.5 mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
          <span className="text-[13px] font-bold text-slate-950 tracking-tight">
            職務経歴書 (続)
          </span>
          <span className="text-[11px] font-mono text-slate-600 font-semibold">
            / CURRICULUM VITAE — T.E
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onPrintSingle && (
            <button
              onClick={onPrintSingle}
              data-pdf-hide
              className="text-[11px] px-2.5 py-0.5 rounded bg-[#00BFA5]/10 text-[#00BFA5] hover:bg-[#00BFA5]/20 font-medium transition-colors cursor-pointer"
            >
              このシートのみ印刷
            </button>
          )}
          <span className="text-[11px] font-mono font-bold text-slate-700">Page 2 of 3</span>
        </div>
      </div>

      {/* ── Main Content Area (Projects 2, 3, 4, 5) ── */}
      <div className="space-y-3 flex-1">
        {/* ── 案件2: 某建築業界向けSaaS企業 ── */}
        <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
          <div className="bg-[#F8FAFC] border-b border-slate-300 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-[#00BFA5] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                業務委託
              </span>
              <h3 className="text-[13px] font-bold text-slate-950">
                某建築業界向けSaaS企業
              </h3>
            </div>
            <span className="text-[11.5px] font-mono font-bold text-slate-900">
              2024年6月 〜 2025年7月 <span className="text-slate-600 font-semibold font-sans">（1年2ヵ月）</span>
            </span>
          </div>

          <div className="p-2.5 text-[11.5px] space-y-1.5 bg-white">
            <div className="bg-slate-50 border border-slate-200 rounded p-1.5 text-[10.5px] text-slate-800 flex flex-wrap items-center gap-x-4">
              <div><span className="font-bold text-slate-900">事業内容：</span>建設業界向け電子マニフェストサービス</div>
              <div><span className="font-bold text-slate-900">資本金：</span>1億円 / <span className="font-bold text-slate-900">従業員数：</span>225名</div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-2 text-slate-800 font-bold">事業内容</div>
              <div className="col-span-10 text-slate-900 leading-snug">
                電子マニフェストサービスや建設現場施工管理サービスを中心に建設業界向けのソリューション
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
              <div className="col-span-2 text-slate-800 font-bold">
                担当業務
                <div className="text-[9.5px] font-mono text-[#00897B] font-bold mt-0.5">【UI/UXチーム】</div>
              </div>
              <div className="col-span-10">
                <ul className="space-y-0.5 text-slate-900 leading-snug">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>Figmaを使用した各ダッシュボードの改修、新規機能デザイン作成、プロトタイプの作成</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>デザインシステム、各種コンポーネントの構築と管理</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>ユーザビリティ向上のためのUI/UX改善</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>競合調査、分析、ヒューリスティック評価</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>ペルソナ、カスタマジャーニーマップ作成</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>各種AIツールを使用し、画像生成</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ── 案件3: 某システム開発会社 ── */}
        <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
          <div className="bg-[#F8FAFC] border-b border-slate-300 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-[#00BFA5] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                業務委託
              </span>
              <h3 className="text-[13px] font-bold text-slate-950">
                某システム開発会社
              </h3>
            </div>
            <span className="text-[11.5px] font-mono font-bold text-slate-900">
              2021年2月 〜 2024年2月 <span className="text-slate-600 font-semibold font-sans">（3年）</span>
            </span>
          </div>

          <div className="p-2.5 text-[11.5px] space-y-1.5 bg-white">
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-2 text-slate-800 font-bold">事業内容</div>
              <div className="col-span-10 text-slate-900">Webアプリ、スマホアプリ開発</div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
              <div className="col-span-2 text-slate-800 font-bold">担当業務</div>
              <div className="col-span-10">
                <ul className="space-y-0.5 text-slate-900 leading-snug">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>toB、toC向けのダッシュボードUI/UXデザイン (一部HTML、CSS、JavaScriptでコーディング)</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#00BFA5] font-black text-sm leading-none">•</span>
                    <span>スマホアプリのUI/UXデザイン（主にFigmaを使用し、デザインとプロトタイピング制作）</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ── 案件4: 株式会社アウトソーシングテクノロジー ── */}
        <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
          <div className="bg-[#F8FAFC] border-b border-slate-300 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-[#0284C7] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                正社員
              </span>
              <h3 className="text-[13px] font-bold text-slate-950">
                株式会社アウトソーシングテクノロジー
              </h3>
            </div>
            <span className="text-[11.5px] font-mono font-bold text-slate-900">
              2017年11月 〜 2020年12月 <span className="text-slate-600 font-semibold font-sans">（3年2ヵ月）</span>
            </span>
          </div>

          <div className="p-2.5 text-[11.5px] space-y-1.5 bg-white">
            <div className="bg-slate-50 border border-slate-200 rounded p-1.5 text-[10.5px] text-slate-800 flex flex-wrap items-center gap-x-4">
              <div><span className="font-bold text-slate-900">事業内容：</span>国内技術系アウトソーシング事業</div>
              <div><span className="font-bold text-slate-900">資本金：</span>4億8,365万4,000円 / <span className="font-bold text-slate-900">従業員数：</span>24,662名</div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-2 text-slate-800 font-bold">配属先 / 内容</div>
              <div className="col-span-10 text-slate-900">
                <span className="font-bold text-slate-950">某家電企業 (ライフソリューション事業部)</span> — BtoB、BtoC向け理美容機器貸し出し、ECサイト販売
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
              <div className="col-span-2 text-slate-800 font-bold">担当業務</div>
              <div className="col-span-10">
                <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-slate-900 leading-snug">
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>理美容機器Webサイト制作</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>サイト運営、CRM管理</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>コーディング (WordPressで修正程度)</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>チラシ、冊子作成</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>資料作成補助</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>市場調査、ヒートマップ分析、改善</span>
                  </div>
                  <div className="flex items-start gap-1.5 col-span-2">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>楽天、Amazonの商品ページ作成</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 案件5: 株式会社アイビス ── */}
        <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
          <div className="bg-[#F8FAFC] border-b border-slate-300 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-[#0284C7] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                正社員
              </span>
              <h3 className="text-[13px] font-bold text-slate-950">
                株式会社アイビス
              </h3>
            </div>
            <span className="text-[11.5px] font-mono font-bold text-slate-900">
              2017年3月 〜 2017年10月 <span className="text-slate-600 font-semibold font-sans">（8ヵ月）</span>
            </span>
          </div>

          <div className="p-2.5 text-[11.5px] space-y-1.5 bg-white">
            <div className="bg-slate-50 border border-slate-200 rounded p-1.5 text-[10.5px] text-slate-800 flex flex-wrap items-center gap-x-4">
              <div><span className="font-bold text-slate-900">事業内容：</span>人工知能の研究及び開発、販売、人材派遣</div>
              <div><span className="font-bold text-slate-900">資本金：</span>3億8千万円 / <span className="font-bold text-slate-900">従業員数：</span>319名 (アルバイト含む)</div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-2 text-slate-800 font-bold">配属先 / 内容</div>
              <div className="col-span-10 text-slate-900">
                <span className="font-bold text-slate-950">某大手システム開発会社 (開発部)</span> — スマートスピーカー結合テスト
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
              <div className="col-span-2 text-slate-800 font-bold">担当業務</div>
              <div className="col-span-10">
                <ul className="space-y-0.5 text-slate-900 leading-snug">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>SONY製品、リリース商品、新商品の結合テスト</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>スマートスピーカー（ウェアラブルデバイス）の結合テスト、携帯端末との連携テスト</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>スプリント、ベーシック、フルファンクション、ETテスト</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>専用アプリにて携帯バージョン書き換え / コマンドプロンプトでアプリダウンロード、ファイル操作</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0284C7] font-black text-sm leading-none">•</span>
                    <span>不具合をJIRAに起票、Confluence、Jenkinsを使用</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="border-t border-slate-300 pt-2.5 mt-2 flex items-center justify-between text-[11px] text-slate-600 font-mono">
        <span className="font-semibold">職務経歴書 — T.E</span>
        <span className="font-bold text-slate-700">Page 2 / 3</span>
      </div>
    </div>
  );
};
