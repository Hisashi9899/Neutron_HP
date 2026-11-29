"use client";

import NeutronLogo from "../../components/NeutronLogo";
import LangSwitch from "../../components/LangSwitch";
import { Reveal, usePhiReveal } from "../../components/Reveal";
import StageComparison from "../../components/StageComparison";

const WORK = [
  {
    name: "memeShift",
    tag: "医療・介護 / シフト作成",
    desc:
      "医療・介護の勤務表自動作成アプリ。看護師長のシフト作成の負担から着想し、某住宅型有料老人ホームの管理職の方に現場で使っていただきながら改善しました。制約で組めないときは、どこが何名足りないかを説明し、修復ルートを提示します。Next.js 14・Laravel・PHPスケジューラ・MySQL・Docker・CI。",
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
      "AI（LLM）の振る舞いを測る評価ツール。版管理したテストケース、明示的な検査、既知の失敗の記録、基準を割ったら止まる自動チェック。OWASP LLM Top 10との対応表つき。",
    stack: ["Python", "CI", "OWASP LLM", "Testing"],
    href: "https://github.com/Hisashi9899/ai-eval-harness",
    label: "リポジトリを見る",
  },
];

const SERVICES = [
  {
    no: "01",
    title: "テスト版パッケージ",
    lead: "2週間で、触れるテスト版を。",
    body:
      "現場視察・ヒアリングのうえ、2週間でテスト版を作ります。実際に触ってもらい、本番システムのイメージ・費用・期間もあわせてお伝えします。導入するかどうかは、それから決めてください。",
    meta: ["2週間", "目安 ¥300,000〜（税別）", "本番の計画・見積もりつき", "交通費・宿泊費は別途"],
  },
  {
    no: "02",
    title: "本番開発パッケージ",
    lead: "テスト版で合意した形を、本番へ。",
    body:
      "テスト版での反応をもとに、本番システムを開発します。権限・監査ログ・バックアップまで整え、現場に定着するまで伴走します。",
    meta: ["1〜3ヶ月", "目安 ¥1,000,000〜（税別）", "長期の運用・改善も可"],
  },
  {
    no: "03",
    title: "月単位の開発支援（短期）",
    lead: "1ヶ月単位で、必要な分だけ。",
    body:
      "設計判断・コードレビュー・難所の実装を、月単位で支援します。1ヶ月からの短期案件向けです。",
    meta: ["月80〜120時間", "目安 ¥800,000〜/月（税別）", "1ヶ月から"],
  },
];

const PROCESS = [
  { no: "01", t: "現場訪問・ヒアリング", d: "業務フロー、例外、スタッフの声、経営の予算を確認します。" },
  { no: "02", t: "テスト版（2週間）", d: "触れる形を作り、実際に使ってもらいます。" },
  { no: "03", t: "本番の計画と見積もり", d: "テスト版への反応と、本番のビジョン・費用・期間を提示します。" },
  { no: "04", t: "本番開発・導入", d: "合意した範囲を本番へ。運用・改善も伴走します。" },
];

