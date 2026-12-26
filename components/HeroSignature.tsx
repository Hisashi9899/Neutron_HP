"use client";

import { useEffect, useState } from "react";
import NeutronLogo from "./NeutronLogo";

// トップのアイキャッチ:
// 文字 → 軌道 → 万年筆の一筆、の順に現れる。
export default function HeroSignature() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(4);
      return;
    }
    const t1 = window.setTimeout(() => setStep(1), 200);
    const t2 = window.setTimeout(() => setStep(2), 1250);
    const t3 = window.setTimeout(() => setStep(3), 2400);
    const t4 = window.setTimeout(() => setStep(4), 4500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[320px] md:w-[470px]">
        <svg
          viewBox="0 0 360 110"
          className="absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            className={`sig-orbit ${step >= 2 ? "on" : ""}`}
            cx="180"
            cy="62"
            rx="170"
            ry="43"
            stroke="#35D0E0"
            strokeWidth="0.9"
            transform="rotate(-8 180 62)"
            pathLength={1}
          />
          <ellipse
            className={`sig-orbit d1 ${step >= 2 ? "on" : ""}`}
            cx="180"
            cy="62"
            rx="152"
            ry="36"
            stroke="#8FE3F0"
            strokeWidth="0.55"
            opacity="0.5"
            transform="rotate(7 180 62)"
            pathLength={1}
          />
          <circle className={`sig-node ${step >= 2 ? "on" : ""}`} cx="350" cy="62" r="2.2" fill="#EAF9FF" />
        </svg>

        <div className={`sig-word relative z-10 [&>svg]:h-auto [&>svg]:w-full ${step >= 1 ? "on" : ""}`}>
          <NeutronLogo size={420} tagline={false} />
        </div>
      </div>

      <div className="mt-5 flex w-full justify-center">
        <div className="relative max-w-[92vw]">
          <p
            className={`sig-ink font-script hero-script text-center text-[22px] leading-relaxed text-[#E8C48F] md:text-[26px] md:whitespace-nowrap ${step >= 3 ? "on" : ""}`}
          >
            Our work probably begins with thinking of someone important.
          </p>
          <span
            className={`sig-pen absolute top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#F3D9A4] shadow-[0_0_12px_rgba(232,196,143,.9)] md:block ${step >= 3 ? "on" : ""}`}
            aria-hidden="true"
          />
        </div>
      </div>

      <p
        className={`sig-jp font-jp-warm mt-3 text-center text-[12px] leading-relaxed text-[#E9D3A8] md:text-[15px] ${step >= 4 ? "on" : ""}`}
      >
        僕らの仕事は、たぶん、<br className="md:hidden" />
        大切な人を思うことから始まるんだ
      </p>
    </div>
  );
}
