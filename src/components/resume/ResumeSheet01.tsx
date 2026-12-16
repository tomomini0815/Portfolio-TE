import React from 'react';

interface ResumeSheetProps {
  onPrintSingle?: () => void;
}

export const ResumeSheet01: React.FC<ResumeSheetProps> = ({ onPrintSingle }) => {
  return (
    <div className="pdf-sheet a4-portrait bg-white text-slate-900 px-8 py-6 flex flex-col justify-between border border-slate-200 shadow-lg rounded-xl box-border overflow-hidden relative">
      {/* ── Top Header ── */}
      <div className="border-b border-slate-300 pb-3.5 mb-3.5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
              <span className="text-[11px] font-mono tracking-widest text-[#00BFA5] font-bold uppercase">
                CURRICULUM VITAE / WORK HISTORY
              </span>
            </div>
            <h1 className="text-[26px] font-black text-slate-950 tracking-tight leading-tight">
              職務経歴書
            </h1>
          </div>

          <div className="text-right flex flex-col items-end">
            {onPrintSingle && (
              <button
                onClick={onPrintSingle}
                data-pdf-hide
                className="mb-1.5 text-[11px] px-2.5 py-0.5 rounded bg-[#00BFA5]/10 text-[#00BFA5] hover:bg-[#00BFA5]/20 font-medium transition-colors cursor-pointer"
              >
                このシートのみ印刷
              </button>
            )}
            <span className="text-[12px] font-mono text-slate-600 font-semibold">
              2026年10月現在
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-950 tracking-tight font-mono">T.E</span>
              <span className="text-[12.5px] text-slate-700 font-mono font-bold">/ UI/UX Designer</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content Area ── */}
      <div className="space-y-3.5 flex-1">
        {/* 1. 職務要約 (Executive Summary) */}
        <section>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
            <h2 className="text-[15px] font-bold text-slate-950 tracking-tight flex items-center gap-1.5">
              職務要約
            </h2>
            <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-bold">
              EXECUTIVE SUMMARY
            </span>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-300 rounded-xl p-3.5 text-[12.5px] text-slate-900 leading-[1.65] space-y-2 font-normal">
            <p>
              これまでUI/UXデザイン、アプリ開発、WEB制作、販売など、幅広い分野での経験を基に、柔軟で多角的な視点を持ち、課題解決に取り組む力を養ってきました。
            </p>
            <p>
              特に、UI/UXデザイナーとしては、SaaSサービスのダッシュボード制作を中心に、ユーザーの行動心理を可視化し、データを詳細に分析することで、複雑な情報を視覚的に整理することにより、直感的で使いやすいインターフェースを再構築しました。
            </p>
            <p>
              制作プロセスにおいては、常にユーザーのニーズを最優先にし、シンプルで効果的なデザインを追求しています。
            </p>
          </div>
        </section>

        {/* 2. スキルサマリー (Skill Summary) */}
        <section>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
            <h2 className="text-[15px] font-bold text-slate-950 tracking-tight flex items-center gap-1.5">
              スキルサマリー
            </h2>
            <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-bold">
              CORE COMPETENCIES & TECHNICAL SKILLS
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 text-[11.5px]">
            {/* 経験業務 & 専門分野 (5 cols) */}
            <div className="col-span-5 space-y-2">
              {/* 経験業務 */}
              <div className="bg-[#F8FAFC] border border-slate-300 rounded-lg p-2.5">
                <span className="text-[11px] font-bold tracking-wider block mb-1.5 text-[#00897B]">
                  【経験業務】
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['UI/UXデザイナー', 'WEBデザイナー', 'テスター', 'アプリ開発(業務アプリ中心)', '翻訳(中国語)', '販売'].map((item) => (
                    <span
                      key={item}
                      className="bg-white border border-slate-300 text-slate-900 px-2 py-0.5 rounded text-[11px] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* 専門分野 */}
              <div className="bg-[#F8FAFC] border border-slate-300 rounded-lg p-2.5">
                <span className="text-[11px] font-bold tracking-wider block mb-1.5 text-[#00897B]">
                  【専門分野】
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['ユーザビリティテスト', 'デザインシステム構築', 'レスポンシブデザイン', 'プロトタイピング作成'].map((item) => (
                    <span
                      key={item}
                      className="bg-white border border-slate-300 text-slate-900 px-2 py-0.5 rounded text-[11px] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 保有スキル等 (7 cols) */}
            <div className="col-span-7 bg-[#F8FAFC] border border-slate-300 rounded-lg p-2.5 space-y-2">
              <span className="text-[11px] font-bold tracking-wider block text-[#00897B]">
                【保有スキル等】
              </span>

              <div className="space-y-1.5 text-[11.5px]">
                <div className="flex items-start gap-1.5">
                  <span className="text-[11px] font-mono font-bold text-slate-700 w-18 shrink-0">OS：</span>
                  <span className="text-slate-950 font-medium">Windows、Mac、Linux</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-[11px] font-mono font-bold text-slate-700 w-18 shrink-0">言語・DB：</span>
                  <span className="text-slate-950 font-medium leading-relaxed">
                    HTML5、CSS3、JavaScript、Java、MySQL、AWS(研修のみ)
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-[11px] font-mono font-bold text-slate-700 w-18 shrink-0">ツール等：</span>
                  <div className="flex flex-wrap gap-1">
                    {[
                      'Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'WordPress',
                      'Canva', 'VSCode', 'GitHub', 'JIRA', 'Confluence',
                      'Jenkins', 'Redmine', 'Notion', 'Cursor', 'Claude',
                      'Antigravity', 'Codex', 'Backlog', 'Slack', 'Teams',
                      'Excel', 'Word', 'PowerPoint'
                    ].map((tool) => (
                      <span
                        key={tool}
                        className="bg-white border border-slate-300 text-slate-900 px-1.5 py-0.5 rounded text-[10px] font-mono font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 職務経歴 (Work Experience - Item 1) */}
        <section>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
              <h2 className="text-[15px] font-bold text-slate-950 tracking-tight flex items-center gap-1.5">
                職務経歴
              </h2>
              <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-bold">
                WORK EXPERIENCE
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-600 font-semibold">
              直近の経歴より記載（全7件）
            </span>
          </div>

          {/* Project 1 Card */}
          <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
            {/* Header row */}
            <div className="bg-[#F8FAFC] border-b border-slate-300 px-3 py-1.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="bg-[#00BFA5] text-white text-[9.5px] font-bold px-2 py-0.5 rounded uppercase font-mono shrink-0">
                  業務委託
                </span>
                <h3 className="text-[12px] font-bold text-slate-950 whitespace-nowrap">
                  覆面調査（ミステリーショッピング） ダッシュボード レスポンシブデザイン
                </h3>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[11px] font-mono font-bold text-slate-900 whitespace-nowrap">
                  2025年8月 〜 2026年3月 <span className="text-slate-600 font-semibold font-sans">（8カ月）</span>
                </span>
              </div>
            </div>

            {/* Content Table / Grid */}
            <div className="p-3 text-[12px] space-y-2 bg-white">
              {/* Company Info */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-[11px] text-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1">
                <div>
                  <span className="font-bold text-slate-900">事業内容：</span>
                  覆面・モニター調査を実施し、企業をサポートするサービス
                </div>
                <div className="flex items-center gap-3">
                  <span><span className="font-bold text-slate-900">資本金：</span>1億円</span>
                  <span><span className="font-bold text-slate-900">従業員数：</span>96名</span>
                </div>
              </div>

              {/* Service Description */}
              <div className="grid grid-cols-12 gap-2 pt-0.5">
                <div className="col-span-2 text-slate-800 font-bold text-[11.5px]">事業内容</div>
                <div className="col-span-10 text-slate-900 leading-relaxed font-normal">
                  覆面・モニター調査を実施し、ユーザーの生の声を収集するサービス。同サービスは、調査・アンケートの企画・実施・集計までをトータルでサポート
                </div>
              </div>

              {/* Responsibilities */}
              <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
                <div className="col-span-2 text-slate-800 font-bold text-[11.5px]">
                  担当業務
                  <div className="text-[10px] font-mono text-[#00897B] font-bold mt-0.5">【UI/UXデザイナー】</div>
                </div>
                <div className="col-span-10">
                  <ul className="space-y-1 text-slate-900 leading-snug">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>Figmaを使用した各セクションをリデザイン、新規機能作成、プロトタイプの作成</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>情報設計、要件定義、進捗管理</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>デザインシステム、各種コンポーネントの構築</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>toC向け、toB向けの画面設計</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>ユーザビリティを重視したモバイルファーストのUI/UX改善</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>KPIカードやグラフの視認性を向上させるレイアウト設計</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#00BFA5] font-black mt-0.5 text-base leading-none">•</span>
                      <span>アコーディオン形式による詳細データの整理とナビゲーション最適化</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── Footer ── */}
      <div className="border-t border-slate-300 pt-2.5 mt-2 flex items-center justify-between text-[11px] text-slate-600 font-mono">
        <span className="font-semibold">職務経歴書 — T.E</span>
        <span className="font-bold text-slate-700">Page 1 / 3</span>
      </div>
    </div>
  );
};