const FAQ = [
  {
    q: "契約形態は？",
    a: "業務委託です。時間単位の契約と、成果物単位の契約のどちらも選べます。NDAの締結も可能です。",
  },
  {
    q: "稼働時間は？",
    a: "週20〜30時間を基本に、1〜2案件を並行します。長期の継続を前提としています。",
  },
  {
    q: "テスト版だけでも依頼できますか？",
    a: "はい。2週間のテスト版（目安¥30万〜）だけでも依頼できます。本番に進むかどうかは、テスト版を見てから決められます。",
  },
  {
    q: "遠方でも依頼できますか？",
    a: "はい。全国からご依頼を募集しています。東京を拠点に、首都圏は優先して訪問します。遠方はオンラインを併用しながら進めます。",
  },
  {
    q: "出張費はかかりますか？",
    a: "交通費・宿泊費は依頼企業様のご負担です。実費を事前にお見積りし、開発費とは分けてご提示します。",
  },
  {
    q: "英語は？",
    a: "日本語はネイティブ、英語は読み書きを中心に対応します。資料・チャットは英語で問題ありません。",
  },
  {
    q: "医療・規制領域の経験は？",
    a: "看護師として10年勤務した後、ソフトウェアに移りました。勤務表アプリ memeShift は、某住宅型有料老人ホームの現場で使われながら改善してきたものです。制約・例外・監査証跡が重要な領域を得意としています。",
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
            <a className="transition hover:text-gold" href="#work">実績</a>
            <a className="transition hover:text-gold" href="#contact">お問い合わせ</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="ja" ja="/engineering" en="/engineering/en" />
            </div>
            <a href="mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87" className="btn-gold cta-shine rounded-md px-4 py-2 text-sm font-bold md:px-5">
              相談する
            </a>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-gold/15">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_480px_at_50%_10%,rgba(201,168,106,.10),transparent_65%)]" />
        <div className="relative mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">NEUTRON — SOFTWARE ENGINEERING</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              現場に入り、<br className="hidden md:block" />使われる形まで。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              伴走型・完全オーダーメイドのソフトウェア開発です。医療・介護の現場に伺い、
              業務フロー、スタッフの声、経営の予算と管理まで聞いたうえで、その現場のためだけの形に作ります。
              <span className="whitespace-nowrap">看護師10年</span>、一人のフルスペクトラムエンジニアが設計から運用まで担当します。
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87" className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                開発の相談をする
              </a>
              <a href="#work" className="btn-ghost rounded-md px-8 py-3">実績を見る</a>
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
            { t: "現場から始める", d: "業務フロー、例外、紙の併用。実際の現場を見て、使う人に聞いてから設計します。" },
            { t: "一人で作る", d: "設計から運用まで同じ人が持つ。分業の隙間で落ちる工程がない。" },
            { t: "導入後も直す", d: "使ってみての反応で改善する。納品して終わりにしません。" },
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

      <section id="approach" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">APPROACH</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">伴走型・完全オーダーメイドとは</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/70">
              既製のパッケージを現場に合わせるのではなく、現場そのものを見て、その現場のためだけに作ります。
              だから、導入されたのに使われない、で終わりません。
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              { no: "01", t: "現場に伺う", d: "業務フロー、動線、紙の併用、夜勤や急な欠勤などの例外まで、実際の現場で確認します。" },
              { no: "02", t: "使う人と経営の両方に聞く", d: "スタッフの言葉をそのまま要件にし、経営の予算・管理体制・監査と矛盾しない形に落とします。" },
              { no: "03", t: "完全オーダーメイドで作る", d: "画面も、制約の持ち方も、運用の順序も、その現場に合わせて設計します。" },
              { no: "04", t: "導入後も一緒に直す", d: "実際に使ってもらい、フィードバックで改善します。使われる形になるまで伴走します。" },
            ].map((s) => (
              <div key={s.no} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                <span className="text-xs tracking-phi text-gold">{s.no}</span>
                <p className="mt-2 font-bold">{s.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{s.d}</p>
              </div>
            ))}
          </div>
          <Reveal className="mt-8">
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-6">
              <p className="text-sm font-bold text-gold">世界でも他にない開発スタイル</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/70">
                看護師として10年、現場の制約と感情を知る人間が、フルスペクトラムで設計から運用まで一人で担う。
                この組み合わせが、医療DXを「使われる形」にできる理由です。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="work" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WORK</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">実績</h2>
            <p className="mt-3 max-w-2xl text-sm text-paper/60">
              公開デモはいずれも合成データで、実在の人物・施設・口座は含みません。
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {WORK.map((w, i) => (
              <Reveal key={w.name} kind="fade" delay={i * 0.18}>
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
              価格は目安です。内容を確定したうえで、固定の見積もりをお出しします。
            </p>
            <p className="mt-2 text-sm text-paper/60">
              医療・ヘルスケアの開発は
              <a className="text-gold underline underline-offset-4" href="/engineering/healthcare">専用ページ</a>
              をご覧ください。
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.no} kind="fade" delay={i * 0.18}>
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

      <section id="compare" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">COMPARISON</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">一般的な開発会社との比較</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/60">
              同じ成果物でも、体制と進め方で費用・期間・現場への定着は変わります。
            </p>
          </Reveal>
          <Reveal className="mt-8">
            <StageComparison />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/15">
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
          <Reveal className="mt-6">
            <p className="text-sm leading-relaxed text-paper/60">
              テスト版を見てから、本番に進むかどうかを決められます。テスト版だけでも依頼できます。
            </p>
          </Reveal>
        </div>
      </section>

      <section id="area" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">AREA &amp; TRAVEL</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">全国の現場に伺います</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/70">
              東京を拠点に、首都圏は優先して訪問します。ただし、ご依頼は全国から募集しています。
              場所に関係なく、アナログな業務で疲弊している現場を支えたいからです。
            </p>
          </Reveal>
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
              出張費を分けてご負担いただくのは、案件ごとに条件を公平にするためです。
              開発費に予め含めると、遠方の案件だけが不利になったり、近隣の案件に過剰に乗ったりするため、
              実費としてお見積りします。
            </p>
          </Reveal>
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
              まずは現場の課題と制約をお聞かせください。必要に応じて現場に伺い、2週間で何ができるかを
              1枚にしてお返しします。メールで完結できます（通話が難しい場合もご相談ください）。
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
              屋号 Neutron ／ 東京拠点・全国対応 ／ 業務委託 ／ NDA可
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
