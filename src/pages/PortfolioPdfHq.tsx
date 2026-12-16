import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileDown, Printer } from 'lucide-react';
import { CoverPdfSheet } from '@/components/pdf/CoverPdfSheet';
import { ProfilePdfSheet } from '@/components/pdf/ProfilePdfSheet';
import { IndexPdfSheet } from '@/components/pdf/IndexPdfSheet';
import { CaseStudy01Part1 } from '@/components/pdf/CaseStudy01';
import { CaseStudy02Part1 } from '@/components/pdf/CaseStudy02';
import {
  CaseStudy03Part1,
  CaseStudy04Part1,
  CaseStudy05Part1,
} from '@/components/pdf/CaseStudySingle';
import { PersonalProjectPart1 } from '@/components/pdf/PersonalProjectEarthScope';
import { getAssetPath } from '@/lib/utils';

const P = '/experiences/projects/';
const E = '/experiences/earth-scope/';

// 共通シートラッパー
interface SheetProps {
  no: number;
  kicker: string;
  title: string;
  badge?: string;
  note?: string;
  children: React.ReactNode;
}

const BaseSheet: React.FC<SheetProps> = ({ no, kicker, title, badge, note, children }) => (
  <div className="pdf-sheet a4-landscape bg-white text-neutral-800 px-7 py-4 flex flex-col justify-between box-border overflow-hidden">
    {/* Header */}
    <div className="mb-2 shrink-0">
      <div className="flex items-center justify-between mb-0.5">
        <span className="text-[10px] font-mono tracking-widest text-neutral-500 font-bold uppercase">
          {kicker}
        </span>
        {badge && (
          <span className="text-[9.5px] font-mono font-bold text-neutral-600 bg-neutral-100 border border-neutral-200 px-2.5 py-0.5 rounded">
            {badge}
          </span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold text-neutral-900 tracking-tight">{title}</h2>
        {note && <span className="text-[11px] text-neutral-500 font-medium">{note}</span>}
      </div>
    </div>

    {/* Content Area */}
    <div className="flex-1 min-h-0 flex flex-col justify-center my-auto">
      {children}
    </div>

    {/* Footer */}
    <div className="mt-2 border-t border-neutral-200 pt-2 flex items-center justify-between text-[10px] font-mono text-neutral-400 shrink-0">
      <span>T.E · UI/UX PORTFOLIO</span>
      <span>SELECTED WORKS / {String(no).padStart(2, '0')}</span>
    </div>
  </div>
);

// ────────────────────────────────────────────────────────────────────────────
// 各シートコンポーネント（メリハリのある大画面・まとめレイアウト）
// ────────────────────────────────────────────────────────────────────────────

// P.04: 【CS01 まとめ】覆面調査ダッシュボード - 課題・原則・プロセス ＆ モバイル最適化3画面
const CS01_SummarySheet: React.FC<{ no: number }> = ({ no }) => {
  const challenges = [
    { no: '01', title: 'スマホ閲覧の破綻と操作性低下', desc: 'PC大画面前提の多軸集計表がスマホでは横スクロールや文字潰れを起こし現場閲覧が破綻。' },
    { no: '02', title: '情報階層の曖昧化と発見の遅れ', desc: '機能拡張の蓄積で重要情報の優先度が曖昧化し、現場調査員が合否や改善アラートを即座に特定不能に。' },
    { no: '03', title: 'UI基準の不統一による開発手戻り', desc: '画面ごとのUI基準（文字・配色・余白）が不統一で、機能追加のたびに操作性の不整合と手戻りが発生。' },
  ];
  const principles = [
    { tag: 'PC → MOBILE', title: '端末ではなく利用シーンから再設計', desc: 'PCは深掘り分析、モバイルは要点確認と即時判断へ最適化。' },
    { tag: '3 LAYERS', title: '要点・比較・詳細の段階開示構造', desc: '要約スコア → 店舗別比較 → アンケート生回答の3層で展開。' },
    { tag: '1 SYSTEM', title: '画面追加でも一貫性と品質を維持', desc: '共通デザイントークンと再利用部品で開発工数を大幅削減。' },
  ];
  const processes = [
    { step: '01', name: '現状分析と課題抽出', tag: 'RESEARCH' },
    { step: '02', name: '要件定義', tag: 'REQUIREMENTS' },
    { step: '03', name: '情報設計', tag: 'IA' },
    { step: '04', name: 'UI・プロトタイピング', tag: 'PROTOTYPE' },
    { step: '05', name: 'デザインシステム構築', tag: 'SYSTEM' },
  ];

  return (
    <div className="pdf-sheet a4-landscape bg-white text-neutral-800 px-7 py-4 flex flex-col justify-between box-border overflow-hidden">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] font-mono tracking-widest text-[#00BFA5] font-bold uppercase">
            CASE STUDY 01 / 2025.08—2026.03 (約8ヵ月)
          </span>
          <span className="text-xs font-semibold text-neutral-600 font-mono">
            体制: 役員2名、リーダー1名、営業1名、PG1名、デザイナー1名(私)
          </span>
        </div>
        <div className="w-10 h-0.5 bg-[#00BFA5] mb-1.5" />

        <div className="flex items-baseline justify-between gap-4 mb-1.5">
          <h2 className="text-xl font-bold text-neutral-900 tracking-tight">
            覆面調査ダッシュボードのレスポンシブ化 ＆ モバイル最適化
          </h2>
          <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase bg-neutral-100 px-2 py-0.5 rounded">
            OVERVIEW & MOBILE SUITE
          </span>
        </div>

        {/* Overview Box */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-1.5 flex items-center gap-2.5">
          <span className="bg-neutral-800 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shrink-0 font-mono">
            OVERVIEW
          </span>
          <p className="text-[11px] font-medium text-neutral-800 leading-snug">
            既存システムの課題分析からレスポンシブUIへの刷新、一元管理を可能にするデザインシステムの構築。
          </p>
        </div>
      </div>

      {/* Main Grid: Left (課題 & 原則) + Right (モバイル実機3画面) */}
      <div className="grid grid-cols-12 gap-4 my-auto items-stretch">
        {/* Left Column (5 cols): 課題 & 設計原則 */}
        <div className="col-span-5 flex flex-col justify-between space-y-2">
          {/* 直面していた課題 */}
          <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2.5">
            <span className="text-[10px] font-mono font-bold text-neutral-700 uppercase tracking-wider block mb-1.5">
              CHALLENGES / 直面していた課題
            </span>
            <div className="space-y-1.5">
              {challenges.map((item, idx) => (
                <div key={idx} className="bg-white border border-neutral-200 rounded p-1.5 flex items-start gap-1.5 shadow-2xs">
                  <span className="w-3.5 h-3.5 rounded bg-neutral-200 text-neutral-800 font-mono text-[8px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {item.no}
                  </span>
                  <div>
                    <h4 className="text-[10.5px] font-bold text-neutral-900 leading-tight">{item.title}</h4>
                    <p className="text-[9.5px] text-neutral-600 leading-tight mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 設計方針・3つの原則 */}
          <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2.5">
            <span className="text-[10px] font-mono font-bold text-neutral-700 uppercase tracking-wider block mb-1.5">
              PRINCIPLES / 設計方針・3原則
            </span>
            <div className="space-y-1">
              {principles.map((item, idx) => (
                <div key={idx} className="bg-white border-l-2 border-neutral-800 border-y border-r border-neutral-200 rounded-r px-2 py-1 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[8.5px] font-mono font-bold text-neutral-500">{item.tag}</span>
                    <span className="text-[10px] font-bold text-neutral-800">{item.title}</span>
                  </div>
                  <p className="text-[9px] text-neutral-600 leading-tight mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): モバイル最適化実機3画面 */}
        <div className="col-span-7 border border-neutral-200 rounded-lg p-2.5 flex flex-col justify-between bg-neutral-50">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-mono font-bold text-neutral-700 uppercase">
              MOBILE OPTIMIZATION / iPhone 実機 3画面展開
            </span>
            <span className="text-[9px] font-mono text-neutral-400">親指操作・段階開示</span>
          </div>

          <div className="flex items-center justify-around gap-2 my-auto">
            <div className="flex flex-col items-center">
              <img
                src={getAssetPath(`${P}project1_3_hq.png`)}
                alt="01 課題・強み分析"
                className="h-[210px] w-auto object-contain rounded-lg border border-neutral-200/90 shadow-sm"
              />
              <span className="text-[9px] font-mono font-bold text-neutral-700 mt-1">01 課題・強み分析</span>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={getAssetPath(`${P}project1_4_hq.png`)}
                alt="02 回答集計グラフ"
                className="h-[210px] w-auto object-contain rounded-lg border border-neutral-200/90 shadow-sm"
              />
              <span className="text-[9px] font-mono font-bold text-neutral-700 mt-1">02 回答集計グラフ</span>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={getAssetPath(`${P}project1_5_hq.png`)}
                alt="03 推移・傾向分析"
                className="h-[210px] w-auto object-contain rounded-lg border border-neutral-200/90 shadow-sm"
              />
              <span className="text-[9px] font-mono font-bold text-neutral-700 mt-1">03 推移・傾向分析</span>
            </div>
          </div>
          <p className="text-[9.5px] text-neutral-500 text-center leading-tight mt-1">
            移動中の現場調査員が片手親指で重要指標を即座に判断できるよう、情報階層をスリム化。
          </p>
        </div>
      </div>

      {/* Bottom Section: 制作プロセス 5ステップ */}
      <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2 flex items-center justify-between gap-2">
        <span className="text-[9.5px] font-mono font-bold text-neutral-600 uppercase shrink-0">
          PROCESS:
        </span>
        <div className="grid grid-cols-5 gap-2 flex-1">
          {processes.map((proc, idx) => (
            <div key={idx} className="bg-white border border-neutral-200 rounded px-2 py-1 flex items-center gap-1.5 shadow-2xs">
              <span className="text-[8.5px] font-mono font-bold text-neutral-400">{proc.step}</span>
              <span className="text-[9.5px] font-bold text-neutral-800 truncate">{proc.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-neutral-200 pt-2 flex items-center justify-between text-[10px] font-mono text-neutral-400">
        <span>T.E · UI/UX PORTFOLIO</span>
        <span>SELECTED WORKS / {String(no).padStart(2, '0')}</span>
      </div>
    </div>
  );
};

// P.05: 【CS01 主役・大画面】PC分析ダッシュボード 一覧（大迫力ビュー）
const CS01_HeroSheet: React.FC<{ no: number }> = ({ no }) => {
  const points = [
    'PCとスマホで情報の優先順位を段階開示し、移動中でも重要指標を迷わず即座に把握可能に改善',
    '現場調査員の行動シナリオに即した親指操作UIと大型タップエリアにより誤操作を防止',
    '共通UIライブラリとデザイントークンの整備により開発工数を約40%削減',
  ];
  return (
    <BaseSheet
      no={no}
      kicker="CASE STUDY 01 / 覆面調査ダッシュボード"
      title="PC 分析ダッシュボード（1440px グリッド・多軸クロス集計）"
      badge="DESKTOP HERO VIEW"
      note="広大グラフとスコア一覧を一画面で俯瞰できる大判ダッシュボード"
    >
      <div className="flex flex-col h-full justify-between gap-2.5">
        {/* 大画面画像（枠を排除し最大化） */}
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <img
            src={getAssetPath(`${P}project1_1.png`)}
            alt="PC 分析ダッシュボード"
            className="w-full h-full max-h-[385px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
          />
        </div>
        {/* 改善ポイント3点 */}
        <div className="grid grid-cols-3 gap-2.5 shrink-0">
          {points.map((pt, i) => (
            <div key={i} className="bg-neutral-50 border border-neutral-200 rounded-lg p-2 flex items-start gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-neutral-800 text-white font-mono text-[8.5px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                ✓
              </span>
              <p className="text-[10px] text-neutral-700 leading-snug font-medium">{pt}</p>
            </div>
          ))}
        </div>
      </div>
    </BaseSheet>
  );
};

// P.07: 【CS02 まとめ】デザインシステム Foundation ＆ UIコンポーネント集約
const CS02_DesignSystemSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 02 / 建設DX SAAS"
    title="業務の複雑さを再利用可能なルールへ（デザインシステム）"
    badge="DESIGN SYSTEM & COMPONENTS"
    note="カラー・タイポグラフィ・アイコン・状態遷移パーツの規約化"
  >
    <div className="flex flex-col h-full justify-between gap-2.5">
      {/* 上段: Foundation ガイドライン */}
      <div className="flex-[5] min-h-0 flex flex-col justify-center">
        <span className="text-[9.5px] font-mono font-bold text-neutral-500 mb-1 block">
          01. FOUNDATION / カラーパレット・フォント・アイコン・余白
        </span>
        <img
          src={getAssetPath(`${P}project2_1.png`)}
          alt="Foundation ガイドライン"
          className="w-full h-full max-h-[175px] object-contain rounded-lg border border-neutral-200/90"
        />
      </div>
      {/* 下段: コンポーネント（左右2分割） */}
      <div className="flex-[6] min-h-0 grid grid-cols-2 gap-3">
        <div className="flex flex-col justify-center min-h-0">
          <span className="text-[9.5px] font-mono font-bold text-neutral-500 mb-1 block">
            02. FORM & BUTTONS / 状態変化・入力フィールド
          </span>
          <img
            src={getAssetPath(`${P}project2_2_top.png`)}
            alt="標準ボタン状態変化"
            className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90"
          />
        </div>
        <div className="flex flex-col justify-center min-h-0">
          <span className="text-[9.5px] font-mono font-bold text-neutral-500 mb-1 block">
            03. CARDS & BADGES / 進行管理カード・ダイアログ
          </span>
          <img
            src={getAssetPath(`${P}project2_2_bottom.png`)}
            alt="進行管理カード"
            className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90"
          />
        </div>
      </div>
    </div>
  </BaseSheet>
);

// P.08: 【CS02 主役・大画面一覧】PC管理ダッシュボード 申請一覧 ＆ タスク登録施工計画
const CS02_DashboardHeroSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 02 / 建設DX SAAS"
    title="PC管理ダッシュボード：申請一覧 ＆ 施工タスク登録"
    badge="DESKTOP 1440PX FULL VIEW"
    note="オフィス管理者の重要業務である申請一覧・タスク登録を一元管理"
  >
    <div className="grid grid-cols-2 gap-3.5 h-full items-center">
      <div className="flex flex-col h-full justify-center min-h-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-neutral-700">01 申請一覧・詳細・回覧フロー</span>
          <span className="text-[9px] font-mono text-neutral-400">リスト＆ステータス</span>
        </div>
        <img
          src={getAssetPath(`${P}project2_3_part1.png`)}
          alt="PC管理ダッシュボード 申請一覧"
          className="w-full h-full max-h-[395px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
      <div className="flex flex-col h-full justify-center min-h-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-neutral-700">02 タスクセット登録・施工計画</span>
          <span className="text-[9px] font-mono text-neutral-400">ガント＆マスタ設定</span>
        </div>
        <img
          src={getAssetPath(`${P}project2_3_part2.png`)}
          alt="PC管理ダッシュボード タスク登録"
          className="w-full h-full max-h-[395px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
    </div>
  </BaseSheet>
);

// P.09: 【CS02 主役・大画面一覧】PCポータル 現場一覧 ＆ 屋外対応現場スマホUI
const CS02_PortalMobileSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 02 / 建設DX SAAS"
    title="現場ポータル一覧 ＆ 現場スマートフォンUI（直射日光・防塵対応）"
    badge="PORTAL & MOBILE 3 SCREENS"
    note="オフィス管理と過酷な屋外現場の動線を完全分離し、双方の業務効率を最大化"
  >
    <div className="grid grid-cols-12 gap-4 h-full items-center">
      {/* 左（5 cols）: PCポータル 現場一覧（大きくワイドに配置） */}
      <div className="col-span-5 flex flex-col h-full justify-center min-h-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-neutral-700">PORTAL LIST 現場一覧・複数サービス統合</span>
          <span className="text-[9px] font-mono text-neutral-400">Web Portal</span>
        </div>
        <img
          src={getAssetPath(`${P}project2_site_list_hq.png`)}
          alt="PCポータル 現場一覧"
          className="w-full h-full max-h-[385px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
        <p className="text-[9.5px] text-neutral-500 mt-1.5 leading-snug">
          各現場の契約サービス（調整会議・入退場管理・労務安全）を一括可視化し即時アクセス。
        </p>
      </div>

      {/* 右（7 cols）: 現場スマートフォンUI 3画面 */}
      <div className="col-span-7 flex flex-col h-full justify-center min-h-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-neutral-700">OUTDOOR TOUCH UI 現場作業員向けポータル・現地KY・音声入力</span>
          <span className="text-[9px] font-mono text-neutral-500">56px+ Touch / WCAG AA</span>
        </div>
        <img
          src={getAssetPath(`${P}project2_4_hq.png`)}
          alt="現場スマートフォンUI"
          className="w-full h-full max-h-[385px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
        <div className="grid grid-cols-3 text-center text-[9px] font-mono text-neutral-500 mt-1.5">
          <span>01 現場ポータル機能一覧</span>
          <span>02 現地KYステータス</span>
          <span>03 音声入力・安全開始</span>
        </div>
      </div>
    </div>
  </BaseSheet>
);

// P.11: 【CS03 主役・大画面一覧】生産管理・商品一覧 ＆ 在庫アラート受注ダッシュボード
const CS03_HeroSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 03 / アパレルデータ可視化"
    title="生産管理・商品一覧 ＆ 在庫アラート・受注管理"
    badge="1440PX HIGH-DENSITY TABLE"
    note="膨大なSKU・商品属性・在庫アラートを即座に把握し、展示会発注まで完結"
  >
    <div className="grid grid-cols-2 gap-3.5 h-full items-center">
      <div className="flex flex-col h-full justify-center min-h-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-neutral-700">01 生産管理・商品一覧・マスター設定</span>
          <span className="text-[9px] font-mono text-neutral-400">大量SKU高密度テーブル</span>
        </div>
        <img
          src={getAssetPath(`${P}project3_2_part1.png`)}
          alt="生産管理・商品一覧"
          className="w-full h-full max-h-[395px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
      <div className="flex flex-col h-full justify-center min-h-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-neutral-700">02 在庫アラート ＆ 展示会受注・チームオーダー</span>
          <span className="text-[9px] font-mono text-neutral-400">アラート＆発注フロー</span>
        </div>
        <img
          src={getAssetPath(`${P}project3_2_part2.png`)}
          alt="在庫アラート・展示会受注"
          className="w-full h-full max-h-[395px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
    </div>
  </BaseSheet>
);

// P.12: 【CS04 まとめ】翻訳管理システム - 3つのロール設計 ＆ 管理系2画面
const CS04_RolesAdminSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 04 / 翻訳管理・テナントUI"
    title="マルチテナント・3つの権限別ダッシュボード構造"
    badge="MULTI-TENANT & ROLES"
    note="利用目的の異なる「一般ユーザー」「テナント管理者」「システム管理者」を完全分離"
  >
    <div className="grid grid-cols-12 gap-3.5 h-full items-center">
      {/* 左（4 cols）: 権限重なりコンセプト図 */}
      <div className="col-span-4 flex flex-col h-full justify-center min-h-0">
        <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-1 block">
          3 ROLES OVERVIEW / 権限別の画面分離設計
        </span>
        <img
          src={getAssetPath(`${P}project4_1.png`)}
          alt="3つの権限別ダッシュボード重なり"
          className="w-full h-full max-h-[360px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
        <p className="text-[9.5px] text-neutral-500 mt-1.5 leading-snug">
          役割ごとに背景アクセントカラーを切り替え、作業ミスと誤認を根本から排除。
        </p>
      </div>

      {/* 右（8 cols）: テナント管理者 ＋ システム管理者画面 */}
      <div className="col-span-8 flex flex-col h-full justify-between gap-2.5 min-h-0">
        <div className="flex-1 min-h-0 flex flex-col justify-center">
          <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-0.5 block">
            01. テナント管理者画面（組織メンバー・課金・翻訳上限管理）
          </span>
          <img
            src={getAssetPath(`${P}project4_2_tenant.png`)}
            alt="テナント管理画面"
            className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
          />
        </div>
        <div className="flex-1 min-h-0 flex flex-col justify-center">
          <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-0.5 block">
            02. システム管理者画面（テナント契約・API利用状況・監査ログ）
          </span>
          <img
            src={getAssetPath(`${P}project4_2_admin.png`)}
            alt="システム管理者画面"
            className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
          />
        </div>
      </div>
    </div>
  </BaseSheet>
);

// P.13: 【CS04 主役・大画面一覧】一般ユーザー画面 - 翻訳実行・プロジェクト管理
const CS04_UserHeroSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 04 / 翻訳管理・テナントUI"
    title="一般ユーザー画面：翻訳実行 ＆ プロジェクト管理"
    badge="USER ROLE / 1440PX VIEW"
    note="直感的な翻訳エディタとプロジェクト一覧をシンプルかつ快適に操作"
  >
    <div className="flex flex-col h-full justify-center items-center">
      <img
        src={getAssetPath(`${P}project4_2_user.png`)}
        alt="一般ユーザー画面"
        className="w-full h-full max-h-[410px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
      />
    </div>
  </BaseSheet>
);

// P.15: 【CS05 主役・大画面一覧】Web管理者ダッシュボード ＆ 画面遷移フロー図
const CS05_FlowHeroSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="CASE STUDY 05 / 車載IOT安全運転アプリ"
    title="Web管理者ダッシュボード 9画面業務遷移フロー図"
    badge="FLOW SUITE / FULL OVERVIEW"
    note="車両管理・アルコール検知・安全運転判定・申請承認の全動線を俯瞰設計"
  >
    <div className="flex flex-col h-full justify-center items-center">
      <img
        src={getAssetPath(`${P}project5_2.png`)}
        alt="Web管理者ダッシュボード 画面遷移フロー図"
        className="w-full h-full max-h-[410px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
      />
    </div>
  </BaseSheet>
);

// P.16: 【CS06 主役・超大迫力】EarthScope - 3D地球儀インタラクティブ学習ダッシュボード
const CS06_GlobeHeroSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="PERSONAL PROJECT 06 / 自主制作 EARTHSCOPE"
    title="EarthScope（地球まるごと大探検）3Dインタラクティブ地球儀"
    badge="3D WEBGL / THREE.JS"
    note="全世界196カ国の地理・歴史・文化・統計データを、3D空間で楽しく体感・学習"
  >
    <div className="flex flex-col h-full justify-center items-center">
      <img
        src={getAssetPath(`${E}01_globe_dashboard.png`)}
        alt="EarthScope 3Dインタラクティブ地球儀"
        className="w-full h-full max-h-[410px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
      />
    </div>
  </BaseSheet>
);

// P.17: 【CS06 まとめ】多彩な学習アプローチ ＆ スマホ最適化（4グリッドまとめ）
const CS06_LearningFeaturesSheet: React.FC<{ no: number }> = ({ no }) => (
  <BaseSheet
    no={no}
    kicker="PERSONAL PROJECT 06 / 自主制作 EARTHSCOPE"
    title="多彩な学習アプローチとゲーミフィケーション設計"
    badge="INTERACTIVE SUITE & MOBILE"
    note="3D地球儀探検に加え、比較分析・4択クイズ・学習記録で知識の定着を促す総合知育体験"
  >
    <div className="grid grid-cols-2 gap-3 h-full items-center">
      <div className="flex flex-col h-full justify-center min-h-0">
        <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-0.5 block">
          01. 世界地理・歴史マスタークイズ（出題対象・学年別難易度選択）
        </span>
        <img
          src={getAssetPath(`${E}04_quiz_view.png`)}
          alt="世界地理・歴史マスタークイズ"
          className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
      <div className="flex flex-col h-full justify-center min-h-0">
        <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-0.5 block">
          02. 国データ統計比較ダッシュボード（最大10カ国・棒グラフ・ソート表）
        </span>
        <img
          src={getAssetPath(`${E}05_compare_view.png`)}
          alt="国データ統計比較"
          className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
      <div className="flex flex-col h-full justify-center min-h-0">
        <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-0.5 block">
          03. マイページ ＆ 学習進捗リワード（称号・7日間リズム・制覇率）
        </span>
        <img
          src={getAssetPath(`${E}07_mypage_view.png`)}
          alt="マイページと学習記録"
          className="w-full h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
        />
      </div>
      <div className="flex flex-col h-full justify-center min-h-0">
        <span className="text-[9.5px] font-mono font-bold text-neutral-600 mb-0.5 block">
          04. スマートフォン最適化 ＆ 平面地図ビュー（片手操作対応）
        </span>
        <div className="flex gap-2 h-full max-h-[185px] min-h-0 items-center justify-center">
          <img
            src={getAssetPath(`${E}06_mobile_view_hq.png`)}
            alt="スマホ最適化UI"
            className="h-full w-auto max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
          />
          <img
            src={getAssetPath(`${E}02_flat_map.png`)}
            alt="平面地図ビュー"
            className="flex-1 h-full max-h-[185px] object-contain rounded-lg border border-neutral-200/90 shadow-sm"
          />
        </div>
      </div>
    </div>
  </BaseSheet>
);

// ────────────────────────────────────────────────────────────────────────────
// メインコンポーネント（全17ページ・メリハリのあるエディトリアルレイアウト）
// ────────────────────────────────────────────────────────────────────────────
export const PortfolioPdfHq: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  // 全17ページ
  // 1: 表紙
  // 2: 自己紹介・スキル
  // 3: 目次
  // 4: 01 概要・課題・プロセス
  // 5: 01 PC分析ダッシュボード大画面 (HERO)
  // 6: 02 概要・課題・思想・プロセス
  // 7: 02 デザインシステム集約 (まとめ)
  // 8: 02 PC管理ダッシュボード 申請一覧・タスク登録 (HERO)
  // 9: 02 現場ポータル一覧 ＆ 現場スマホ3画面 (HERO)
  // 10: 03 概要・課題・プロセス ＆ 商品企画モーダル (まとめ)
  // 11: 03 生産管理一覧 ＆ 在庫アラート (HERO)
  // 12: 04 概要・ロール思想 ＆ テナント・管理者 (まとめ)
  // 13: 04 一般ユーザー翻訳ダッシュボード (HERO)
  // 14: 05 概要・課題 ＆ 車載スマホ4画面フロー (まとめ)
  // 15: 05 Web管理者ダッシュボード画面遷移フロー図 (HERO)
  // 16: 06 EarthScope 3D地球儀大画面 (HERO)
  // 17: 06 多彩な学習体験 ＆ スマホ最適化 (まとめ)

  const pages = [
    { key: 'p01', node: <CoverPdfSheet /> },
    { key: 'p02', node: <ProfilePdfSheet /> },
    { key: 'p03', node: <IndexPdfSheet variant="hq" /> },
    { key: 'p04', node: <CS01_SummarySheet no={4} /> },
    { key: 'p05', node: <CS01_HeroSheet no={5} /> },
    { key: 'p06', node: <CaseStudy02Part1 /> },
    { key: 'p07', node: <CS02_DesignSystemSheet no={7} /> },
    { key: 'p08', node: <CS02_DashboardHeroSheet no={8} /> },
    { key: 'p09', node: <CS02_PortalMobileSheet no={9} /> },
    { key: 'p10', node: <CaseStudy03Part1 /> },
    { key: 'p11', node: <CS03_HeroSheet no={11} /> },
    { key: 'p12', node: <CS04_RolesAdminSheet no={12} /> },
    { key: 'p13', node: <CS04_UserHeroSheet no={13} /> },
    { key: 'p14', node: <CaseStudy05Part1 /> },
    { key: 'p15', node: <CS05_FlowHeroSheet no={15} /> },
    { key: 'p16', node: <CS06_GlobeHeroSheet no={16} /> },
    { key: 'p17', node: <CS06_LearningFeaturesSheet no={17} /> },
  ];

  // 既存シート側のフッター番号（SELECTED WORKS / XX）を17ページ構成に合わせて自動同期
  useEffect(() => {
    const wrappers = rootRef.current?.querySelectorAll('.pdf-sheet-wrapper');
    wrappers?.forEach((w, i) => {
      w.querySelectorAll('span').forEach((s) => {
        if (/^SELECTED WORKS \/ \d+$/.test(s.textContent ?? '')) {
          s.textContent = `SELECTED WORKS / ${String(i + 1).padStart(2, '0')}`;
        }
      });
    });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      ref={rootRef}
      className="pdf-simple pdf-hq min-h-screen bg-[#E5E9EE] text-neutral-900 py-8 px-4 font-sans print:p-0 print:m-0 print:min-h-0 print:bg-white"
    >
      {/* 印刷・PDF保存コントロール */}
      <div data-pdf-hide className="max-w-6xl mx-auto mb-6">
        <div className="bg-white border border-neutral-300 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-neutral-600 bg-neutral-100 hover:bg-neutral-200 px-3.5 py-2 rounded-lg border border-neutral-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> ポートフォリオに戻る
            </Link>
            <div>
              <h1 className="text-sm font-bold text-neutral-900">
                高品質・メリハリ版ポートフォリオPDF（全 17 ページ）
              </h1>
              <p className="text-[11px] text-neutral-500">
                まとめ箇所はスマートに集約し、一覧・主要ダッシュボードを大画面で掲載した採用向けエディトリアルレイアウト
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={getAssetPath('/Portfolio_TE_HQ.pdf')}
              download="Portfolio_TE_HQ.pdf"
              className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0275af] text-white shadow-sm transition-all cursor-pointer"
            >
              <FileDown className="w-4 h-4" /> HQ版PDFをダウンロード
            </a>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-900 text-white shadow-sm transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" /> 印刷 / PDF保存
            </button>
          </div>
        </div>
      </div>

      {/* PDF シート一覧 */}
      <div className="pdf-document-container max-w-6xl mx-auto space-y-12 print:space-y-0 print:m-0 print:p-0">
        {pages.map((p) => (
          <div className="pdf-sheet-wrapper" key={p.key}>
            {p.node}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioPdfHq;
