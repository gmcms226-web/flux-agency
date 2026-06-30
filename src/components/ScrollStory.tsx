import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/* ── Data ─────────────────────────────────────────────── */

const cards = [
  { no: "01", title: "브랜드 전략",  desc: "리서치, 포지셔닝 & 비주얼 아이덴티티 시스템",  col: "#B8FF40" },
  { no: "02", title: "UI/UX 디자인", desc: "즐거움과 전환율을 위해 설계된 인터페이스",      col: "#8b5cf6" },
  { no: "03", title: "개발",         desc: "고성능 React & Node 아키텍처",                  col: "#38bdf8" },
  { no: "04", title: "모션 & 3D",    desc: "GSAP, Three.js와 몰입형 경험",                  col: "#f97316" },
]

const values = ["대담함", "정밀함", "인간미"]

/* ── Component ────────────────────────────────────────── */

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null)

  /* phase-1 */
  const labelRef  = useRef<HTMLDivElement>(null)
  const line1Ref  = useRef<HTMLDivElement>(null)
  const line2Ref  = useRef<HTMLDivElement>(null)
  const futureRef = useRef<HTMLSpanElement>(null)
  const subRef    = useRef<HTMLDivElement>(null)

  /* phase-3 cards */
  const cardsWrapRef = useRef<HTMLDivElement>(null)
  const cardRefs     = useRef<(HTMLDivElement | null)[]>([])

  /* phase-4 values */
  const valWrapRef = useRef<HTMLDivElement>(null)
  const valRefs    = useRef<(HTMLDivElement | null)[]>([])

  /* phase-5 final */
  const finalRef = useRef<HTMLDivElement>(null)

  /* parallax blobs */
  const blobARef = useRef<HTMLDivElement>(null)
  const blobBRef = useRef<HTMLDivElement>(null)

  /* progress */
  const progFillRef = useRef<HTMLDivElement>(null)
  const chapterRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      /* ── Master scrub timeline ─────────────────────── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.5,
          end: "+=5200",
          onUpdate: (self) => {
            /* progress bar */
            if (progFillRef.current)
              gsap.set(progFillRef.current, { scaleY: self.progress })

            /* chapter label */
            if (chapterRef.current) {
              const ch = self.progress < 0.22 ? "01" :
                         self.progress < 0.50 ? "02" :
                         self.progress < 0.72 ? "03" :
                                                "04"
              chapterRef.current.textContent = ch
            }
          },
        },
      })

      /* Hide finalRef initially — GSAP owns its opacity via fromTo */
      gsap.set(finalRef.current, { opacity: 0 })

      /* ─────────────────────────────────────────────────
         PHASE 1 — ENTRANCE
         Lines slide up from behind mask, label + sub fade
      ───────────────────────────────────────────────── */
      tl
        .from(labelRef.current, {
          y: 24, opacity: 0, duration: 0.35,
        })
        .from(line1Ref.current, {
          y: "105%", duration: 0.65, ease: "power3.out",
        }, "-=0.15")
        .from(line2Ref.current, {
          y: "105%", duration: 0.65, ease: "power3.out",
        }, "-=0.5")
        .from(subRef.current, {
          y: 24, opacity: 0, duration: 0.4,
        }, "-=0.3")

        /* ── Hold ── */
        .to({}, { duration: 0.55 })

        /* ─────────────────────────────────────────────────
           PHASE 2 — "FUTURE" BLOWOUT
           Word scales to 4× while everything else fades
        ───────────────────────────────────────────────── */
        .to([labelRef.current, subRef.current], {
          opacity: 0, y: -20, duration: 0.3, ease: "power2.in",
        })
        .to(futureRef.current, {
          scale: 5, opacity: 0, duration: 0.75,
          ease: "power3.in", transformOrigin: "center center",
        }, "<0.05")
        .to([line1Ref.current, line2Ref.current], {
          opacity: 0, duration: 0.25, ease: "power1.in",
        }, "<0.25")
        /* blobs drift outward for parallax depth */
        .to(blobARef.current, {
          x: 350, y: -180, scale: 1.8, opacity: 0, duration: 0.8,
        }, "<")
        .to(blobBRef.current, {
          x: -350, y: 180, scale: 1.8, opacity: 0, duration: 0.8,
        }, "<")

        /* ─────────────────────────────────────────────────
           PHASE 3 — CARDS FLY IN FROM FOUR CORNERS
           Diagonal X-pattern reveal, then scale-out exit
        ───────────────────────────────────────────────── */
        .set(cardsWrapRef.current, { opacity: 1 })
        /* top-left */
        .from(cardRefs.current[0], {
          x: -380, y: -220, opacity: 0, scale: 0.65,
          duration: 0.6, ease: "power3.out",
        }, "+=0.05")
        /* top-right */
        .from(cardRefs.current[1], {
          x: 380, y: -220, opacity: 0, scale: 0.65,
          duration: 0.6, ease: "power3.out",
        }, "-=0.45")
        /* bottom-left */
        .from(cardRefs.current[2], {
          x: -380, y: 220, opacity: 0, scale: 0.65,
          duration: 0.6, ease: "power3.out",
        }, "-=0.42")
        /* bottom-right */
        .from(cardRefs.current[3], {
          x: 380, y: 220, opacity: 0, scale: 0.65,
          duration: 0.6, ease: "power3.out",
        }, "-=0.42")

        /* hold cards */
        .to({}, { duration: 0.55 })

        /* cards collapse to center & vanish */
        .to(cardRefs.current, {
          x: 0, y: 0, scale: 0.3, opacity: 0,
          stagger: { each: 0.05, from: "edges" },
          duration: 0.45, ease: "power3.in",
        })

        /* ─────────────────────────────────────────────────
           PHASE 4 — BRAND VALUES SCALE IN
           BOLD · PRECISE · HUMAN  each pops from zero
        ───────────────────────────────────────────────── */
        .set(valWrapRef.current, { opacity: 1 })
        .from(valRefs.current[0], {
          scale: 0, opacity: 0, duration: 0.55, ease: "back.out(1.8)",
        }, "-=0.05")
        .from(valRefs.current[1], {
          scale: 0, opacity: 0, duration: 0.55, ease: "back.out(1.8)",
        }, "-=0.38")
        .from(valRefs.current[2], {
          scale: 0, opacity: 0, duration: 0.55, ease: "back.out(1.8)",
        }, "-=0.38")

        /* each value gets its accent underline drawn */
        .from(".val-line", {
          scaleX: 0, duration: 0.5, stagger: 0.12, ease: "power2.out",
        }, "-=0.4")

        /* hold */
        .to({}, { duration: 0.5 })

        /* values blow outward & shrink */
        .to(valRefs.current[0], {
          x: -300, scale: 0.1, opacity: 0, duration: 0.45, ease: "power3.in",
        })
        .to(valRefs.current[1], {
          scale: 0.1, opacity: 0, duration: 0.45, ease: "power3.in",
        }, "<")
        .to(valRefs.current[2], {
          x: 300, scale: 0.1, opacity: 0, duration: 0.45, ease: "power3.in",
        }, "<")

        /* ─────────────────────────────────────────────────
           PHASE 5 — FLUX. FINAL REVEAL
           Logo zooms in from large, subtle shine
        ───────────────────────────────────────────────── */
        .fromTo(finalRef.current,
          { opacity: 0, scale: 4.5 },
          { opacity: 1, scale: 1, duration: 0.75, ease: "expo.out" },
          "-=0.05"
        )
        .from(".final-sub", {
          y: 20, opacity: 0, duration: 0.4, ease: "power2.out",
        }, "-=0.3")
        .from(".final-line", {
          scaleX: 0, duration: 0.5, ease: "power2.out",
        }, "-=0.3")

        /* hold at end */
        .to({}, { duration: 0.6 })

    }, section)

    return () => ctx.revert()
  }, [])

  /* ── JSX ──────────────────────────────────────────── */
  return (
    <section
      ref={sectionRef}
      className="relative bg-[#030303] overflow-hidden"
      style={{ height: "100vh" }}
    >
      {/* ── Dot grid ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* ── Parallax blobs ── */}
      <div
        ref={blobARef}
        className="absolute pointer-events-none"
        style={{
          top: "20%", left: "15%",
          width: 480, height: 480, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(184,255,64,0.07) 0%, transparent 70%)",
          filter: "blur(55px)",
        }}
      />
      <div
        ref={blobBRef}
        className="absolute pointer-events-none"
        style={{
          bottom: "20%", right: "15%",
          width: 480, height: 480, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
          filter: "blur(55px)",
        }}
      />

      {/* ── Progress bar (vertical, right) ── */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2">
        <div
          ref={chapterRef}
          className="text-[#B8FF40] font-mono text-xs mb-1"
          style={{ writingMode: "vertical-rl" }}
        >
          01
        </div>
        <div className="w-px h-32 bg-white/10 relative overflow-hidden">
          <div
            ref={progFillRef}
            className="absolute inset-x-0 top-0 bg-[#B8FF40] origin-top"
            style={{ height: "100%", transform: "scaleY(0)" }}
          />
        </div>
        <div className="text-white/15 font-mono text-xs" style={{ writingMode: "vertical-rl" }}>04</div>
      </div>

      {/* ═══════════════════════════════════════════════
          PHASE 1 — TITLE
      ═══════════════════════════════════════════════ */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <div ref={labelRef} className="text-[#B8FF40] text-[10px] font-mono tracking-[0.28em] uppercase mb-7">
          FLUX 방법론
        </div>

        {/* Masked line 1 */}
        <div style={{ overflow: "hidden", lineHeight: 1 }}>
          <div
            ref={line1Ref}
            className="font-black text-white"
            style={{ fontSize: "clamp(3.5rem, 9.5vw, 8.5rem)", letterSpacing: "-0.03em" }}
          >
            우리는
          </div>
        </div>

        {/* Masked line 2 + "미래를" scale target */}
        <div style={{ overflow: "hidden", lineHeight: 1 }}>
          <div
            ref={line2Ref}
            className="font-black text-white"
            style={{ fontSize: "clamp(3.5rem, 9.5vw, 8.5rem)", letterSpacing: "-0.03em" }}
          >
            만든다{" "}
            <span
              ref={futureRef}
              className="text-[#B8FF40]"
              style={{ display: "inline-block", transformOrigin: "center center" }}
            >
              미래를
            </span>
          </div>
        </div>

        <div
          ref={subRef}
          className="text-white/30 text-lg mt-7 max-w-md font-light"
        >
          아이디어를 세계 수준의 디지털 경험으로 변환합니다
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          PHASE 3 — CAPABILITY CARDS
      ═══════════════════════════════════════════════ */}
      <div
        ref={cardsWrapRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: 0 }}
      >
        <div
          className="grid grid-cols-2 gap-4"
          style={{ width: "min(820px, 88vw)" }}
        >
          {cards.map((c, i) => (
            <div
              key={c.no}
              ref={(el) => { cardRefs.current[i] = el }}
              className="rounded-2xl p-4 sm:p-7"
              style={{
                background: "rgba(9,9,9,0.96)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: `0 32px 64px rgba(0,0,0,0.6), 0 0 0 1px ${c.col}0d`,
              }}
            >
              {/* accent line at top */}
              <div
                className="h-px w-12 mb-5"
                style={{ background: c.col }}
              />
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[10px] font-mono tracking-widest uppercase"
                  style={{ color: c.col }}
                >
                  {c.no}
                </span>
              </div>
              <h3 className="text-white font-bold text-base sm:text-xl mb-2">{c.title}</h3>
              <p className="text-white/30 text-xs sm:text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          PHASE 4 — BRAND VALUES
      ═══════════════════════════════════════════════ */}
      <div
        ref={valWrapRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: 0 }}
      >
        <div className="flex items-end gap-10 md:gap-20">
          {values.map((v, i) => {
            const colors = ["#B8FF40", "#ffffff", "#8b5cf6"]
            return (
              <div
                key={v}
                ref={(el) => { valRefs.current[i] = el }}
                className="flex flex-col items-center"
                style={{ transformOrigin: "center bottom" }}
              >
                <div
                  className="font-black leading-none tracking-tighter"
                  style={{
                    fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
                    color: colors[i],
                  }}
                >
                  {v}
                </div>
                <div
                  className="val-line mt-3 h-[2px] w-full origin-left"
                  style={{ background: colors[i], opacity: 0.4 }}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          PHASE 5 — FINAL FLUX. REVEAL
      ═══════════════════════════════════════════════ */}
      <div
        ref={finalRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      >
        {/* Background ring */}
        <div
          className="absolute rounded-full border border-white/[0.03]"
          style={{ width: 520, height: 520 }}
        />
        <div
          className="absolute rounded-full border border-white/[0.02]"
          style={{ width: 700, height: 700 }}
        />

        <div
          className="font-black text-white tracking-tighter"
          style={{
            fontSize: "clamp(5rem, 13vw, 11rem)",
            lineHeight: 0.9,
            textShadow: "0 0 120px rgba(184,255,64,0.15)",
          }}
        >
          FLUX<span className="text-[#B8FF40]" style={{ textShadow: "0 0 60px rgba(184,255,64,0.5)" }}>.</span>
        </div>

        <div className="final-sub text-white/25 text-sm font-mono tracking-[0.3em] uppercase mt-5">
          디지털의 미래를 만듭니다
        </div>

        <div
          className="final-line mt-8 h-px bg-[#B8FF40]/30 origin-left"
          style={{ width: 120 }}
        />
      </div>

      {/* ── Always-visible bottom label ── */}
      <div className="absolute bottom-7 left-10 text-white/12 text-[10px] font-mono tracking-widest uppercase z-10 pointer-events-none">
        스크롤하여 탐색
      </div>

      {/* ── Corner accents ── */}
      {[
        { t: "0", l: "0",   border: "border-t border-l" },
        { t: "0", r: "0",   border: "border-t border-r" },
        { b: "0", l: "0",   border: "border-b border-l" },
        { b: "0", r: "0",   border: "border-b border-r" },
      ].map(({ border, ...pos }, i) => (
        <div
          key={i}
          className={`absolute w-6 h-6 border-white/10 ${border} m-7 pointer-events-none`}
          style={pos as React.CSSProperties}
        />
      ))}
    </section>
  )
}
