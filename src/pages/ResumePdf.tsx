import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ResumeSheet01 } from '@/components/resume/ResumeSheet01';
import { ResumeSheet02 } from '@/components/resume/ResumeSheet02';
import { ResumeSheet03 } from '@/components/resume/ResumeSheet03';
import { ArrowLeft, CheckSquare, Square, Download, Printer, FileDown, Layers } from 'lucide-react';
import { getAssetPath } from '@/lib/utils';

export const ResumePdf: React.FC = () => {
  const [includeSheet1, setIncludeSheet1] = useState(true);
  const [includeSheet2, setIncludeSheet2] = useState(true);
  const [includeSheet3, setIncludeSheet3] = useState(true);

  const toggleSelectAll = (select: boolean) => {
    setIncludeSheet1(select);
    setIncludeSheet2(select);
    setIncludeSheet3(select);
  };

  const handlePrintAll = () => {
    window.print();
  };

  const handlePrintSingle = (target: string) => {
    const prev = {
      s1: includeSheet1,
      s2: includeSheet2,
      s3: includeSheet3,
    };

    setIncludeSheet1(target === 's1');
    setIncludeSheet2(target === 's2');
    setIncludeSheet3(target === 's3');

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        setIncludeSheet1(prev.s1);
        setIncludeSheet2(prev.s2);
        setIncludeSheet3(prev.s3);
      }, 500);
    }, 150);
  };

  const totalPages =
    (includeSheet1 ? 1 : 0) +
    (includeSheet2 ? 1 : 0) +
    (includeSheet3 ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#E5E9EE] text-slate-900 py-8 px-4 font-sans print:p-0 print:m-0 print:min-h-0 print:bg-white">
      {/* ── Print Page Size Override for Portrait ── */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait !important;
            margin: 0 !important;
          }
        }
      `}</style>

      {/* ── Non-printable Control Toolbar ── */}
      <div data-pdf-hide className="max-w-4xl mx-auto mb-8">
        <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-xl text-slate-800">
          <div className="border-b border-slate-200 pb-4 mb-4 space-y-3">
            {/* Top Row: Return & Switch Links (Left) + Download & Print Buttons (Right) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-lg border border-slate-200 shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> ポートフォリオに戻る
                </Link>

                <Link
                  to="/pdf"
                  className="flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:text-[#0275af] transition-colors bg-[#0284C7]/10 hover:bg-[#0284C7]/20 px-3.5 py-2 rounded-lg border border-[#0284C7]/30 shrink-0"
                >
                  <Layers className="w-3.5 h-3.5" /> ポートフォリオPDFを見る
                </Link>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Direct Download Button */}
                <a
                  href={getAssetPath('/Resume_TE_Preview.pdf')}
                  download="Resume_TE.pdf"
                  className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0275af] text-white shadow-md shadow-[#0284C7]/20 transition-all shrink-0 cursor-pointer"
                  title="生成済みPDFファイルを直接ダウンロード"
                >
                  <FileDown className="w-4 h-4" /> 職務経歴書PDFを直接保存
                </a>

                {/* Print / Save PDF Button */}
                <button
                  onClick={handlePrintAll}
                  disabled={totalPages === 0}
                  className="flex items-center gap-2 text-xs font-bold px-5 py-2.5 rounded-xl bg-[#00BFA5] hover:bg-[#00A892] text-white shadow-lg shadow-[#00BFA5]/25 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  <Printer className="w-4 h-4" /> 選択シートを印刷/PDF保存（全 {totalPages} ページ）
                </button>
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00BFA5]" />
                <h1 className="text-lg font-bold text-slate-900">
                  職務経歴書 PDF版（T.E）
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                UI/UXデザイナーとしての実務経歴（SaaSダッシュボード、建設DX、アプリ開発、EC運営等）を網羅したA4縦3ページの公式職務経歴書
              </p>
            </div>
          </div>

          {/* Selection Filter Bar */}
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-700">
                出力するシートを選択（チェックを外して個別出力も可能です）：
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleSelectAll(true)}
                  className="text-[11px] text-[#00BFA5] hover:underline cursor-pointer font-bold"
                >
                  すべて選択
                </button>
                <span className="text-slate-300">|</span>
                <button
                  onClick={() => toggleSelectAll(false)}
                  className="text-[11px] text-slate-500 hover:underline cursor-pointer"
                >
                  選択解除
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setIncludeSheet1(v => !v)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-medium ${
                  includeSheet1
                    ? 'bg-[#00BFA5]/10 border-[#00BFA5] text-[#00BFA5] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {includeSheet1 ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
                シート1：要約・スキル・案件1 (P.01)
              </button>

              <button
                onClick={() => setIncludeSheet2(v => !v)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-medium ${
                  includeSheet2
                    ? 'bg-[#00BFA5]/10 border-[#00BFA5] text-[#00BFA5] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {includeSheet2 ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
                シート2：案件2〜案件5 (P.02)
              </button>

              <button
                onClick={() => setIncludeSheet3(v => !v)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer font-medium ${
                  includeSheet3
                    ? 'bg-[#00BFA5]/10 border-[#00BFA5] text-[#00BFA5] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {includeSheet3 ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
                シート3：案件6〜案件7・ポートフォリオ連携 (P.03)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Document Container ── */}
      <div className="pdf-document-container is-portrait max-w-4xl mx-auto space-y-8 print:space-y-0 print:m-0 print:p-0">
        {includeSheet1 && (
          <div className="pdf-sheet-wrapper is-portrait">
            <ResumeSheet01 onPrintSingle={() => handlePrintSingle('s1')} />
          </div>
        )}

        {includeSheet2 && (
          <div className="pdf-sheet-wrapper is-portrait">
            <ResumeSheet02 onPrintSingle={() => handlePrintSingle('s2')} />
          </div>
        )}

        {includeSheet3 && (
          <div className="pdf-sheet-wrapper is-portrait">
            <ResumeSheet03 onPrintSingle={() => handlePrintSingle('s3')} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumePdf;
