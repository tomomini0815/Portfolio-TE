import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ResumeSheetProps {
  onPrintSingle?: () => void;
}

export const ResumeSheet03: React.FC<ResumeSheetProps> = ({ onPrintSingle }) => {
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
          <span className="text-[11px] font-mono font-bold text-slate-700">Page 3 of 3</span>
        </div>
      </div>

      {/* ── Main Content Area (Projects 6, 7 & Conclusion & Portfolio Integration) ── */}
      <div className="space-y-3.5 flex-1">
        {/* ── 案件6: 株式会社パソナ ── */}
        <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
          <div className="bg-[#F8FAFC] border-b border-slate-300 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-slate-100 text-slate-700 border border-slate-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                派遣社員
              </span>
              <h3 className="text-[13px] font-bold text-slate-950">
                株式会社パソナ
              </h3>
            </div>
            <span className="text-[11.5px] font-mono font-bold text-slate-900">
              2016年2月 〜 2017年1月 <span className="text-slate-600 font-semibold font-sans">（1年）</span>
            </span>
          </div>

          <div className="p-2.5 text-[11.5px] space-y-1.5 bg-white">
            <div className="bg-slate-50 border border-slate-200 rounded p-1.5 text-[10.5px] text-slate-800 flex flex-wrap items-center gap-x-4">
              <div><span className="font-bold text-slate-900">事業内容：</span>エキスパートサービス(人材派遣)BPOサービス(委託・請負)</div>
              <div><span className="font-bold text-slate-900">資本金：</span>50億円 / <span className="font-bold text-slate-900">従業員数：</span>24,918名 (連結・契約社員含む)</div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-2 text-slate-800 font-bold">配属先 / 内容</div>
              <div className="col-span-10 text-slate-900">
                <span className="font-bold text-slate-950">某大手通信企業 (インバウンド事業部)</span> — 中国大手ECサイトにて旅行商品販売
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
              <div className="col-span-2 text-slate-800 font-bold">担当業務</div>
              <div className="col-span-10">
                <ul className="space-y-0.5 text-slate-900 leading-snug">
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>マニュアル資料、アリババの管理画面等の翻訳</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>中国企業とのやり取りの翻訳（中国語→日本語）</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>サイト運営、CRM管理</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>商品ページ制作、メイン画像制作</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>市場調査、分析、改善</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ── 案件7: 株式会社iDA ── */}
        <div className="border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
          <div className="bg-[#F8FAFC] border-b border-slate-300 p-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-slate-100 text-slate-700 border border-slate-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">
                派遣社員
              </span>
              <h3 className="text-[13px] font-bold text-slate-950">
                株式会社iDA
              </h3>
            </div>
            <span className="text-[11.5px] font-mono font-bold text-slate-900">
              2012年7月 〜 2015年2月 <span className="text-slate-600 font-semibold font-sans">（2年8ヵ月）</span>
            </span>
          </div>

          <div className="p-2.5 text-[11.5px] space-y-1.5 bg-white">
            <div className="bg-slate-50 border border-slate-200 rounded p-1.5 text-[10.5px] text-slate-800 flex flex-wrap items-center gap-x-4">
              <div><span className="font-bold text-slate-900">事業内容：</span>人材派遣、人材紹介、ファッションビジネスコンサルタント、人材育成</div>
              <div><span className="font-bold text-slate-900">資本金：</span>1億5,190万円 / <span className="font-bold text-slate-900">従業員数：</span>6,620名 (派遣スタッフ6,000名)</div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-2 text-slate-800 font-bold">配属先 / 内容</div>
              <div className="col-span-10 text-slate-900">
                <span className="font-bold text-slate-950">某大手ハイブランド企業 (百貨店、路面店)</span> — アパレル、ジュエリー、時計、宝飾品販売
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-200">
              <div className="col-span-2 text-slate-800 font-bold">担当業務</div>
              <div className="col-span-10">
                <ul className="space-y-0.5 text-slate-900 leading-snug">
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>接客販売・中国人応対（日本人5割、中国人5割）</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>売上管理・在庫管理・顧客管理・商品管理・備品管理</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>修理受付・入出荷業務・電話、メール対応・クレーム対応</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-slate-600 font-black text-sm leading-none">•</span>
                    <span>レイアウト変更・バックヤード業務全般</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ── 「以上」の結び ── */}
        <div className="text-right pr-4 text-[13px] font-black text-slate-950 tracking-wider">
          以 上
        </div>

        {/* ── ポートフォリオ資料（PDF）について ── */}
        <div className="bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9] border border-slate-300 rounded-xl p-4 shadow-2xs space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
              <h4 className="text-[13.5px] font-bold text-slate-950 tracking-tight flex items-center gap-1.5">
                ポートフォリオ資料（PDF）について
              </h4>
            </div>
            <span className="text-[10.5px] font-mono font-bold text-[#00897B] tracking-wider uppercase">
              PORTFOLIO DOCUMENT (PDF)
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 text-[12px]">
            <div className="col-span-7 space-y-2 text-slate-900 leading-[1.6]">
              <p>
                本職務経歴書に記載の各案件（覆面調査ダッシュボード、建築SaaS、データ分析UI、マルチテナント基盤、IoT UX）および自主制作（EarthScope）の詳細画面・設計プロセス・デザインシステムは、<strong>別途添付のポートフォリオ資料（PDF）</strong>にて詳しく掲載しております。
              </p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                <span className="bg-white border border-slate-300 text-slate-900 px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFA5]" /> モバイルファースト設計
                </span>
                <span className="bg-white border border-slate-300 text-slate-900 px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFA5]" /> コンポーネント指向デザイン
                </span>
                <span className="bg-white border border-slate-300 text-slate-900 px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFA5]" /> 実機プロトタイプ検証
                </span>
              </div>
            </div>

            <div className="col-span-5 bg-white border border-slate-300 rounded-lg p-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block mb-1">
                  PORTFOLIO DOCUMENT
                </span>
                <p className="text-[11.5px] text-slate-900 font-medium leading-[1.55]">
                  添付のポートフォリオPDF資料にて、実際の画面UI、コンポーネント構成、要件定義からUI具現化までの全工程をご確認いただけます。
                </p>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px]">
                <span className="font-mono text-[#00897B] font-bold">
                  Portfolio (PDF)
                </span>
                <span className="text-slate-700 font-mono font-semibold">UI/UX Designer: T.E</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="border-t border-slate-300 pt-2.5 mt-2 flex items-center justify-between text-[11px] text-slate-600 font-mono">
        <span className="font-semibold">職務経歴書 — T.E</span>
        <span className="font-bold text-slate-700">Page 3 / 3</span>
      </div>
    </div>
  );
};
