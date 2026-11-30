"use client";

import NeutronLogo from "../../components/NeutronLogo";
import LangSwitch from "../../components/LangSwitch";
import Cosmos from "../../components/Cosmos";
import { Reveal, usePhiReveal } from "../../components/Reveal";
import StructureDiagram from "../../components/StructureDiagram";
import RequirementDrift from "../../components/RequirementDrift";
import StageComparison from "../../components/StageComparison";

const MAIL =
  "mailto:neutron.aoki@gmail.com?subject=%E5%8C%BB%E7%99%82SaaS%E3%81%AE%E9%96%8B%E7%99%BA%E7%9B%B8%E8%AB%87";

const CAPABILITIES = [
  {
    t: "予約・受付・問い合わせ",
    d: "電話前提の導線を、Webと自動化で置き換えます。変更・キャンセル・問い合わせを、現場の負担なく回す形に。",
  },
  {
    t: "シフト・勤務管理",
    d: "制約で組めないとき、どこが何名足りないかを説明し、修復ルートを提示します。夜勤・明け・連続勤務を前提に。",
  },
  {
    t: "記録・連携・集計",
    d: "入力の負荷を下げ、あとから監査できる形で残します。手作業の突合と転記を減らします。",
  },
  {
    t: "AIの評価・導入",
    d: "誤案内・情報漏洩・危険な操作を、リリース前に測る仕組みを用意します。根拠と再現性のある評価です。",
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
    q: "契約形態は？",
    a: "業務委託です。時間単位の契約と、成果物単位の契約のどちらも選べます。NDAの締結も可能です。",
  },
  {
    q: "テスト版だけでも依頼できますか？",
    a: "はい。2週間のテスト版（目安¥30万〜）だけでも依頼できます。本番に進むかどうかは、テスト版を見てから決められます。",
  },
  {
    q: "医療・介護以外も相談できますか？",
    a: "基本は医療・介護・ヘルスケア領域です。業務系やAI評価など、近い領域であればご相談ください。",
  },
  {
    q: "電子カルテとの連携は可能ですか？",
    a: "ベンダーの公開API・CSV・帳票など、接続可能な経路を前提に設計します。まずは読み取りから始め、書き込みは権限と監査を確認してからにします。",
  },
  {
    q: "レセプト（診療報酬請求）は扱えますか？",
    a: "請求そのものは専門ベンダーの領域です。周辺の突合・確認・集計など、手作業を減らす部分から支援します。",
  },
  {
    q: "患者データの扱いは？",
    a: "初期フェーズでは実患者データを扱わず、合成データで検証します。本番接続は先方の管理下で、最小権限と監査ログを前提にします。",
  },
  {
    q: "遠方でも依頼できますか？",
    a: "はい。全国からご依頼を募集しています。東京を拠点に、首都圏は優先して訪問します。遠方はオンラインを併用しながら進めます。",
  },
  {
    q: "交通費・宿泊費はかかりますか？",
    a: "交通費・宿泊費は依頼企業様のご負担です。実費を事前にお見積りし、開発費とは分けてご提示します。",
  },
  {
    q: "医療機器プログラムの規制対応は？",
    a: "該当するかどうかの一次整理はできますが、薬事申請の代行は行いません。必要な場合は専門のコンサルタントと連携する前提で進めます。",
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
          <div className="hidden items-center gap-6 text-sm text-paper/70 md:flex">
            <a className="text-gold" href="/engineering">医療ソフト開発</a>
            <a className="transition hover:text-gold" href="#work">実績</a>
            <a className="transition hover:text-gold" href="#contact">お問い合わせ</a>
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
            <span className="text-sm tracking-phi text-gold">FOR HEALTHCARE / MEDICAL &amp; CARE</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              医療の現場を、<br />知っている開発者。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              <span className="whitespace-nowrap">看護師として10年</span>。いまは一人のフルスペクトラムエンジニアとして、医療・介護の現場に伺い、
              業務フロー、スタッフの声、経営の予算と管理まで聞いたうえで、その現場のためだけの
              ソフトウェアを作ります。医療機関だけでなく、医療SaaS・ヘルスケアベンダーの開発も。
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
            { t: "現場が使えないは、設計の問題", d: "要件を写すだけでは、現場は回りません。入力の順序、例外の逃げ道、監査の残し方まで設計します。" },
            { t: "制約を前提にする", d: "夜勤、明け、連続勤務、資格、人員配置。制約を後から足すのではなく、最初からモデルに入れます。" },
            { t: "説明できる形で残す", d: "なぜその結果になったかを、画面とログの両方で説明できるようにします。" },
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
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">伴走型・完全オーダーメイド</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/70">
              パッケージを現場に合わせるのではなく、現場そのものを見て、その現場のためだけに作ります。
              医療DXが「導入されたのに使われない」で終わらない理由が、ここにあります。
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { no: "01", t: "現場に伺う", d: "業務フロー、動線、紙の併用、夜勤や急な欠勤などの例外まで、実際の現場で確認します。" },
              { no: "02", t: "使う人と経営の両方に聞く", d: "スタッフの言葉をそのまま要件にし、経営の予算・管理体制・監査と矛盾しない形に落とします。" },
              { no: "03", t: "導入後も一緒に直す", d: "実際に使ってもらい、フィードバックで改善します。その現場で最も使いやすい形になるまで。" },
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
                看護師として10年、現場の制約と感情を知る人間が、企画・設計・実装・インフラ・運用まで
                一人で担う。この組み合わせが、医療DXを「使われる形」にできる理由です。
                分業では、現場の言葉が工程ごとに薄まります。一人なら、そのまま届きます。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="why" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WHY NEUTRON</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
              外注先を一社増やすのではなく、<br className="hidden md:block" />責任者を一人にする。
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/70">
              医療DXの失敗は、技術よりも「現場とのズレ」と「分業の隙間」で起きます。
              Neutron は、看護10年の現場感覚と、設計から運用までの一人責任で、その2つを同時に減らします。
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { t: "コスト", d: "分業の人数分、管理・調整・品質保証のコストが乗ります。一人なら、その層がありません。" },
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
                { n: "01", t: "例外が仕様に載らない", d: "夜勤、代理入力、紙の併用。現場の例外が要件から抜け、導入後に「使えない」となります。" },
                { n: "02", t: "翻訳者を通すうちに要件が劣化", d: "現場 → PM → エンジニアの間に、意図が削られていきます。" },
                { n: "03", t: "ベンダー分業で連携が詰まる", d: "予約・カルテ・請求が別ベンダー。連携部分が誰の責任でもなくなり、そこで止まります。" },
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
                <li>・2週間で触れる形を出し、現場の反応で直す</li>
                <li>・設計から運用まで一人で持つため、連携の隙間がない</li>
                <li>・監査ログ・権限・説明可能性を、最初から設計に入れる</li>
                <li>・設計判断と手順を文書化し、属人化を避けて納品する</li>
              </ul>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-paper/60">
              一方で、次のような場合は一人が最適ではありません。
              24時間365日の大規模運用を即時必要とする、複数ベンダーの契約が固定されている、
              数十人月の一括開発。その場合は、協力会社との連携や段階分割をご提案します。
            </p>
          </Reveal>
        </div>
      </section>

      <section id="structure" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">STRUCTURE</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
              外注費が膨らむ理由は、<br className="hidden md:block" />技術ではなく「層」にあります。
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/70">
              日本の受託開発では、元請け → 下請け → 再下請けと層が重なります。
              層ごとに管理費と利益が乗り、要件は言い換えられ、変更は承認の往復になります。
              これは特定の会社の問題ではなく、構造の性質です。
            </p>
            <p className="mt-5 text-base font-extrabold text-gold md:text-lg">
              同じ予算でも、実装に届くのは約半分。変更は層を往復して数週間。
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <StructureDiagram />
            <p className="mt-3 text-[11px] leading-relaxed text-paper/45">
              ※ 割合は構造を示すための例です。実際の水準は契約・規模・工程により異なります。
              各層で管理費・利益・再委託費が乗るため、実装に届く金額は小さくなります。
            </p>
          </Reveal>

          <Reveal className="mt-12">
            <h3 className="text-xl font-extrabold md:text-2xl">層が増えると、何が起きるか</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                {
                  n: "01",
                  t: "コストの積み上げ",
                  d: "各層が管理費と利益を乗せます。同じ成果物でも、層の数だけ価格が上がります。",
                },
                {
                  n: "02",
                  t: "要件の劣化",
                  d: "現場の言葉が、層ごとに仕様書へ言い換えられます。例外やニュアンスが削られ、導入後に「違う」となります。",
                },
                {
                  n: "03",
                  t: "変更の遅さ",
                  d: "変更は層を往復します。見積 → 承認 → 再委託 → 実装で、小さな変更に数週間かかります。",
                },
                {
                  n: "04",
                  t: "期間の長期化",
                  d: "各層のキックオフ、レビュー、結合テストが直列に並びます。待ち時間が工程に埋め込まれます。",
                },
                {
                  n: "05",
                  t: "責任の空白",
                  d: "予約・カルテ・請求が別ベンダーだと、連携部分が誰の担当でもなくなります。そこで止まります。",
                },
                {
                  n: "06",
                  t: "改善の停止",
                  d: "変更が高く遅いので、現場が改善を諦めます。使われないシステムが残ります。",
                },
              ].map((c) => (
                <div key={c.n} className="rounded-2xl border border-gold/20 bg-card/50 p-6">
                  <span className="text-xs tracking-phi text-gold">{c.n}</span>
                  <p className="mt-2 font-bold">{c.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/60">{c.d}</p>
                </div>
              ))}
            </div>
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
              ただし、多重下請けは大規模・長期・複数社の調整では合理的な仕組みです。
              問題は、小〜中規模の医療DXにその構造をそのまま持ち込むと、
              管理のオーバーヘッドが成果物より大きくなることです。
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WHAT WE BUILD</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">できること</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CAPABILITIES.map((c) => (
              <div key={c.t} className="rounded-2xl border border-gold/20 bg-card/50 p-7">
                <p className="font-bold">{c.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WORK</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">医療・規制領域の実績</h2>
          </Reveal>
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
                  デモを見る →
                </a>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/70">
                看護師長のシフト作成の負担から着想した、医療・介護の勤務表自動作成アプリ。
                制約で組めないときは、どこが何名足りないかを説明し、修復ルートを提示します。
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-4">
                {[
                  { n: "01", t: "現場の課題", d: "看護師長が毎日シフト作成に悩んでいた" },
                  { n: "02", t: "テスト版", d: "制約の説明と修復ルートを実装" },
                  { n: "03", t: "現場で運用", d: "某住宅型有料老人ホームの管理職が使用" },
                  { n: "04", t: "改善", d: "フィードバックでその現場の最適な形に" },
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
            <a
              href="https://github.com/Hisashi9899/ai-eval-harness"
              target="_blank"
              rel="noopener noreferrer"
              className="float-card flex flex-col justify-between gap-3 rounded-2xl border border-gold/25 bg-card/60 p-6 md:flex-row md:items-center"
            >
              <div>
                <span className="text-[11px] tracking-phi text-gold">AI評価 / 監査可能性</span>
                <h3 className="mt-1 text-lg font-extrabold">ai-eval-harness</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper/65">
                  医療向けAIの誤案内・情報漏洩・危険な操作を、リリース前に測る評価ツール。
                  版管理したテストケース、明示的な検査、基準を割ったら止まる自動チェック。
                </p>
              </div>
              <span className="shrink-0 text-sm font-bold text-gold">リポジトリを見る →</span>
            </a>
          </Reveal>
        </div>
      </section>

      <section id="packages" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">PACKAGES</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">テスト版から、本番へ。</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/60">
              まず2週間のテスト版で、現場に触ってもらう。導入するかどうかは、それから決めてください。
            </p>
          </Reveal>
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
          <Reveal className="mt-6">
            <p className="text-sm leading-relaxed text-paper/60">
              テスト版を見てから、本番に進むかどうかを決められます。テスト版だけでも依頼できます。
            </p>
          </Reveal>
        </div>
      </section>

      <section id="area" className="border-b border-gold/15">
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
              実費を事前にお見積りし、開発費とは分けてご提示します。
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-20">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">DATA &amp; COMPLIANCE</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">データの扱い</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-paper/70">
              <li>・初期フェーズでは実患者データを扱わず、テスト用のデータ（合成データ）で検証します。</li>
              <li>・本番接続は先方の管理下で行い、最小権限と監査ログを前提にします。</li>
              <li>・NDAの締結、アクセス範囲の文書化、作業環境の分離を行います。</li>
              <li>・公開している実績には、実在の人物・施設・患者データを含みません。</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-gold/15 bg-ink/40">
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

      <section id="contact" className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">CONTACT</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">医療・ヘルスケアの開発相談</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">
              まずは現状の業務フローと制約をお聞かせください。2週間で何を検証できるかを1枚にしてお返しします。
              メールで完結できます。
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
            <a className="hover:text-gold" href="/engineering">開発受託</a>
            <a className="hover:text-gold" href="/engineering/en">English</a>
            <a className="hover:text-gold" href="/">トップ</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
