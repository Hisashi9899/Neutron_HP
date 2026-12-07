"use client";

import { useEffect, useState } from "react";
import NeutronLogo from "./NeutronLogo";

export default function LetterModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-6 inline-block text-sm font-bold text-gold underline underline-offset-4 transition hover:translate-x-1"
      >
        代表からの言葉 →
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="代表からの言葉"
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gold/60 bg-deep p-8 text-paper shadow-[0_0_80px_rgba(53,208,224,.25)] md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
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
                backgroundImage: "repeating-linear-gradient(transparent 0 31px, rgba(53,208,224,.28) 31px 32px)",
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
                私はサヴァン症候群的、ADHD的、ASD的、2Eギフテッド的といった複数の思考特性を同時に抱えながら、
                それらを自力でコントロールして、日常生活を送ることができているという脳の特異体質です。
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
              <p className="mt-1 font-script text-4xl text-gold drop-shadow-[0_0_12px_rgba(53,208,224,.45)]">Hisashi Aoki</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
