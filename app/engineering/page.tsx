"use client";

import { useEffect } from "react";
import NeutronLogo from "../../components/NeutronLogo";
import LangSwitch from "../../components/LangSwitch";
import Cosmos from "../../components/Cosmos";
import FoldSection from "../../components/FoldSection";
import { Reveal, usePhiReveal } from "../../components/Reveal";
import StructureDiagram from "../../components/StructureDiagram";
import RequirementDrift from "../../components/RequirementDrift";
import StageComparison from "../../components/StageComparison";

const MAIL =
  "mailto:neutron.aoki@gmail.com?subject=%E5%8C%BB%E7%99%82SaaS%E3%81%AE%E9%96%8B%E7%99%BA%E7%9B%B8%E8%AB%87";

const SEGMENTS = [
  {
    t: "電子カルテ・クリニック向け",
    en: "EHR / Clinics",
    items: ["クラウド電子カルテ", "レセプト連携", "テンプレート・音声入力", "過去カルテの検索"],
  },
  {
    t: "予約・受付",
    en: "Booking",
    items: ["Web予約・変更", "オンライン問診", "自動リマインド", "キャンセル待ち"],
  },
  {
    t: "遠隔医療",
    en: "Telehealth",
    items: ["オンライン診療", "服薬指導", "遠隔モニタリング", "家族への共有"],
  },
  {
    t: "調剤・薬局",
    en: "Pharmacy",
    items: ["薬局DX", "服薬管理", "お薬手帳連携", "在庫・期限管理"],
  },
  {
    t: "介護・看護",
    en: "Care / Nursing",
    items: ["記録・申し送り", "勤務管理", "多職種連携", "家族への報告"],
  },
  {
    t: "保険・検査",
    en: "Claims / Labs",
    items: ["保険請求", "検査結果の連携", "突合・確認", "未収・返戻の管理"],
  },
  {
    t: "リハビリ・在宅復帰",
    en: "Rehab / Home",
    items: ["リハビリ計画書", "実施記録・ADL評価", "カンファレンス連携", "在宅復帰の進捗共有"],
  },
];

const PROCESS = [
  { no: "01", t: "現場訪問・診断", d: "業務フローと制約を伺い、1枚の計画に落とします。" },
  { no: "02", t: "テスト版（2週間）", d: "実患者データを使わず、テスト用データで動く形を作ります。" },
  { no: "03", t: "本番の計画と見積もり", d: "テスト版に触れてもらい、本番のビジョン・費用・期間を提示します。" },
  { no: "04", t: "本番開発・導入", d: "合意した範囲を本番へ。権限・監査ログを整え、運用まで伴走します。" },
];

const FAQ = [
  {
    q: "テスト版だけでも依頼できますか？",
    a: "はい。2週間のテスト版（目安¥30万〜）だけでも依頼できます。本番に進むかどうかは、テスト版を見てから決められます。",
  },
  {
    q: "契約形態は？",
    a: "業務委託です。時間単位の契約と、成果物単位の契約のどちらも選べます。NDAの締結も可能です。",
  },
  {
    q: "電子カルテとの連携は可能ですか？",
    a: "ベンダーの公開API・CSV・帳票など、接続可能な経路を前提に設計します。まずは読み取りから始め、書き込みは権限と監査を確認してからにします。",
  },
  {
    q: "患者データの扱いは？",
    a: "初期フェーズでは実患者データを扱わず、合成データで検証します。本番接続は先方の管理下で、最小権限と監査ログを前提にします。",
  },
  {
    q: "遠方でも依頼できますか？",
    a: "はい。全国からご依頼を募集しています。東京を拠点に首都圏は優先して訪問します。交通費・宿泊費は依頼企業様のご負担で、実費を事前にお見積りします。",
  },
];

