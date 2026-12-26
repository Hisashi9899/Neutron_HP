"use client";

import { useEffect } from "react";
import NeutronLogo from "../../components/NeutronLogo";
import LangSwitch from "../../components/LangSwitch";
import Cosmos from "../../components/Cosmos";
import FoldSection from "../../components/FoldSection";
import { Reveal, usePhiReveal } from "../../components/Reveal";

const MAIL =
  "mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87";

const COCO_URL = "https://mugen-app.click/";

const PRINCIPLES = [
  {
    t: "複雑さを、構造に変える",
    d: "通勤・家賃・医療・買い物・ペット。頭の中で混ざりがちな条件を、比較できるモデルに落とし込みます。",
  },
  {
    t: "納得の理由を、説明する",
    d: "スコアの内訳、強み・弱み、トレードオフ、重みを変えたときの順位変動まで。ブラックボックスにしません。",
  },
  {
    t: "AIに判断を丸投げしない",
    d: "自由文の解釈にだけAIを使い、順位とスコアは決定論的エンジンで計算。失敗時も辞書で動き続けます。",
  },
];

const STATS = [
  { v: "約250駅圏", l: "埼玉県全域をカバー（目的地は関東全域）" },
  { v: "253件", l: "自動テスト通過" },
  { v: "37 / 37", l: "本番HTTPセキュリティチェック通過" },
  { v: "決定論 × AI", l: "順位計算は決定論。AIは条件整理だけ" },
];

const FEATURES = [
  {
    no: "01",
    t: "多変数スコアリング",
    d: "2人の通勤時間と公平性、家賃、医療機関、日常の買い物、散歩環境、高速IC、閑静さ、ペット条件。生活の制約を重み付きで評価します。",
  },
  {
    no: "02",
    t: "パレートフロントと感度分析",
    d: "正解を1つに決めつけず、トレードオフの関係にある候補を提示。重みを変えると順位がどう動くかまで見えるので、2人での合意形成に使えます。",
  },
  {
    no: "03",
    t: "理由まで説明する",
    d: "寄与度の分解、強み・弱み、データ上の注意を表示。条件を満たす駅がない場合は、優先度に応じて低い条件から自動で緩和し、その内容も明示します。",
  },
  {
    no: "04",
    t: "辞書＋LLMのハイブリッド検索",
    d: "「静かでスーパーが近い」「犬と暮らせて夜間救急が近い」などの自由文を辞書で解釈。辞書で拾えない表現だけをLLMで構造化し、順位計算には使いません。",
  },
  {
    no: "05",
    t: "ペット条件・物件ピン・共有",
    d: "ペットの希望を「スコア／送客／確認」に分解。物件ピンでは鮮度・情報源・募集状況を表示し、検索結果は理由つきでLINE共有できます。",
  },
  {
    no: "06",
    t: "使うほど成長する改善ループ",
    d: "検索できなかった未評価条件を匿名で記録し、物件観察データを同意ベースで収集。自動集計と条件付き採用で、辞書と家賃データを継続的に改善します。",
  },
];

const TECH = [
  {
    t: "モジュラモノリス（TypeScript）",
    d: "contracts / scoring / featurize / domain の4パッケージで構成。スコアリングはI/Oを持たない純関数で、地域やUIから独立してテストできます。",
  },
  {
    t: "辞書＋LLMの分離",
    d: "条件抽出はJSON辞書を優先し、未知の表現だけDeepSeek APIで既存IDへ写像。Zodで検証し、日次上限・キャッシュ・辞書フォールバックを備えます。",
  },
  {
    t: "本番運用まで自走",
    d: "Docker Compose（app / worker / caddy）でConoHa VPS上に稼働。GitHub Actionsでテスト→GHCRへイメージpush→VPSへ自動デプロイまで行い、日次バックアップも自動化しています。",
  },
  {
    t: "セキュリティと品質",
    d: "253件の自動テストと37項目のHTTPセキュリティチェックを通過。CaddyでHTTPS・HSTS・CSPを付与し、レート制限と管理画面のフェイルクローズを実装しています。",
  },
];

const STACK = [
  "TypeScript",
  "Node.js",
  "Docker Compose",
  "Caddy",
  "GitHub Actions",
  "GHCR",
  "DeepSeek API",
  "ConoHa VPS",
];

