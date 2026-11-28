"use client";

import NeutronLogo from "../../components/NeutronLogo";
import { Reveal, usePhiReveal } from "../../components/Reveal";

const WORK = [
  {
    name: "memeShift",
    tag: "医療・介護 / シフト作成",
    desc:
      "クリニック向けのシフト作成アプリ。制約で組めないとき、どこが何名足りないかを説明し、修復ルートを提示します。Next.js 14・Laravel・独立したPHPスケジューラ・MySQL・Docker・CI。記録級のMVPを2週間で納品。",
    stack: ["Next.js", "Laravel", "PHP engine", "MySQL", "Docker", "CI"],
    href: "https://hisashi9899.github.io/memeShift-portfolio/",
    label: "デモを見る",
  },
  {
    name: "CryptoEngine",
    tag: "金融・取引 / 24時間稼働",
    desc:
      "イベント駆動のトレード執行基盤。単一書き込みの状態管理、コストとリスクのゲート、追記型の監査ログ、リプレイと受入ゲート、Next.jsのダッシュボード。Go・Python・PostgreSQL。",
    stack: ["Go", "Python", "PostgreSQL", "Docker", "CI/CD"],
    href: "https://hisashi9899.github.io/cryptoEngine-portfolio/",
    label: "デモを見る",
  },
  {
    name: "ai-eval-harness",
    tag: "AI評価 / 監査可能性",
    desc:
      "LLMの振る舞いを測る評価ハーネス。版管理したケース、明示的な検査、既知の失敗をwaiverとして可視化、閾値を割ったら落ちるCIゲート。OWASP LLM Top 10との対応表つき。",
    stack: ["Python", "CI", "OWASP LLM", "Testing"],
    href: "https://github.com/Hisashi9899/ai-eval-harness",
    label: "リポジトリを見る",
  },
];

const SERVICES = [
  {
    no: "01",
    title: "MVP開発",
    lead: "アイデアを、触れる形に。",
    body:
      "企画・設計・実装・デプロイまで一人で担当。2週間で中核機能を動かし、以降は週次で縦に切って出します。",
    meta: ["記録級 2週間", "標準 4〜6週間", "目安 ¥300,000〜（税別）"],
  },
  {
    no: "02",
    title: "本番化 + CI/CD",
    lead: "動くものを、運用できる形に。",
    body:
      "IaC、パイプライン、監視、バックアップ、ロールバックまで整備。変更が怖くない状態にして引き継ぎます。",
    meta: ["1〜3ヶ月", "目安 ¥1,000,000〜（税別）"],
  },
  {
    no: "03",
    title: "フラクショナル",
    lead: "必要な時間だけ、設計と実装に。",
    body:
      "週20〜30時間で、設計判断・コードレビュー・難所の実装を担当。1〜2案件を並行します。",
    meta: ["月80〜120時間", "目安 ¥800,000〜/月（税別）"],
  },
];

const PROCESS = [
  { no: "01", t: "相談", d: "課題と制約を伺います。オンラインまたはメールで。" },
  { no: "02", t: "2週間スコープ", d: "1枚の計画に落とします。成果物・前提・対象外を明記。" },
  { no: "03", t: "週次デリバリー", d: "毎週、動くものを出します。判断は文章で残します。" },
  { no: "04", t: "引き継ぎ", d: "リポジトリ・手順・設計判断を文書化して渡します。" },
];

const FAQ = [
  {
    q: "契約形態は？",
    a: "業務委託（準委任または請負）です。NDAの締結も可能です。",
  },
  {
    q: "稼働時間は？",
    a: "週20〜30時間を基本に、1〜2案件を並行します。長期の継続を前提としています。",
  },
  {
    q: "どこから作業しますか？",
    a: "東京（JST）から、リモートで行います。必要に応じてオンラインで定例を持ちます。",
  },
  {
    q: "英語は？",
    a: "日本語はネイティブ、英語は読み書きを中心に対応します。資料・チャットは英語で問題ありません。",
  },
  {
    q: "医療・規制領域の経験は？",
    a: "看護師として10年勤務した後、ソフトウェアに移りました。制約・例外・監査証跡が重要な領域を得意としています。",
  },
];