export default function EngineeringPage() {
  usePhiReveal();

  useEffect(() => {
    const openHash = () => {
      if (!location.hash) return;
      const el = document.querySelector(location.hash);
      const d = el?.querySelector("details");
      if (d) d.open = true;
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => window.removeEventListener("hashchange", openHash);
  }, []);

  return (
    <main className="overflow-x-clip bg-deep text-paper">
      <nav className="sticky top-0 z-20 border-b border-gold/15 bg-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-phi items-center justify-between px-5 py-3">
          <a href="/" aria-label="Neutron トップ">
            <NeutronLogo size={150} tagline={false} />
          </a>
          <div className="hidden items-center gap-4 text-sm text-paper/70 md:flex">
            <a className="text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="transition hover:text-gold" href="#work">実績</a>
            <a className="transition hover:text-gold" href="#contact">お問い合わせ</a>
            <a className="transition hover:text-gold" href="/">トップ</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="ja" ja="/engineering" en="/engineering/en" />
            </div>
            <a href={MAIL} className="btn-gold cta-shine rounded-md px-4 py-2 text-sm font-bold md:px-5">
              相談する
            </a>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-gold/15">
        <Cosmos />
        <div className="relative z-10 mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="sec-label">FOR HEALTHCARE / MEDICAL &amp; CARE</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              医療の現場を、<br />知っている開発者。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              <span className="whitespace-nowrap">看護師として10年</span>。医療・介護の現場に伺い、業務フロー、スタッフの声、経営の予算まで聞いたうえで、
              その現場のためだけのソフトウェアを作ります。医療SaaS・ヘルスケアベンダーも。
              伴走型・完全オーダーメイドです。
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={MAIL} className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                医療・ヘルスケアの開発を相談する
              </a>
              <a href="#work" className="btn-ghost rounded-md px-8 py-3">実績を見る</a>
              <a href="#why" className="btn-ghost rounded-md px-8 py-3">なぜ一人か</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-[11px] tracking-phi text-paper/50">
              {["テスト版から", "伴走型", "完全オーダーメイド", "全国対応"].map((t) => (
                <span key={t} className="rounded-full border border-gold/25 px-3 py-1">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      <section className="border-b border-gold/15">
        <div className="mx-auto grid max-w-phi gap-4 px-5 py-14 md:grid-cols-3 md:py-20">
          {[
            { t: "現場が使えないは、設計の問題", d: "要件を写すだけでは、現場は回りません。入力の順序、例外、監査まで設計します。" },
            { t: "制約を前提にする", d: "夜勤・明け・資格・人員配置。制約は後から足さず、最初からモデルに入れます。" },
            { t: "説明できる形で残す", d: "なぜその結果になったかを、画面とログで説明できるようにします。" },
          ].map((v, i) => (
            <Reveal key={v.t} kind="fade" delay={i * 0.18}>
              <div className="h-full rounded-2xl border border-gold/20 bg-card/50 p-7">
                <p className="text-sm font-bold text-gold">{v.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FoldSection
        id="approach"
        label="APPROACH"
        title="伴走型・完全オーダーメイド"
        intro={
          <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
            パッケージを現場に合わせるのではなく、現場そのものを見て、その現場のためだけに作ります。
          </p>
        }
      >

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { no: "01", t: "現場に伺う", d: "動線、紙の併用、夜勤や急な欠勤まで、実際の現場で確認します。" },
              { no: "02", t: "使う人と経営の両方に聞く", d: "スタッフの言葉をそのまま要件にし、経営の予算・監査と矛盾しない形に落とします。" },
              { no: "03", t: "導入後も一緒に直す", d: "実際に使ってもらい、その現場で最も使いやすい形になるまで直します。" },
            ].map((s) => (
              <div key={s.no} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <span className="text-xs tracking-phi text-gold">{s.no}</span>
                <p className="mt-2 font-bold">{s.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{s.d}</p>
              </div>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-6 md:p-8">
              <p className="text-sm font-bold text-gold">世界でも他にない開発スタイル</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/70">
                看護10年、現場の制約と感情を知る人間が、設計から運用まで一人で担う。
                分業で薄まる現場の言葉が、そのまま届きます。
              </p>
            </div>
          </Reveal>
      </FoldSection>

      <FoldSection
        id="why"
        label="WHY NEUTRON"
        className="bg-ink/40"
        title={
          <>
            外注先を一社増やすのではなく、<br className="hidden md:block" />責任者を一人にする。
          </>
        }
        intro={
          <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
            医療DXの失敗は、技術よりも「現場とのズレ」と「分業の隙間」で起きます。
            看護10年の現場感覚と、一人責任で、その2つを減らします。
          </p>
        }
      >

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { t: "コスト", d: "分業の人数分、管理・調整・品質保証のコストが乗ります。" },
              { t: "コミュニケーション", d: "翻訳者がいない。現場の言葉が、そのまま設計に入ります。" },
              { t: "現場適合", d: "例外、夜勤、紙の併用。現場の現実を、最初からモデルに入れます。" },
            ].map((v) => (
              <div key={v.t} className="rounded-2xl border border-gold/20 bg-card/50 p-7">
                <p className="text-sm font-bold text-gold">{v.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{v.d}</p>
              </div>
            ))}
          </div>

          <Reveal className="mt-12">
            <h3 className="text-xl font-extrabold md:text-2xl">段階ごとの費用と期間</h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/60">
              同じ医療DXでも、進め方で費用・期間・現場への定着は変わります。
            </p>
          </Reveal>
          <Reveal className="mt-6">
            <StageComparison />
          </Reveal>

          <Reveal className="mt-12">
            <h3 className="text-xl font-extrabold md:text-2xl">医療DXが失敗する3つの原因</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { n: "01", t: "例外が仕様に載らない", d: "夜勤、代理入力、紙の併用。例外が要件から抜け、使われません。" },
                { n: "02", t: "翻訳者を通すうちに要件が劣化", d: "現場 → PM → エンジニアの間に、意図が削られていきます。" },
                { n: "03", t: "ベンダー分業で連携が詰まる", d: "予約・カルテ・請求が別ベンダー。連携部分が誰の担当でもなく止まります。" },
              ].map((c) => (
                <div key={c.n} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                  <span className="text-xs tracking-phi text-gold">{c.n}</span>
                  <p className="mt-2 font-bold">{c.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/60">{c.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-6">
              <p className="text-sm font-bold text-gold">Neutron の対処</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-paper/70">
                <li>・看護10年の現場感覚で、例外と運用まで聞き取る</li>
                <li>・2週間のテスト版を出し、現場の反応で直す</li>
                <li>・設計から運用まで一人。連携の隙間がない</li>
                <li>・監査ログ・権限・文書化まで、最初から</li>
              </ul>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-paper/60">
              大規模な24時間運用や数十人月の一括開発は、体制を組む方が適切です。
              段階分割や協力会社との連携をご提案します。
            </p>
          </Reveal>
      </FoldSection>

      <FoldSection
        id="structure"
        label="STRUCTURE"
        title={
          <>
            外注費が膨らむ理由は、<br className="hidden md:block" />技術ではなく「層」にあります。
          </>
        }
        intro={
          <>
            <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
              元請け → 下請け → 再下請け。層ごとに管理費と利益が乗り、要件は言い換えられ、
              変更は承認の往復になります。
            </p>
            <p className="mt-5 text-base font-extrabold text-gold md:text-lg">
              同じ予算でも、実装に届くのは約半分。変更は層を往復して数週間。
            </p>
          </>
        }
      >

          <Reveal className="mt-8">
            <StructureDiagram />
            <p className="mt-3 text-[11px] leading-relaxed text-paper/45">
              ※ 割合は構造を示すための例です。実際の水準は契約・規模・工程により異なります。
              各層で管理費・利益・再委託費が乗るため、実装に届く金額は小さくなります。
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <RequirementDrift />
          </Reveal>

          <Reveal className="mt-10">
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-7">
              <p className="text-sm font-bold text-gold">一人なら、層がありません。</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[
                  { t: "発注者 ↔ 実装者", d: "間に営業もPMも入らない。現場の言葉が直接届きます。" },
                  { t: "変更は会話1回", d: "仕様変更の往復がなく、判断と実装が同じ週に進みます。" },
                  { t: "コストは実装に集中", d: "管理費・再委託費が乗らない分、時間と品質に回せます。" },
                ].map((v) => (
                  <div key={v.t} className="rounded-xl border border-gold/20 bg-white/[0.02] p-4">
                    <p className="text-sm font-bold">{v.t}</p>
                    <p className="mt-2 text-[12px] leading-relaxed text-paper/60">{v.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-paper/60">
              多重下請けは、大規模・長期の調整では合理的です。問題は、小〜中規模の医療DXに
              持ち込むと、管理の負担が成果物より大きくなることです。
            </p>
          </Reveal>
      </FoldSection>

      <FoldSection
        id="what"
        label="WHAT WE BUILD — EXAMPLES"
        title="できること（例）"
        className="bg-ink/40"
        intro={
          <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
            以下は一例です。抽象的な悩みからでも、業務フローを見て、最適な部分に最適な形でDXを行います。
          </p>
        }
      >
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SEGMENTS.map((s) => (
              <div key={s.t} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <p className="font-bold">{s.t}</p>
                <p className="mt-1 text-[10px] tracking-phi text-gold/70">{s.en}</p>
                <ul className="mt-3 space-y-1.5 text-[12px] leading-relaxed text-paper/60">
                  {s.items.map((i) => <li key={i}>・{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
      </FoldSection>

      <FoldSection
        id="work"
        label="WORK"
        title="医療領域のソフトウェア開発実績"
        intro={
          <div>
            <p className="max-w-2xl text-sm leading-relaxed text-paper/60">
              医療領域に特化して開発した2つのプロダクトです。どちらも、この説明のまま公開デモで実際に触れられます（合成データ）。
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://hisashi9899.github.io/memeShift-portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold rounded-md px-6 py-2.5 text-sm font-bold"
              >
                memeShift を触る →
              </a>
              <a
                href="https://ehr-portfolio-neutron7.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost rounded-md px-6 py-2.5 text-sm font-bold"
              >
                電子カルテ・エンジンを触る →
              </a>
            </div>
          </div>
        }
      >
          <Reveal className="mt-8">
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-7 md:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] tracking-phi text-gold">医療・介護 / 勤務表</span>
                  <h3 className="mt-2 text-2xl font-extrabold">memeShift</h3>
                </div>
                <a
                  href="https://hisashi9899.github.io/memeShift-portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost rounded-md px-6 py-2.5 text-sm"
                >
                  デモを触る →
                </a>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/70">
                看護師長のシフト作成の負担から着想した、医療・介護の勤務表アプリ。
                組めない理由と、修復ルートを説明します。
              </p>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-gold/15 bg-ink/40 p-5">
                  <p className="text-[10px] tracking-phi text-paper/40">BEFORE</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/60">
                    紙とExcelで、毎日のように組み替え。制約が重なると、どこが足りないかを
                    説明できないまま、時間が消えていた。
                  </p>
                </div>
                <div className="rounded-xl border border-gold/30 bg-gold/[0.04] p-5">
                  <p className="text-[10px] tracking-phi text-gold">AFTER</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">
                    組めない理由と修復ルートを画面で説明。変更はその場で試せて、
                    現場の言葉のまま直せる。
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-4">
                {[
                  { n: "01", t: "現場の課題", d: "看護師長が毎日シフトに悩んでいた" },
                  { n: "02", t: "テスト版", d: "制約の説明と修復ルート" },
                  { n: "03", t: "現場で運用", d: "住宅型有料老人ホームの管理職が使用" },
                  { n: "04", t: "改善", d: "フィードバックで最適な形に" },
                ].map((s) => (
                  <div key={s.n} className="rounded-xl border border-gold/20 bg-white/[0.02] p-4">
                    <span className="text-[10px] tracking-phi text-gold">{s.n}</span>
                    <p className="mt-1 text-sm font-bold">{s.t}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-paper/55">{s.d}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[11px] text-paper/45">
                公開デモは合成データです。実在の人物・施設のデータは含みません。
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-4">
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-7 md:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] tracking-phi text-gold">医療 / 電子カルテ（EHR）</span>
                  <h3 className="mt-2 text-2xl font-extrabold">情報収集・看護記録 自動生成エンジン</h3>
                </div>
                <a
                  href="https://ehr-portfolio-neutron7.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost rounded-md px-6 py-2.5 text-sm"
                >
                  デモを触る →
                </a>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/70">
                回復期リハビリテーション病棟の、朝の情報収集と看護記録を自動化するオリジナルエンジン。
                オーダー・申し送り・リハパス・カルテを根拠つきで要約し、看護記録（SOAP）の下書きまで生成します。
              </p>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-gold/15 bg-ink/40 p-5">
                  <p className="text-[10px] tracking-phi text-paper/40">BEFORE</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/60">
                    朝の前残業で1〜2時間。4つの媒体を手で突き合わせ、記録も手書き。
                    確認漏れと属人化が課題でした。
                  </p>
                </div>
                <div className="rounded-xl border border-gold/30 bg-gold/[0.04] p-5">
                  <p className="text-[10px] tracking-phi text-gold">AFTER</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">
                    1画面で根拠つきの要約・今日の予定・SOAP下書き。決定論ルールで判断し、人が確認して署名。
                    すべて監査ログに残ります。
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-4">
                {[
                  { n: "01", t: "現場の課題", d: "朝の情報収集と記録の負担" },
                  { n: "02", t: "参照実装", d: "ルール＋要約＋署名＋監査" },
                  { n: "03", t: "公開デモ", d: "合成データで実際に操作" },
                  { n: "04", t: "伴走開発", d: "施設の形に合わせて作る" },
                ].map((s) => (
                  <div key={s.n} className="rounded-xl border border-gold/20 bg-white/[0.02] p-4">
                    <span className="text-[10px] tracking-phi text-gold">{s.n}</span>
                    <p className="mt-1 text-sm font-bold">{s.t}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-paper/55">{s.d}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://ehr-portfolio-neutron7.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold rounded-md px-6 py-2.5 text-sm font-bold"
                >
                  デモで実際に触る →
                </a>
                <span className="text-[11px] text-paper/45">
                  公開デモは合成データです。実在の患者・施設のデータは含みません。
                </span>
              </div>
            </div>
          </Reveal>
      </FoldSection>

      <FoldSection
        id="packages"
        label="PACKAGES"
        title="テスト版から、本番へ。"
        intro={
          <p className="max-w-2xl text-sm leading-relaxed text-paper/60">
            まず2週間のテスト版で、現場に触ってもらう。導入するかどうかは、それから決めてください。
          </p>
        }
      >
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                no: "01",
                t: "テスト版パッケージ",
                lead: "2週間で、触れるテスト版を。",
                body:
                  "現場視察・ヒアリングのうえ、2週間でテスト版を作ります。実際に触ってもらい、本番のイメージ・費用・期間もあわせてお伝えします。",
                meta: ["2週間", "目安 ¥300,000〜（税別）", "本番の計画・見積もりつき", "交通費・宿泊費は別途"],
              },
              {
                no: "02",
                t: "本番開発パッケージ",
                lead: "テスト版で合意した形を、本番へ。",
                body:
                  "テスト版での反応をもとに、本番システムを開発します。権限・監査ログ・バックアップまで整え、現場に定着するまで伴走します。",
                meta: ["1〜3ヶ月", "目安 ¥1,000,000〜（税別）", "長期の運用・改善も可"],
              },
              {
                no: "03",
                t: "月単位の開発支援（短期）",
                lead: "1ヶ月単位で、必要な分だけ。",
                body:
                  "設計判断・コードレビュー・難所の実装を、月単位で支援します。1ヶ月からの短期案件向けです。",
                meta: ["月80〜120時間", "目安 ¥800,000〜/月（税別）", "1ヶ月から"],
              },
            ].map((s) => (
              <div key={s.no} className="flex h-full flex-col rounded-2xl border border-gold/25 bg-gradient-to-b from-deep2 to-ink p-7">
                <span className="text-xs tracking-phi text-gold">{s.no}</span>
                <h3 className="mt-2 text-xl font-extrabold">{s.t}</h3>
                <p className="mt-1 text-sm text-gold/90">{s.lead}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{s.body}</p>
                <ul className="mt-4 space-y-1 text-[11px] text-paper/55">
                  {s.meta.map((m) => <li key={m}>・{m}</li>)}
                </ul>
              </div>
            ))}
          </div>
      </FoldSection>

      <FoldSection label="PROCESS" title="進め方" className="bg-ink/40">
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.no} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <span className="text-xs tracking-phi text-gold">{p.no}</span>
                <p className="mt-2 font-bold">{p.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{p.d}</p>
              </div>
            ))}
          </div>
          <Reveal className="mt-6">
            <p className="text-sm leading-relaxed text-paper/60">
              テスト版を見てから、本番に進むかどうかを決められます。テスト版だけでも依頼できます。
            </p>
          </Reveal>
      </FoldSection>

      <FoldSection
        id="area"
        label="AREA & TRAVEL"
        title="全国の現場に伺います"
        intro={
          <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
            東京を拠点に、首都圏は優先して訪問します。ご依頼は全国から。
            場所に関係なく、アナログな業務で疲弊している現場を支えたいからです。
          </p>
        }
      >
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { t: "拠点", d: "東京（JST）" },
              { t: "訪問", d: "全国。首都圏は優先的に伺います。" },
              { t: "出張費", d: "交通費・宿泊費は依頼企業様のご負担。実費を事前にお見積りします。" },
            ].map((v) => (
              <div key={v.t} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <p className="text-sm font-bold text-gold">{v.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{v.d}</p>
              </div>
            ))}
          </div>
          <Reveal className="mt-6">
            <p className="text-sm leading-relaxed text-paper/55">
              出張費を分けるのは、案件ごとに公平にするためです。実費としてお見積りします。
            </p>
          </Reveal>
      </FoldSection>

      <FoldSection label="DATA &amp; COMPLIANCE" title="データの扱い">
        <ul className="space-y-3 text-sm leading-relaxed text-paper/70">
              <li>・初期フェーズでは実患者データを扱わず、テスト用のデータ（合成データ）で検証します。</li>
              <li>・本番接続は先方の管理下で行い、最小権限と監査ログを前提にします。</li>
              <li>・NDAの締結、アクセス範囲の文書化、作業環境の分離を行います。</li>
              <li>・公開している実績には、実在の人物・施設・患者データを含みません。</li>
            </ul>
      </FoldSection>

      <section className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="sec-label">FAQ</span>
            <h2 className="mt-2 sec-title">よくある質問</h2>
          </Reveal>
          <div className="mt-8 divide-y divide-gold/15 border-y border-gold/15">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                  <span>{f.q}</span>
                  <span className="text-gold transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="sec-label">CONTACT</span>
            <h2 className="mt-2 sec-title">医療・ヘルスケアの開発相談</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">
              まずは現状の業務フローと制約をお聞かせください。2週間で何を検証できるかを1枚にしてお返しします。
              メールで完結できます。医療・介護以外も、近い領域であればご相談ください。
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href={MAIL} className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                メールで相談する
              </a>
              <a href="#packages" className="btn-ghost rounded-md px-8 py-3">
                パッケージを見る
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto max-w-phi px-5 py-10 text-[11px] text-paper/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Neutron</span>
          <div className="flex gap-5">
            <a className="hover:text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="hover:text-gold" href="/engineering/en">English</a>
            <a className="hover:text-gold" href="/">トップ</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