export default function ProductsPage() {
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
            <a className="transition hover:text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="text-gold" href="/products">一般ユーザー向け</a>
            <a className="transition hover:text-gold" href="#work">CoCo-syo!</a>
            <a className="transition hover:text-gold" href="#contact">お問い合わせ</a>
            <a className="transition hover:text-gold" href="/">トップ</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="ja" ja="/products" en="/engineering/en" />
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
            <span className="sec-label">CONSUMER SOFTWARE / FOR EVERYDAY DECISIONS</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              一般ユーザー向けの<br />ソフトウェア開発事業
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              看護師10年の現場知見と、企画から設計・実装・運用まで一人で完結するフルスペクトラムエンジニアの技術を、
              医療の外側にも広げる。暮らしの複雑な意思決定を構造化し、理由まで説明できるソフトウェアを届けます。
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#work" className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                CoCo-syo! の実績を見る
              </a>
              <a
                href={COCO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost rounded-md px-8 py-3"
              >
                CoCo-syo! を触る →
              </a>
              <a href="#contact" className="btn-ghost rounded-md px-8 py-3">
                相談する
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-[11px] tracking-phi text-paper/50">
              {["自社プロダクト", "一般ユーザー向け", "決定論エンジン × AI", "本番運用まで"].map((t) => (
                <span key={t} className="rounded-full border border-gold/25 px-3 py-1">{t}</span>
              ))}
            </div>
            <p className="mt-6 text-[11px] text-paper/45">
              CoCo-syo! は現在プレローンチ版として公開中です。
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b border-gold/15">
        <div className="mx-auto grid max-w-phi gap-4 px-5 py-14 md:grid-cols-3 md:py-20">
          {PRINCIPLES.map((v, i) => (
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
        id="work"
        label="FLAGSHIP PRODUCT"
        title="CoCo-syo!（ココっしょ！）"
        open
        intro={
          <div>
            <p className="max-w-3xl text-base font-extrabold text-gold md:text-lg">
              いくつもの複雑な条件から、住まいの「最適解」を導き出す。
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-paper/65">
              多変数QOL最適化に基づく、住まい・エリア意思決定支援アプリ。物件を探すのではなく、2人（世帯）または単身者にとって納得感の高い街と駅を決めるために作られました。
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={COCO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold rounded-md px-6 py-2.5 text-sm font-bold"
              >
                CoCo-syo! を触る →
              </a>
              <span className="rounded-full border border-gold/25 px-3 py-1 text-[11px] text-paper/55">
                一般ユーザー向け / 住まい・エリア意思決定支援
              </span>
            </div>
          </div>
        }
      >
        <Reveal className="mt-8">
          <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-7 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-[11px] tracking-phi text-gold">一般ユーザー向け / 多変数QOL最適化</span>
                <h3 className="mt-2 text-2xl font-extrabold md:text-3xl">CoCo-syo!（ココっしょ！）</h3>
              </div>
              <a
                href={COCO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost rounded-md px-6 py-2.5 text-sm"
              >
                公開デモを触る →
              </a>
            </div>

            <div className="mt-5 grid gap-4 text-sm leading-relaxed text-paper/70 md:grid-cols-2">
              <p>
                カップル・夫婦・ファミリー・ペット同伴世帯、そして単身者まで。通勤時間と2人の公平性、家賃、医療機関、
                スーパー、散歩環境、高速IC、閑静さ、ペット条件——複数の生活条件を重み付けしてスコアリングし、
                埼玉県全域（約250駅圏）から候補の市区町村・駅を導き出します。
              </p>
              <p>
                物件ポータルを置き換えるのではなく、「住まいを決める」と「物件を探す」を分離。
                条件に合う物件検索への送客までを一つの体験として設計しています。
                公開版はプレローンチとして、匿名計測と辞書フォールバックを前提に運用中です。
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.v} className="rounded-xl border border-gold/20 bg-white/[0.02] p-4">
                  <p className="text-lg font-extrabold text-gold">{s.v}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-paper/55">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-gold/15 bg-ink/40 p-5">
                <p className="text-[10px] tracking-phi text-paper/40">BEFORE</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">
                  複数のポータルを行き来しながら、通勤・家賃・ペット・病院・買い物の条件を頭の中で比較。
                  なぜその街が良いのか、2人で説明を合わせるのも難しい。
                </p>
              </div>
              <div className="rounded-xl border border-gold/30 bg-gold/[0.04] p-5">
                <p className="text-[10px] tracking-phi text-gold">AFTER</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/80">
                  条件と優先度を入れると、候補の市区町村・駅とスコア内訳を一画面で比較。
                  強み・弱み、トレードオフ、重みを変えたときの順位変動まで確認できます。
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            <figure className="rounded-2xl border border-gold/20 bg-card/40 p-3">
              <img
                src="/coco-syo/ranking.jpg"
                alt="CoCo-syo! の市区町村ランキング画面"
                className="w-full rounded-xl border border-gold/10"
                loading="lazy"
              />
              <figcaption className="mt-3 px-1 text-xs leading-relaxed text-paper/55">
                <span className="font-bold text-gold">市区町村ランキング</span> —
                条件と重みから候補を順位付け。行を選ぶと駅レベルまで掘り下げ、内訳を確認できます。
              </figcaption>
            </figure>
            <figure className="rounded-2xl border border-gold/20 bg-card/40 p-3">
              <img
                src="/coco-syo/sensitivity.jpg"
                alt="CoCo-syo! の選定基準の効き方（感度分析）画面"
                className="w-full rounded-xl border border-gold/10"
                loading="lazy"
              />
              <figcaption className="mt-3 px-1 text-xs leading-relaxed text-paper/55">
                <span className="font-bold text-gold">選定基準の効き方（感度分析）</span> —
                重みを変えたときに順位がどう動くか、なぜその駅が上位かを分解して表示します。
              </figcaption>
            </figure>
          </div>
          <p className="mt-3 text-[11px] text-paper/40">
            掲載画面は公開版のもの。実在の人物・施設の個人情報は含みません。
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <h3 className="text-xl font-extrabold md:text-2xl">CoCo-syo! の主な特徴</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.no} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <span className="text-xs tracking-phi text-gold">{f.no}</span>
                <p className="mt-2 font-bold">{f.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{f.d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </FoldSection>

      <FoldSection
        id="technology"
        label="TECHNOLOGY &amp; OPERATIONS"
        title="説明できるエンジンを、本番運用まで。"
        className="bg-ink/40"
        intro={
          <p className="max-w-2xl text-sm leading-relaxed text-paper/70">
            CoCo-syo! は、デモのための試作ではなく、公開・運用・改善までを前提に作ったプロダクトです。
            決定論的な計算とAIの役割を分け、テスト・セキュリティ・デプロイ・バックアップまで自動化しています。
          </p>
        }
      >
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {TECH.map((t) => (
            <div key={t.t} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
              <p className="font-bold text-gold">{t.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/65">{t.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {STACK.map((s) => (
            <span key={s} className="rounded-full border border-gold/25 px-3 py-1 text-[11px] text-paper/55">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-5 text-[11px] leading-relaxed text-paper/45">
          一般ユーザー向けの画面はログイン不要で利用でき、検索履歴・お気に入りはブラウザ内に保存。
          改善データは匿名で扱い、管理画面はパスコードで保護しています。
        </p>
      </FoldSection>

      <section id="contact" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="sec-label">CONTACT</span>
            <h2 className="mt-2 sec-title">プロダクト開発・協業のご相談</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">
              CoCo-syo! の詳細、一般ユーザー向けプロダクトの企画・開発、共同開発や連携のご相談はメールで。
              医療・介護領域の開発相談は、医療系専門ソフトウェア開発のページからお願いします。
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href={MAIL} className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                メールで相談する
              </a>
              <a href={COCO_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost rounded-md px-8 py-3">
                CoCo-syo! を触る →
              </a>
              <a href="/engineering" className="btn-ghost rounded-md px-8 py-3">
                医療系専門ソフトウェア開発を見る
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto max-w-phi px-5 py-10 text-[11px] text-paper/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Neutron</span>
          <div className="flex flex-wrap gap-5">
            <a className="hover:text-gold" href="/">トップ</a>
            <a className="hover:text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="hover:text-gold" href="/products">一般ユーザー向けソフトウェア開発</a>
            <a className="hover:text-gold" href="/company">会社概要</a>
            <a className="hover:text-gold" href="/contact">お問い合わせ</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
