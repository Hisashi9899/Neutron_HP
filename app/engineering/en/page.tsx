"use client";

import NeutronLogo from "../../../components/NeutronLogo";
import LangSwitch from "../../../components/LangSwitch";
import { Reveal, usePhiReveal } from "../../../components/Reveal";
import StructureDiagram from "../../../components/StructureDiagram";
import RequirementDrift from "../../../components/RequirementDrift";

const MAIL = "mailto:neutron.aoki@gmail.com?subject=Software%20engineering%20inquiry";

const WORK = [
  {
    name: "memeShift",
    tag: "Healthcare / shift scheduling",
    desc:
      "Shift scheduling for clinics. When a roster cannot be completed, it explains which constraint is short, by how much, and what would change it. Next.js 14, Laravel, a standalone PHP scheduling engine, MySQL, Docker, CI. A working core in two weeks.",
    stack: ["Next.js", "Laravel", "PHP engine", "MySQL", "Docker", "CI"],
    href: "https://hisashi9899.github.io/memeShift-portfolio/",
    label: "Open the demo",
  },
  {
    name: "CryptoEngine",
    tag: "Financial systems / 24-7 operation",
    desc:
      "Event-driven trading and execution platform. Single-writer state with atomic snapshots, cost and risk gates, an append-only audit log, replay and acceptance gates, and a Next.js dashboard. Go, Python, PostgreSQL.",
    stack: ["Go", "Python", "PostgreSQL", "Docker", "CI/CD"],
    href: "https://hisashi9899.github.io/cryptoEngine-portfolio/",
    label: "Open the demo",
  },
  {
    name: "ai-eval-harness",
    tag: "AI evaluation / auditability",
    desc:
      "An evaluation harness for LLM behaviour. Versioned cases, explicit checks, known failures kept visible as named waivers, and a CI gate that fails closed. Includes an OWASP LLM Top 10 mapping.",
    stack: ["Python", "CI", "OWASP LLM", "Testing"],
    href: "https://github.com/Hisashi9899/ai-eval-harness",
    label: "View the repository",
  },
];

const SERVICES = [
  {
    no: "01",
    title: "Prototype build",
    lead: "Idea to something you can use.",
    body:
      "Scoping, design, implementation and deployment by one owner. A working core in two weeks, then weekly vertical slices.",
    meta: ["Prototype: 2 weeks", "Standard: 4-6 weeks", "From USD 2,000"],
  },
  {
    no: "02",
    title: "Production system + CI/CD",
    lead: "From working to operable.",
    body:
      "Infrastructure as code, pipelines, monitoring, backups and rollback. Handed over in a state where changes are not frightening.",
    meta: ["1-3 months", "From USD 7,000"],
  },
  {
    no: "03",
    title: "Fractional engineering",
    lead: "Senior time, without a full-time hire.",
    body:
      "20-30 hours per week on architecture, code review and the highest-risk implementation. One or two clients in parallel.",
    meta: ["80-120 hours per month", "From USD 5,500/month"],
  },
];

const PROCESS = [
  { no: "01", t: "Conversation", d: "Goals and constraints, by email or a short call." },
  { no: "02", t: "Two-week scope", d: "One page: deliverables, assumptions, out of scope." },
  { no: "03", t: "Weekly delivery", d: "Something working every week, with written decisions." },
  { no: "04", t: "Handover", d: "Repository, runbook and design notes, documented." },
];

const FAQ = [
  { q: "How do we contract?", a: "As a contractor (time and materials or fixed scope). NDAs are welcome." },
  { q: "What is your availability?", a: "20-30 hours per week, one or two engagements in parallel, long-term preferred." },
  { q: "Where are you based?", a: "Tokyo (JST). I visit clients across Japan, and work remotely elsewhere." },
  { q: "How is communication handled?", a: "Async-first. Written updates twice a week, and written answers to questions." },
  { q: "Do you work in regulated domains?", a: "Yes: healthcare DX, financial systems and AI evaluation. I design for constraints, exceptions and audit trails." },
];