export default function EngineeringPage() {
  usePhiReveal();

  return (
    <main className="overflow-x-clip bg-deep text-paper">
      <nav className="sticky top-0 z-20 border-b border-gold/15 bg-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-phi items-center justify-between px-5 py-3">
          <a href="/" aria-label="Neutron トップ">
            <NeutronLogo size={150} tagline={false} />
          </a>
          <div className="hidden items-center gap-7 text-sm text-paper/70 md:flex">
            <a className="text-gold" href="/engineering">開発受託</a>
            <a className="transition hover:text-gold" href="/engineering/healthcare">医療</a>
            <a className="transition hover:text-gold" href="/engineering/en">EN</a>
            <a className="transition hover:text-gold" href="#work">実績</a>
            <a className="transition hover:text-gold" href="#contact">お問い合わせ</a>
          </div>
          <a href="mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87" className="btn-gold cta-shine rounded-md px-5 py-2 text-sm font-bold">
            相談する
          </a>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-gold/15">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_480px_at_50%_10%,rgba(201,168,106,.10),transparent_65%)]" />
        <div className="relative mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">NEUTRON — SOFTWARE ENGINEERING</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              企画から運用まで、<br className="hidden md:block" />一人で。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              フルスペクトラムエンジニアが、プロダクトをゼロから形にします。
              設計・実装・インフラ・CI/CD・運用まで、分業の隙間を作らずに。
              医療・ヘルスケア、金融・取引、AI評価など、規制と例外の多い領域が得意です。
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87" className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                開発の相談をする
              </a>
              <a href="#work" className="btn-ghost rounded-md px-8 py-3">実績を見る</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-[11px] tracking-phi text-paper/50">
              {["医療・ヘルスケア", "金融・取引", "AI評価", "規制・監査"].map((t) => (
                <span key={t} className="rounded-full border border-gold/25 px-3 py-1">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      <section className="border-b border-gold/15">
        <div className="mx-auto grid max-w-phi gap-4 px-5 py-14 md:grid-cols-3 md:py-20">
          {[
            { t: "一人で完結", d: "設計から運用まで同じ人が持つ。分業の隙間で落ちる工程がない。" },
            { t: "2週間で触れる形", d: "説明より先に、動くものを出します。判断は週次で残します。" },
            { t: "説明できる設計", d: "失敗した理由まで残す。監査・引き継ぎに耐える形にします。" },
          ].map((v, i) => (
            <Reveal key={v.t} kind={i === 1 ? "gravity" : i === 0 ? "left" : "right"}>
              <div className="h-full rounded-2xl border border-gold/20 bg-card/50 p-7">
                <p className="text-sm font-bold text-gold">{v.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="work" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WORK</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">実績</h2>
            <p className="mt-3 max-w-2xl text-sm text-paper/60">
              いずれも公開デモとソースがあります。合成データのみで、実在の人物・施設・口座は含みません。
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {WORK.map((w, i) => (
              <Reveal key={w.name} kind={i === 1 ? "gravity" : i === 0 ? "left" : "right"}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="float-card flex h-full flex-col rounded-2xl border border-gold/25 bg-card/60 p-6"
                >
                  <span className="text-[11px] tracking-phi text-gold">{w.tag}</span>
                  <h3 className="mt-2 text-xl font-extrabold">{w.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{w.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {w.stack.map((s) => (
                      <span key={s} className="rounded border border-gold/20 px-2 py-0.5 text-[10px] text-paper/60">{s}</span>
                    ))}
                  </div>
                  <span className="mt-5 text-sm font-bold text-gold">{w.label} →</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">SERVICES</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">提供内容</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/60">
              価格は目安です。スコープを確定したうえで、固定の見積もりをお出しします。
            </p>
            <p className="mt-2 text-sm text-paper/60">
              医療・ヘルスケアの開発は
              <a className="text-gold underline underline-offset-4" href="/engineering/healthcare">専用ページ</a>
              をご覧ください。
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.no} kind={i === 1 ? "gravity" : i === 0 ? "left" : "right"}>
                <div className="flex h-full flex-col rounded-2xl border border-gold/25 bg-gradient-to-b from-deep2 to-ink p-7">
                  <span className="text-xs tracking-phi text-gold">{s.no}</span>
                  <h3 className="mt-2 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-1 text-sm text-gold/90">{s.lead}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{s.body}</p>
                  <ul className="mt-4 space-y-1 text-[11px] text-paper/55">
                    {s.meta.map((m) => <li key={m}>・{m}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">PROCESS</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">進め方</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.no} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <span className="text-xs tracking-phi text-gold">{p.no}</span>
                <p className="mt-2 font-bold">{p.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">FAQ</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">よくある質問</h2>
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

      <section id="contact" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">CONTACT</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">相談する</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">
              まずは課題と制約をお聞かせください。2週間で何ができるかを1枚にしてお返しします。
              メールで完結できます（通話が難しい場合もご相談ください）。
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87"
                className="btn-gold cta-shine rounded-md px-8 py-3 font-bold"
              >
                メールで相談する
              </a>
              <a href="https://contra.com/neutron_d0wbklm2/work" target="_blank" rel="noopener noreferrer" className="btn-ghost rounded-md px-8 py-3">
                Contra のプロフィール
              </a>
            </div>
            <p className="mt-5 text-[11px] text-paper/45">
              屋号 Neutron ／ 東京（JST）／ 業務委託 ／ NDA可
            </p>
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto max-w-phi px-5 py-10 text-[11px] text-paper/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Neutron</span>
          <div className="flex gap-5">
            <a className="hover:text-gold" href="/">トップ</a>
            <a className="hover:text-gold" href="/crypto-engine">cryptoEngine</a>
            <a className="hover:text-gold" href="/terms">利用規約</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
