"use client";
import { useEffect, useState } from "react";
import NeutronLogo from "../components/NeutronLogo";
import LangSwitch from "../components/LangSwitch";
import { Reveal, usePhiReveal } from "../components/Reveal";

const MAIL =
  "mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87";

export default function GatePage() {
  usePhiReveal();
  const [letterOpen, setLetterOpen] = useState(false);
  useEffect(() => {
    if (!letterOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLetterOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [letterOpen]);
  return (
    <main className="overflow-x-clip bg-deep text-paper">
      {/* NAV */}
      <nav className="sticky top-0 z-20 border-b border-gold/15 bg-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-phi items-center justify-between px-5 py-3">
          <a href="/" aria-label="Neutron トップ"><NeutronLogo size={150} tagline={false} /></a>
          <div className="hidden items-center gap-7 text-sm text-paper/70 md:flex">
            <a className="text-gold" href="/engineering">開発受託</a>
            <a className="transition hover:text-gold" href="#approach">進め方</a>
            <a className="transition hover:text-gold" href="#memeshift">実績</a>
            <a className="transition hover:text-gold" href="#company">会社概要</a>
            <a className="transition hover:text-gold" href="#contact">お問い合わせ</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="ja" ja="/" en="/engineering/en" />
            </div>
            <a href={MAIL} className="btn-gold cta-shine rounded-md px-4 py-2 text-sm font-bold md:px-5">
              開発の相談
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative overflow-hidden border-b border-gold/15">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_480px_at_50%_0%,rgba(201,168,106,.10),transparent_65%)]" />
        <div className="relative mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <NeutronLogo size={240} tagline={false} />
            <p className="mt-10 text-sm tracking-phi text-gold">NEUTRON — SOFTWARE ENGINEERING</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              医療の現場から、<br />使われるソフトをつくる。
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              <span className="whitespace-nowrap">看護師として10年</span>。いまは一人のフルスペクトラムエンジニアとして、医療・介護の現場に伺い、
              業務フロー、スタッフの声、経営の予算と管理まで聞いたうえで、その現場のためだけの
              ソフトウェアを作ります。伴走型・完全オーダーメイドです。
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={MAIL} className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                開発の相談をする
              </a>
              <a href="#memeshift" className="btn-ghost rounded-md px-8 py-3">実績を見る</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-[11px] tracking-phi text-paper/50">
              {["テスト版から", "伴走型", "完全オーダーメイド", "全国対応"].map((t) => (
                <span key={t} className="rounded-full border border-gold/25 px-3 py-1">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      {/* APPROACH */}
      <section id="approach" className="border-t border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="mb-2 block text-sm tracking-phi text-gold">APPROACH</span>
            <h2 className="text-2xl font-extrabold md:text-3xl">
              現場に入り、一緒に決めて、<br />使われる形まで。
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/65">
              完成したものを見せるのではなく、現場から始めます。業務フロー、紙の併用、例外、
              スタッフの言葉、経営の予算と管理。すべてを聞いたうえで、その現場のためだけの形に作ります。
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              { no: "01", t: "現場に伺う", d: "動線・紙・例外・夜勤まで、実際の業務を見せてもらいます。" },
              { no: "02", t: "スタッフと話す", d: "使う人の言葉を、そのまま要件にします。" },
              { no: "03", t: "経営と合わせる", d: "予算・管理体制・監査に無理のない形に落とします。" },
              { no: "04", t: "導入後も直す", d: "使ってみての反応で、その現場の最適解に寄せます。" },
            ].map((v, i) => (
              <Reveal key={v.no} kind="fade" delay={i * 0.15}>
                <div className="h-full rounded-2xl border border-gold/20 bg-card/50 p-6">
                  <span className="text-xs tracking-phi text-gold">{v.no}</span>
                  <p className="mt-2 font-bold">{v.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/60">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <p className="text-sm font-bold text-gold">
              まずは2週間のテスト版。触ってもらってから、本番に進むか決められます。
            </p>
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/engineering" className="btn-ghost rounded-md px-7 py-3 text-sm">
              開発受託の全体像 →
            </a>
            <a href="/engineering/healthcare" className="btn-ghost rounded-md px-7 py-3 text-sm">
              医療・ヘルスケアの開発 →
            </a>
          </div>
        </div>
      </section>

      {/* CASE */}
      <section id="memeshift" className="border-t border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="mb-2 block text-sm tracking-phi text-gold">CASE — memeShift</span>
            <h2 className="text-2xl font-extrabold md:text-3xl">原点は、看護師長の苦悩だった。</h2>
          </Reveal>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <Reveal kind="left">
              <div className="space-y-4 text-sm leading-relaxed text-paper/70">
                <p>
                  看護師として働いていた頃、毎日のようにシフト作成に悩む看護師長を間近で見ていました。
                  制約が重なり、組み替えが終わらない。それが当たり前になっていました。
                </p>
                <p>
                  その経験が、勤務表の自動作成アプリ「memeShift」の出発点です。
                  制約で組めないときは、どこが何名足りないかを説明し、修復ルートを提示します。
                </p>
                <p>
                  開発後は、某住宅型有料老人ホームの管理職の方に実際の現場で使っていただき、
                  フィードバックを受けて修正を重ね、その現場で最も使いやすい形に仕上げました。
                </p>
              </div>
            </Reveal>
            <Reveal kind="right">
              <div className="rounded-2xl border border-gold/25 bg-gradient-to-b from-deep2 to-ink p-6">
                <p className="text-xs tracking-phi text-gold">現場での流れ</p>
                <ol className="mt-5 space-y-4">
                  {[
                    { n: "01", t: "現場の課題", d: "看護師長のシフト作成の負担" },
                    { n: "02", t: "テスト版と対話", d: "制約の説明と修復ルートを実装" },
                    { n: "03", t: "現場で運用", d: "管理職の方が実際に使用" },
                    { n: "04", t: "改善", d: "フィードバックで最適な形に" },
                  ].map((s) => (
                    <li key={s.n} className="flex gap-4">
                      <span className="text-xs tracking-phi text-gold">{s.n}</span>
                      <div>
                        <p className="text-sm font-bold">{s.t}</p>
                        <p className="mt-0.5 text-[12px] text-paper/55">{s.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <a
                  href="https://hisashi9899.github.io/memeShift-portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-sm font-bold text-gold"
                >
                  memeShift のデモを見る →
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-8">
            <p className="text-sm leading-relaxed text-paper/55">
              この「現場で使ってもらい、直し続ける」進め方が、医療DXを成功させる唯一の最適解だと
              考えています。それを一人で完結できるのが Neutron です。
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="border-t border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-12 md:py-16">
          <Reveal>
            <span className="mb-4 block text-sm tracking-phi text-gold">PRODUCTS</span>
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-gold/20 bg-card/40 p-6 md:flex-row md:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-extrabold">cryptoEngine</h3>
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-0.5 text-[10px] font-bold text-amber-200">
                    提供停止中
                  </span>
                </div>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60">
                  暗号資産の自動売買エンジン。取引所側のセキュリティ事案を受け、新規の提供を停止しています。
                  再開時期は未定です。
                </p>
              </div>
              <a href="/crypto-engine" className="shrink-0 text-sm font-bold text-gold">
                詳細を見る →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PHILOSOPHY + COMPANY */}
      <section id="philosophy" className="border-t border-gold/15">
        <div className="mx-auto grid max-w-phi gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <Reveal kind="left">
            <span className="mb-2 block text-sm tracking-phi text-gold">PHILOSOPHY</span>
            <h2 className="text-2xl font-extrabold">技術と美学</h2>
            <ul className="mt-5 space-y-5 text-sm text-paper/70">
              <li><b className="text-gold">技術力</b> — CEO/CTO/フルスペクトラムエンジニア</li>
              <li>
                <b className="text-gold">フルスペクトラムエンジニアとは・・・</b>
                <p className="mt-1">複数の専門家が必要な領域を、一人でゼロから創り上げる最上位の開発者。企画・設計・UI/UX・フロント・バックエンド・インフラ・運用まで、プロダクトの全工程を“純度100%の構造”として生成する。Neutron の代表は、この全領域を一人で完遂できる圧倒的な開発力を持っています。</p>
              </li>
              <li>
                <b className="text-gold">純度</b>
                <p className="mt-1">無駄なものは一切排除することで、最高品質・手に取りやすい価格・純度100%のプロダクトを提供。</p>
              </li>
              <li>
                <b className="text-gold">美学・圧倒的情熱</b>
                <p className="mt-1">自身の美学を実現するために、一切の妥協はせず、代表である私自身が本当に納得のいくプロダクトを創り上げます。そして、創って終わりではなく、創ってからが始まりだと考えており、グロースさせ続けていきます。</p>
              </li>
              <li>
                <b className="text-gold">真理・誠実</b>
                <p className="mt-1">幻想やビジネストークではなく、真理や構造を偽りなく伝えます。それこそが、本当の誠実さだと考えるからです。例）「絶対に儲かる」とは言わない。</p>
              </li>
            </ul>
            <button onClick={() => setLetterOpen(true)} className="mt-6 inline-block text-sm font-bold text-gold underline underline-offset-4 transition hover:translate-x-1">
              代表からの言葉 →
            </button>
          </Reveal>
          <Reveal kind="right" id="company">
            <span className="mb-2 block text-sm tracking-phi text-gold">COMPANY</span>
            <h2 className="text-2xl font-extrabold">会社概要</h2>
            <table className="mt-5 w-full text-sm">
              <tbody className="[&_td]:border-b [&_td]:border-gold/15 [&_td]:py-3">
                <tr><td className="w-28 text-paper/50">会社名</td><td className="font-bold">Neutron</td></tr>
                <tr><td className="text-paper/50">所在地</td><td>設立後記載</td></tr>
                <tr><td className="text-paper/50">代表者</td><td>青木　常</td></tr>
                <tr><td className="text-paper/50">設立</td><td>2026年予定</td></tr>
                <tr><td className="text-paper/50">事業</td><td>ソフトウェア受託開発（伴走型・完全オーダーメイド）</td></tr>
                <tr><td className="text-paper/50">対応</td><td>東京拠点・全国（現場訪問）</td></tr>
                <tr><td className="text-paper/50">製品</td><td>自動売買エンジン「<a href="/crypto-engine" className="font-bold text-gold underline underline-offset-4">cryptoEngine →</a>」（提供停止中）</td></tr>
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal className="mx-auto max-w-xl text-center">
            <span className="mb-2 block text-sm tracking-phi text-gold">CONTACT</span>
            <h2 className="text-2xl font-extrabold">お問い合わせ</h2>
            <p className="mt-3 text-sm text-paper/60">
              開発のご相談はこちらから。まずは現場の課題と制約をお聞かせください。
              初回はメールで完結します。返信先は neutron.aoki@gmail.com です。
            </p>
            <p className="mt-2 text-sm"><a href="mailto:neutron.aoki@gmail.com" className="font-bold text-gold underline underline-offset-4">neutron.aoki@gmail.com に直接メールする</a></p>
            <form action="mailto:neutron.aoki@gmail.com?subject=%E3%80%90Neutron%E3%80%91%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B" method="post" encType="text/plain" className="mt-8 grid gap-3 text-left">
              <label className="text-xs tracking-widest text-gold">お名前</label>
              <input name="name" required placeholder="山田 太郎" className="rounded-lg border border-gold/25 bg-deep p-3 text-base md:text-sm" />
              <label className="text-xs tracking-widest text-gold">メールアドレス</label>
              <input name="email" type="email" required placeholder="you@example.com" className="rounded-lg border border-gold/25 bg-deep p-3 text-base md:text-sm" />
              <label className="text-xs tracking-widest text-gold">内容</label>
              <textarea name="msg" rows={4} placeholder="ご用件を記入ください" className="rounded-lg border border-gold/25 bg-deep p-3 text-base md:text-sm" />
              <button className="btn-gold cta-shine rounded-md py-3 font-bold" type="submit">送信する</button>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-gold/15 py-10">
        <div className="mx-auto flex max-w-phi flex-col items-center gap-4 px-5 text-xs text-paper/50 md:flex-row md:justify-between">
          <span>© 2026 Neutron — Density × Truth × Beauty.</span>
          <div className="flex gap-5">
            <a className="hover:text-gold" href="/engineering">開発受託</a>
            <a className="hover:text-gold" href="/engineering/healthcare">医療・ヘルスケア</a>
            <a className="hover:text-gold" href="/engineering/en">English</a>
          </div>
        </div>
      </footer>

      {/* 代表からの手紙モーダル */}
      {letterOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLetterOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="代表からの言葉"
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gold/60 bg-deep p-8 text-paper shadow-[0_0_80px_rgba(201,168,106,.25)] md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLetterOpen(false)}
              aria-label="閉じる"
              className="absolute right-4 top-4 rounded-full border border-gold/40 px-2.5 py-0.5 text-gold/70 transition hover:border-gold hover:text-gold"
            >
              ×
            </button>
            <div className="flex justify-center"><NeutronLogo size={150} /></div>
            <h3 className="mt-2 text-center text-lg font-bold tracking-[0.3em] text-gold">代表からの言葉</h3>
            <div
              className="mt-5 space-y-0 text-sm text-paper/85"
              style={{
                lineHeight: "32px",
                backgroundImage: "repeating-linear-gradient(transparent 0 31px, rgba(201,168,106,.28) 31px 32px)",
              }}
            >
              <p>Neutron代表の青木です。</p>
              <p>
                この「Neutron」という名前は、「Neutron Star」日本語で「中性子星」に由来しています。
                理由は、私の宿命と運命にとてもよく似ているからです。
              </p>
              <p>
                中性子星を簡単に説明しますと、太陽の数倍の質量を、半径10~12kmの球体に押し潰した天体であり、
                その質量は角砂糖1個程の大きさで数億トンの質量と計算されています。
                ブラックホールの一歩手前の存在であり、物理法則がギリギリ成立している限界領域であり、
                ハイペロン物質やストレンジクォークマターなど「地球では絶対に作ることが出来ない物質」が理論上、
                自然に存在し得る、「宇宙で最も奇妙で、最も極端な物質の状態が存在する場所」といわれています。
              </p>
              <p>
                そして、中性子星は「孤独な星」と呼ばれています。
                理由には様々な諸説がありますが、中性子星が生まれる際に超新星爆発が起こるため、
                周囲の物質をほぼ全て吹き飛ばしてしまうことや重力が強すぎることで、
                近づき過ぎると、星が引き裂かれてしまうことが理由とされています。
              </p>
              <p>
                中性子星の話が少し長くなってしまいましたが、宇宙と人間である私に一体何の関係があるのかと
                不思議に思われるかもしれません。しかし、これは断言できますが、宇宙と人間は大いに関係があります。
                宇宙も世界も、そして世界で生きる私たち人間も全て物理法則というメロディの上に存在しているのですから。
              </p>
              <p>
                私はサヴァン症候群的、ADHD的、2Eギフテッド的の3つの思考特性を同時に抱える脳を持ちながら、
                それらを自力でコントロールして、日常生活を送ることができているという特異体質です。
                これはQEEG(定量的脳波検査)と精神医学の検査・診断という科学的な根拠に基づく事実です。
                それだけ聞くと、特別な才能のように感じるかもしれませんが、当人である私が見ている景色は永遠の孤独と絶望です。
              </p>
              <p>
                人よりも多くのものが見え、人よりも多くのことを感じ、故に人よりも多くのことを思考してしまう。
                これは止めたいと思っても止められるものではなく、何をしてもこの宿命から逃れることはできません。
              </p>
              <p>
                そして、自分の見えているものは、ほとんどの人には全く理解されません。
                どんなに声を枯らして叫び続けても私が見ている世界の本質は誰にも届きませんでした。
              </p>
              <p>
                あなたは、毎日、毎時間、毎分、毎秒永遠の孤独と絶望を抱え続けながら生きたことはありますか？
                私は、何度、このまま一生眠っていたいと考えたかわかりません。
              </p>
              <p>
                しかし、中性子星でしか生まれない物質があるように、私だけが生み出せるものがあるのではないかと考えました。
                私が見えている真理を、私の美学で表現したいし、するべきだと考え、私はNeutronを設立することにしました。
              </p>
              <p>
                私が見ている宇宙・世界の真理から生み出される、Neutronのプロダクトがお手に取って頂いた方の
                有限で不可逆的な「人生」という名の時間を少しでも豊かなものにできたのなら、これほど幸せなことはありません。
              </p>
            </div>
            <div className="mt-6 text-right">
              <p className="text-[11px] tracking-[0.25em] text-paper/60">Neutron CEO / CTO / Full-Spectrum Engineer</p>
              <p className="mt-1 font-script text-4xl text-gold drop-shadow-[0_0_12px_rgba(201,168,106,.45)]">Hisashi Aoki</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
