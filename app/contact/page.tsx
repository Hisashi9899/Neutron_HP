import type { Metadata } from "next";
import NeutronLogo from "../../components/NeutronLogo";
import LangSwitch from "../../components/LangSwitch";
import Cosmos from "../../components/Cosmos";

const MAIL =
  "mailto:neutron.aoki@gmail.com?subject=%E9%96%8B%E7%99%BA%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87";

const TITLE = "お問い合わせ | Neutron";
const DESCRIPTION =
  "開発のご相談はこちらから。医療・介護の現場の課題と制約をお聞かせください。初回はメールで完結します。東京拠点・全国対応。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, siteName: "Neutron", type: "website", locale: "ja_JP" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <main className="overflow-x-clip bg-deep text-paper">
      <nav className="sticky top-0 z-20 border-b border-gold/15 bg-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-phi items-center justify-between px-5 py-3">
          <a href="/" aria-label="Neutron トップ">
            <NeutronLogo size={150} tagline={false} />
          </a>
          <div className="hidden items-center gap-4 text-sm text-paper/70 md:flex">
            <a className="transition hover:text-gold" href="/engineering">医療系専門ソフトウェア開発</a>
            <a className="transition hover:text-gold" href="/company">会社概要</a>
            <a className="text-gold" href="/contact">お問い合わせ</a>
            <a className="transition hover:text-gold" href="/">トップ</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="ja" ja="/contact" en="/engineering/en" />
            </div>
            <a href={MAIL} className="btn-gold cta-shine rounded-md px-4 py-2 text-sm font-bold md:px-5">
              メールする
            </a>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-gold/15">
        <Cosmos />
        <div className="relative z-10 mx-auto max-w-phi px-5 py-20 md:py-24">
          <span className="sec-label">CONTACT</span>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">お問い合わせ</h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-paper/70 md:text-base">
            開発のご相談はこちらから。作成して欲しいものが具体的に決まっていなくても一切問題ありません。現場で悩んでいることや解決したいことをありのままお伝えください。あなたの悩みに伴走して一緒に解決方法を導き出します。まずは、メールでご相談下さい。
          </p>
        </div>
      </header>

      <section className="border-b border-gold/15">
        <div className="mx-auto grid max-w-phi gap-10 px-5 py-16 md:grid-cols-[1fr_1.1fr] md:py-20">
          <div>
            <span className="mb-2 block sec-label">DIRECT</span>
            <h2 className="sec-title">メールで相談する</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              件名は「開発のご相談」で構いません。現場の状況、困っていること、予算の目安を
              簡単に書いていただければ十分です。
            </p>
            <a
              href={MAIL}
              className="mt-6 inline-block text-sm font-bold text-gold underline underline-offset-4"
            >
              neutron.aoki@gmail.com
            </a>

            <div className="mt-8 rounded-2xl border border-gold/20 bg-card/40 p-5 text-sm leading-relaxed text-paper/65">
              <p className="font-bold text-gold">はじめてのご相談でお伝えいただきたいこと</p>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li>・現場の業務と、いま困っていること</li>
                <li>・使う人の人数と、管理者の体制</li>
                <li>・予算と時期の目安（決まっていなくても大丈夫です）</li>
                <li>・遠方の場合、訪問の可否</li>
              </ul>
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-paper/40">
              屋号 Neutron ／ 東京拠点・全国対応 ／ 業務委託 ／ NDA可
            </p>
          </div>

          <div className="rounded-2xl border border-gold/25 bg-card/40 p-6 md:p-8">
            <span className="mb-2 block sec-label">FORM</span>
            <h2 className="text-xl font-extrabold">フォームから送る</h2>
            <p className="mt-2 text-[12px] text-paper/50">
              送信するとメールソフトが開きます。
            </p>
            <form
              action={MAIL}
              method="post"
              encType="text/plain"
              className="mt-6 grid gap-3 text-left"
            >
              <label className="text-xs tracking-widest text-gold">お名前</label>
              <input name="name" required placeholder="山田 太郎" className="rounded-lg border border-gold/25 bg-deep p-3 text-base md:text-sm" />
              <label className="text-xs tracking-widest text-gold">メールアドレス</label>
              <input name="email" type="email" required placeholder="you@example.com" className="rounded-lg border border-gold/25 bg-deep p-3 text-base md:text-sm" />
              <label className="text-xs tracking-widest text-gold">内容</label>
              <textarea name="msg" rows={6} placeholder="ご用件を記入ください" className="rounded-lg border border-gold/25 bg-deep p-3 text-base md:text-sm" />
              <button className="btn-gold cta-shine rounded-md py-3 font-bold" type="submit">送信する</button>
            </form>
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
            <a className="hover:text-gold" href="/company">会社概要</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
