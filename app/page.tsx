"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Cosmos from "../components/Cosmos";
import HeroSignature from "../components/HeroSignature";
import LangSwitch from "../components/LangSwitch";

type MenuItem = { label: string; en: string; href: string; angle: number; lines?: string[] };

const ITEMS: MenuItem[] = [
  {
    label: "医療系専門伴走型オーダーメイドソフトウェア開発",
    en: "Healthcare Software",
    href: "/engineering",
    angle: 225,
    lines: ["医療系専門", "伴走型オーダーメイド", "ソフトウェア開発"],
  },
  {
    label: "一般ユーザー向けのソフトウェア開発事業",
    en: "Consumer Software",
    href: "/products",
    angle: 315,
    lines: ["一般ユーザー向け", "ソフトウェア開発事業"],
  },
  { label: "会社概要", en: "Company", href: "/company", angle: 135 },
  { label: "お問い合わせ", en: "Contact", href: "/contact", angle: 45 },
];

const RADIUS = "clamp(210px, 36vh, 320px)";

export default function GatePage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(true);
      return;
    }
    const t = window.setTimeout(() => setOpen(true), 5600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-deep text-paper">
      <Cosmos core={false} />
      <h1 className="sr-only">Neutron — 医療系専門伴走型オーダーメイドソフトウェア開発・一般ユーザー向けソフトウェア開発</h1>

      <div className="absolute right-5 top-4 z-30">
        <LangSwitch current="ja" ja="/" en="/engineering/en" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pb-20 pt-16">
        <HeroSignature />

        {/* 放射状メニュー（デスクトップ） */}
        <div className="absolute left-1/2 top-[46%] hidden md:block">
          {ITEMS.map((it, i) => (
            <div
              key={it.href}
              className={`gate-item ${open ? "go" : ""}`}
              style={
                {
                  "--a": `${it.angle}deg`,
                  "--r": RADIUS,
                  "--d": `${i * 0.12}s`,
                } as CSSProperties
              }
            >
              <a href={it.href} className="gate-link" aria-label={it.label}>
                <svg className="gate-star" viewBox="0 0 24 24" aria-hidden="true" style={{ animationDelay: `${i * 0.7}s` }}>
                  <path d="M12 0C13.2 6.8 17.2 10.8 24 12C17.2 13.2 13.2 17.2 12 24C10.8 17.2 6.8 13.2 0 12C6.8 10.8 10.8 6.8 12 0Z" />
                </svg>
                <span className={`gate-label${it.lines ? " gate-label-lines" : ""}`}>
                  {it.lines
                    ? it.lines.map((l, li) => (
                        <span key={li} className="gate-label-line">{l}</span>
                      ))
                    : it.label}
                </span>
                <span className="gate-en">{it.en}</span>
              </a>
            </div>
          ))}
        </div>

        {/* 放射状メニュー（モバイル） */}
        <nav className="mt-12 flex w-full max-w-[300px] flex-col gap-3 md:hidden" aria-label="メニュー">
          {ITEMS.map((it, i) => (
            <a
              key={it.href}
              href={it.href}
              className={`gate-mobile ${open ? "go" : ""}`}
              style={{ transitionDelay: `${open ? 0.1 + i * 0.12 : 0}s` }}
            >
              <svg className="gate-star" viewBox="0 0 24 24" aria-hidden="true" style={{ animationDelay: `${i * 0.7}s` }}>
                <path d="M12 0C13.2 6.8 17.2 10.8 24 12C17.2 13.2 13.2 17.2 12 24C10.8 17.2 6.8 13.2 0 12C6.8 10.8 10.8 6.8 12 0Z" />
              </svg>
              <span className={`gate-label${it.lines ? " gate-label-lines" : ""}`}>
                  {it.lines
                    ? it.lines.map((l, li) => (
                        <span key={li} className="gate-label-line">{l}</span>
                      ))
                    : it.label}
                </span>
              <span className="gate-en ml-auto">{it.en}</span>
            </a>
          ))}
        </nav>

        <p className="mt-12 text-center text-[10px] tracking-[0.28em] text-paper/35 md:absolute md:bottom-6 md:mt-0">
          NEUTRON — 医療系専門伴走型オーダーメイドソフトウェア開発 / 一般ユーザー向けソフトウェア開発
        </p>
      </div>
    </main>
  );
}
