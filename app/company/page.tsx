import type { Metadata } from "next";
import NeutronLogo from "../../components/NeutronLogo";
import LangSwitch from "../../components/LangSwitch";
import Cosmos from "../../components/Cosmos";
import LetterModal from "../../components/LetterModal";

const MAIL =
  "mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87";

const TITLE = "会社概要 | Neutron";
const DESCRIPTION =
  "Neutronは、看護師10年のフルスペクトラムエンジニアによる、医療・介護の伴走型オーダーメイド開発。技術と美学、真理と誠実を大切にしています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, siteName: "Neutron", type: "website", locale: "ja_JP" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export default function CompanyPage() {
  return (
    <main className="overflow-x-clip bg-deep text-paper">
      <nav className="sticky top-0 z-20 border-b border-gold/15 bg-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-phi items-center justify-between px-5 py-3">
          <a href="/" aria-label="Neutron トップ">
            <NeutronLogo size={150} tagline={false} />
          </a>
          <div className="hidden items-center gap-4 text-sm text-paper/70 md:flex">
            <a className="transition hover:text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="text-gold" href="/company">会社概要</a>
            <a className="transition hover:text-gold" href="/contact">お問い合わせ</a>
            <a className="transition hover:text-gold" href="/">トップ</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="ja" ja="/company" en="/engineering/en" />
            </div>
            <a href={MAIL} className="btn-gold cta-shine rounded-md px-4 py-2 text-sm font-bold md:px-5">
              相談する
            </a>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-gold/15">
        <Cosmos />
        <div className="relative z-10 mx-auto max-w-phi px-5 py-20 md:py-24">
          <span className="sec-label">COMPANY</span>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">会社概要</h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-paper/70 md:text-base">
            Neutronは、看護師10年の現場経験×ソフトウェア開発を設計から運用まで1人で完遂することができるフルスペクトラムソフトウェアエンジニアの技術力の掛け合わせによって、医療現場をITの力で再発明し、医療に関わる全ての人の人生を豊かなものにするために存在している会社です。
          </p>
        </div>
      </header>

      <section className="border-b border-gold/15">
        <div className="mx-auto grid max-w-phi gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="mb-2 block sec-label">PHILOSOPHY</span>
            <h2 className="sec-title">技術と美学</h2>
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
            <LetterModal />
          </div>

          <div>
            <span className="mb-2 block sec-label">COMPANY</span>
            <h2 className="sec-title">会社情報</h2>
            <table className="mt-5 w-full text-sm">
              <tbody className="[&_td]:border-b [&_td]:border-gold/15 [&_td]:py-3">
                <tr><td className="w-28 text-paper/50">会社名</td><td className="font-bold">Neutron</td></tr>
                <tr><td className="text-paper/50">所在地</td><td>設立後記載</td></tr>
                <tr><td className="text-paper/50">代表者</td><td>青木　常</td></tr>
                <tr><td className="text-paper/50">設立</td><td>2027年予定</td></tr>
                <tr>
                  <td className="text-paper/50">事業</td>
                  <td>
                    医療系専門ソフトウェア受託開発（伴走型・完全オーダーメイド）
                    <br />
                    <a href="/products" className="font-bold text-gold underline underline-offset-4">一般ユーザー向けソフトウェア開発事業 →</a>
                  </td>
                </tr>
                <tr><td className="text-paper/50">対応</td><td>東京拠点・全国（現場訪問）</td></tr>
                <tr>
                  <td className="text-paper/50">製品</td>
                  <td>
                    医療従事者向け勤務表自動作成アプリケーション「<a href="https://hisashi9899.github.io/memeShift-portfolio/login/" target="_blank" rel="noopener noreferrer" className="font-bold text-gold underline underline-offset-4">memeShift →</a>」
                    <br />
                    一般ユーザー向け住まい・エリア意思決定支援アプリ「<a href="https://mugen-app.click/" target="_blank" rel="noopener noreferrer" className="font-bold text-gold underline underline-offset-4">CoCo-syo! →</a>」
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="mt-8 rounded-2xl border border-gold/25 bg-card/50 p-6">
              <p className="text-sm font-bold text-gold">Neutronという名前</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">
                「Neutron Star」＝中性子星。太陽の数倍の質量を半径10kmほどに押し込めた、
                物理法則がぎりぎり成立する天体です。密度・真理・美。その在り方を、私たちの仕事の基準にしています。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto flex max-w-phi flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
          <p className="text-sm leading-relaxed text-paper/70">
            開発のご相談は、お問い合わせから。まずは現場の課題と制約をお聞かせください。
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/engineering" className="btn-ghost rounded-md px-6 py-3 text-sm">医療系専門ソフトウェア開発を見る</a>
            <a href={MAIL} className="btn-gold cta-shine rounded-md px-6 py-3 text-sm font-bold">相談する</a>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-phi px-5 py-10 text-[11px] text-paper/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Neutron</span>
          <div className="flex gap-5">
            <a className="hover:text-gold" href="/">トップ</a>
            <a className="hover:text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="hover:text-gold" href="/products">一般ユーザー向けソフトウェア開発</a>
            <a className="hover:text-gold" href="/contact">お問い合わせ</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
