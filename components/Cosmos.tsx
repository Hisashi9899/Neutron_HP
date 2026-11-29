"use client";

import { useEffect, useRef } from "react";
import NeutronGlyph from "./NeutronGlyph";

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CONF: Record<string, { stars: number; band: number; uniform: number; neb: number; angle: number }> = {
  "1": { stars: 1000, band: 0.24, uniform: 0.24, neb: 0.85, angle: -16 },
  "2": { stars: 1400, band: 0.32, uniform: 0.2, neb: 1.15, angle: -11 },
  "3": { stars: 650, band: 0.17, uniform: 0.3, neb: 0.55, angle: -22 },
};

export default function Cosmos({ variant = 2, core = true }: { variant?: 1 | 2 | 3; core?: boolean }) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const host = svg.parentElement as HTMLElement | null;
    if (!host) return;
    const conf = CONF[String(variant)] ?? CONF["2"];
    const nebScale = core ? 1 : 0.45;
    let timer: number | undefined;

    const render = () => {
      const W = Math.max(320, host.clientWidth);
      const H = Math.max(420, host.clientHeight);
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

      const rnd = mulberry32(20261129);
      const ang = (conf.angle * Math.PI) / 180;
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);
      const px = -dy;
      const py = dx;
      const cx = W * 0.74;
      const cy = H * 0.44;
      const band = H * conf.band;

      const neb: string[] = [];
      neb.push(
        `<ellipse cx="${cx}" cy="${cy}" rx="${W * 0.46}" ry="${H * 0.075}" fill="url(#band)" transform="rotate(${conf.angle} ${cx} ${cy})" filter="url(#soft)" opacity="${(0.9 * conf.neb * nebScale).toFixed(2)}"/>`
      );
      const blobs = [
        { t: -0.3, s: 1.0, g: "nebB", o: 0.6 },
        { t: -0.06, s: 1.25, g: "nebA", o: 0.7 },
        { t: 0.16, s: 0.95, g: "nebC", o: 0.55 },
        { t: 0.34, s: 0.7, g: "nebA", o: 0.45 },
      ];
      for (const b of blobs) {
        const x = cx + dx * (b.t * W);
        const y = cy + dy * (b.t * W);
        neb.push(
          `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(W * 0.16 * b.s).toFixed(0)}" ry="${(H * 0.1 * b.s).toFixed(0)}" fill="url(#${b.g})" opacity="${(b.o * conf.neb * nebScale).toFixed(2)}" transform="rotate(${conf.angle} ${x.toFixed(0)} ${y.toFixed(0)})" filter="url(#soft)"/>`
        );
      }

      const stars: string[] = [];
      for (let i = 0; i < conf.stars; i++) {
        let x: number;
        let y: number;
        let op: number;
        if (rnd() < 1 - conf.uniform) {
          const t = (rnd() - 0.5) * W * 1.35;
          const spread = (rnd() + rnd() + rnd() - 1.5) * band;
          x = cx + dx * t + px * spread;
          y = cy + dy * t + py * spread;
          op = 0.22 + rnd() * 0.72;
        } else {
          x = rnd() * W;
          y = rnd() * H;
          op = 0.07 + rnd() * 0.3;
        }
        if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
        const r = 0.35 + Math.pow(rnd(), 2.4) * 1.25;
        stars.push(
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#DDF3FF" opacity="${op.toFixed(2)}"/>`
        );
      }

      for (let i = 0; i < 10; i++) {
        const t = (rnd() - 0.5) * W * 1.1;
        const spread = (rnd() + rnd() - 1) * band * 0.75;
        const x = cx + dx * t + px * spread;
        const y = cy + dy * t + py * spread;
        if (x < 0 || x > W || y < 0 || y > H) continue;
        const r = 1.4 + rnd() * 0.9;
        stars.push(
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 3.4).toFixed(1)}" fill="#8FE3F0" opacity=".25" filter="url(#starGlow)"/>`
        );
        stars.push(
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#F2FCFF" opacity=".95"/>`
        );
      }

      svg.innerHTML =
        `<defs>` +
        `<filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="40"/></filter>` +
        `<filter id="starGlow" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="2.4"/></filter>` +
        `<radialGradient id="nebA"><stop offset="0" stop-color="#35D0E0" stop-opacity=".30"/><stop offset="1" stop-color="#35D0E0" stop-opacity="0"/></radialGradient>` +
        `<radialGradient id="nebB"><stop offset="0" stop-color="#6D7BFF" stop-opacity=".24"/><stop offset="1" stop-color="#6D7BFF" stop-opacity="0"/></radialGradient>` +
        `<radialGradient id="nebC"><stop offset="0" stop-color="#C9B8FF" stop-opacity=".18"/><stop offset="1" stop-color="#C9B8FF" stop-opacity="0"/></radialGradient>` +
        `<linearGradient id="band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FE3F0" stop-opacity="0"/><stop offset=".35" stop-color="#8FE3F0" stop-opacity=".10"/><stop offset=".6" stop-color="#C9B8FF" stop-opacity=".12"/><stop offset="1" stop-color="#C9B8FF" stop-opacity="0"/></linearGradient>` +
        `</defs>` +
        `<g>${neb.join("")}</g>` +
        `<g>${stars.join("")}</g>`;
    };

    render();
    const onResize = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(render, 160);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (timer) window.clearTimeout(timer);
    };
  }, [variant, core]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg ref={ref} className="absolute inset-0 h-full w-full" preserveAspectRatio="none" />

      {/* 核の後光・軌道リング */}
      {core && (
        <>
          <div className="absolute left-[70%] top-[34%] h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(143,227,240,.12)_0%,rgba(53,208,224,.06)_34%,transparent_68%)] blur-md md:left-[76%] md:top-[46%] md:h-[320px] md:w-[320px] lg:left-[78%]" />

          <svg
            className="absolute left-[70%] top-[34%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-40 mix-blend-screen md:left-[76%] md:top-[46%] md:h-[560px] md:w-[560px] md:opacity-50 lg:left-[78%] lg:opacity-75"
            viewBox="0 0 800 800"
            fill="none"
          >
            <ellipse cx="400" cy="400" rx="360" ry="148" stroke="#35D0E0" strokeOpacity=".30" />
            <ellipse cx="400" cy="400" rx="360" ry="148" stroke="#35D0E0" strokeOpacity=".18" transform="rotate(58 400 400)" />
            <ellipse cx="400" cy="400" rx="360" ry="148" stroke="#8FE3F0" strokeOpacity=".12" transform="rotate(-58 400 400)" />
            <circle cx="760" cy="400" r="2.4" fill="#EAF9FF" fillOpacity=".9" />
          </svg>
        </>
      )}

      {/* 文章の可読性を守る覆い */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,.45)_0%,rgba(7,11,20,.86)_52%,#070B14_100%)] md:bg-[linear-gradient(90deg,#070B14_0%,rgba(7,11,20,.94)_28%,rgba(7,11,20,.66)_48%,rgba(7,11,20,.22)_72%,transparent_92%)]" />

      {/* 中性子星の核（ヘッダーと同じ o グリフ） */}
      {core && (
        <svg
          className="absolute left-[78%] top-[46%] hidden h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_16px_rgba(53,208,224,.55)] lg:block"
          viewBox="-60 -60 120 120"
        >
          <NeutronGlyph id="hero-core" />
        </svg>
      )}
    </div>
  );
}