export default function EngineeringEnPage() {
  usePhiReveal();

  return (
    <main className="overflow-x-clip bg-deep text-paper">
      <nav className="sticky top-0 z-20 border-b border-gold/15 bg-deep/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-phi items-center justify-between px-5 py-3">
          <a href="/" aria-label="Neutron home">
            <NeutronLogo size={150} tagline={false} />
          </a>
          <div className="hidden items-center gap-6 text-sm text-paper/70 md:flex">
            <a className="text-gold" href="/engineering/en">Engineering</a>
            <a className="transition hover:text-gold" href="#why">Why</a>
            <a className="transition hover:text-gold" href="#work">Work</a>
            <a className="transition hover:text-gold" href="/engineering/healthcare">Healthcare</a>
            <a className="transition hover:text-gold" href="#contact">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="max-[359px]:hidden">
              <LangSwitch current="en" ja="/engineering" en="/engineering/en" />
            </div>
            <a href={MAIL} className="btn-gold cta-shine rounded-md px-4 py-2 text-sm font-bold md:px-5">
              Get in touch
            </a>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-gold/15">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_460px_at_50%_8%,rgba(201,168,106,.10),transparent_65%)]" />
        <div className="relative mx-auto max-w-phi px-5 py-20 md:py-28">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">NEUTRON — SOFTWARE ENGINEERING</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              Zero to shipped,<br /> by one owner.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
              I design, build and ship web apps, APIs and AI systems end to end:
              architecture, frontend, backend, infrastructure, CI/CD and operations.
              No handoffs between teams, because there is one owner.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={MAIL} className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">
                Start a conversation
              </a>
              <a href="#work" className="btn-ghost rounded-md px-8 py-3">See the work</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-[11px] tracking-phi text-paper/50">
              {["Healthcare DX", "Financial systems", "AI evaluation", "Audit-heavy products"].map((t) => (
                <span key={t} className="rounded-full border border-gold/25 px-3 py-1">{t}</span>
              ))}
            </div>
            <p className="mt-6 text-[11px] text-paper/45">
              Tokyo (JST) · on-site visits in Japan · contract · 20-30 hours per week
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b border-gold/15">
        <div className="mx-auto grid max-w-phi gap-4 px-5 py-14 md:grid-cols-3 md:py-20">
          {[
            { t: "One owner", d: "Architecture, implementation and operations are held by the same person. Nothing falls between roles." },
            { t: "Two-week slices", d: "A working slice every week. Decisions are written down, not remembered." },
            { t: "Explainable systems", d: "Failure has a reason and a route. Audit trails and gates are part of the design." },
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

      <section id="why" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WHY ONE OWNER</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
              The cost, the delay and the rigidity<br className="hidden md:block" /> come from the layers.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/70">
              In layered subcontracting, every layer adds management, margin and re-subcontracting.
              The same budget reaches the build at about half, the requirement is reworded at each
              handover, and a change travels back up the chain before anything moves.
            </p>
            <p className="mt-5 text-base font-extrabold text-gold md:text-lg">
              Same budget, about half the build. One change, a round trip of weeks.
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <StructureDiagram locale="en" />
            <p className="mt-3 text-[11px] leading-relaxed text-paper/45">
              Figures are illustrative. Actual levels depend on contract, scale and process.
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <RequirementDrift locale="en" />
          </Reveal>

          <Reveal className="mt-8">
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-b from-deep2 to-ink p-7">
              <p className="text-sm font-bold text-gold">One owner means no layers.</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[
                  { t: "Client to builder", d: "No sales and no PM in between. The words from the floor arrive as they are." },
                  { t: "One change, one conversation", d: "No approval chain. The decision and the implementation happen in the same week." },
                  { t: "The budget goes to the build", d: "No management or re-subcontracting fees on top." },
                ].map((v) => (
                  <div key={v.t} className="rounded-xl border border-gold/20 bg-white/[0.02] p-4">
                    <p className="text-sm font-bold">{v.t}</p>
                    <p className="mt-2 text-[12px] leading-relaxed text-paper/60">{v.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-paper/60">
              Layering is rational for large, long, multi-vendor programmes. The problem is bringing
              that structure into a small or mid-sized product, where the management overhead grows
              larger than the work itself.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="work" className="border-b border-gold/15 bg-ink/40">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">WORK</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Selected work</h2>
            <p className="mt-3 max-w-2xl text-sm text-paper/60">
              Every project has a public demo and source. Synthetic data only: no real people, facilities or accounts.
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

      <section className="border-b border-gold/15">
        <div className="mx-auto max-w-phi px-5 py-16 md:py-24">
          <Reveal>
            <span className="text-sm tracking-phi text-gold">SERVICES</span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">How I can help</h2>
            <p className="mt-3 max-w-2xl text-sm text-paper/60">
              Prices are starting points. After a short scope, the number is fixed.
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
                    {s.meta.map((m) => <li key={m}>- {m}</li>)}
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
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">How it runs</h2>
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
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Questions</h2>
          </Reveal>
          <div className="mt-8 divide-y divide-gold/15 border-y border-gold/15">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                  <span>{f.q}</span>
                  <span className="text-gold transition group-open:rotate-45">+</span>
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
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Get in touch</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">
              Send the goal and the constraints. I will reply with one page on what can be validated in two weeks.
              Email is enough; a call is optional.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href={MAIL} className="btn-gold cta-shine rounded-md px-8 py-3 font-bold">Email me</a>
              <a
                href="https://contra.com/neutron_d0wbklm2/work"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost rounded-md px-8 py-3"
              >
                Contra profile
              </a>
              <a
                href="https://github.com/Hisashi9899"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost rounded-md px-8 py-3"
              >
                GitHub
              </a>
            </div>
            <p className="mt-5 text-[11px] text-paper/45">
              Neutron · Tokyo (JST) · contract · NDA available
            </p>
          </Reveal>
        </div>
      </section>

      <footer className="mx-auto max-w-phi px-5 py-10 text-[11px] text-paper/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Neutron</span>
          <div className="flex gap-5">
            <a className="hover:text-gold" href="/engineering">日本語</a>
            <a className="hover:text-gold" href="/engineering/healthcare">Healthcare</a>
            <a className="hover:text-gold" href="/">Home</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
