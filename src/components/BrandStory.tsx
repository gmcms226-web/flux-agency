import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/* ── Dot positions: 3 constellation states (12 dots) ──────── */
const N = 12
const CX = 250, CY = 250

const pos1: [number, number][] = [          // scattered
  [55, 72],  [195, 40],  [340, 65],  [455, 50],
  [72, 195], [228, 170], [368, 185],
  [45, 320], [182, 298], [322, 310], [448, 285],
  [248, 432],
]
const pos2: [number, number][] = Array.from({ length: N }, (_, i) => [   // 4×3 grid
  88 + (i % 4) * 110,
  130 + Math.floor(i / 4) * 118,
] as [number, number])
const pos3: [number, number][] = Array.from({ length: N }, (_, i) => {  // dodecagon
  const a = (i / N) * Math.PI * 2 - Math.PI / 2
  return [CX + 186 * Math.cos(a), CY + 186 * Math.sin(a)] as [number, number]
})

/* ── Connection pairs per state ───────────────────────────── */
const conns1: [number, number][] = [
  [0,1],[1,2],[2,3],
  [0,4],[1,5],[2,5],[3,6],
  [4,5],[5,6],
  [5,7],[7,8],[8,9],[9,10],
  [8,11],[9,11],
]
const conns2: [number, number][] = [
  [0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[8,9],[9,10],[10,11],
  [0,4],[1,5],[2,6],[3,7],[4,8],[5,9],[6,10],[7,11],
]
const conns3: [number, number][] = [
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],
  [6,7],[7,8],[8,9],[9,10],[10,11],[11,0],
  [0,6],[2,8],[4,10],[1,7],[3,9],[5,11],
]

/* ── Story chapters ────────────────────────────────────────── */
const chapters = [
  {
    no: "01", tag: "불꽃",
    h1: "하나의 질문이",  h2: "모든 것을 시작했다.",
    body: "모든 위대한 디지털 경험은 '왜'에서 시작됩니다. 왜 이 웹사이트는 생기가 없을까? 왜 이 브랜드는 다른 브랜드와 똑같아 보일까? 우리는 답을 찾을 때까지 질문을 멈추지 않았습니다 — 그렇게 FLUX.가 탄생했습니다.",
    quote: "\"왜 디지털은 평범해야 할까?\"",
    col: "#B8FF40",
  },
  {
    no: "02", tag: "방법론",
    h1: "전략, 디자인,",  h2: "개발 — 하나로.",
    body: "우리는 기존 에이전시 모델을 해체했습니다. 부서 간 사일로 없음. 품질이 사라지는 인계 과정 없음. 전략, 디자인, 개발이 하나의 흐름으로 연결됩니다. 각 분야가 융합될 때, 작업은 특별해집니다.",
    quote: "\"한 팀. 하나의 흐름. 하나의 기준.\"",
    col: "#a78bfa",
  },
  {
    no: "03", tag: "임팩트",
    h1: "문화를",          h2: "앞으로 이끌다.",
    body: "결과물은 단순히 아름다운 것을 넘어섭니다 — 행동을 변화시키고, 매출을 견인하며, 지속적인 주목을 이끌어냅니다. 모든 픽셀에는 목적이 있고, 모든 인터랙션에는 의도가 담겨 있습니다.",
    quote: "\"모든 픽셀, 모든 목적.\"",
    col: "#38bdf8",
  },
]

/* ── Component ─────────────────────────────────────────────── */
export function BrandStory() {
  const sectionRef  = useRef<HTMLElement>(null)
  const svgWrapRef  = useRef<HTMLDivElement>(null)

  const dotRefs      = useRef<(SVGCircleElement | null)[]>(Array(N).fill(null))
  const dotGlowRefs  = useRef<(SVGCircleElement | null)[]>(Array(N).fill(null))

  const lineRefs1 = useRef<(SVGLineElement | null)[]>(Array(conns1.length).fill(null))
  const lineRefs2 = useRef<(SVGLineElement | null)[]>(Array(conns2.length).fill(null))
  const lineRefs3 = useRef<(SVGLineElement | null)[]>(Array(conns3.length).fill(null))

  const g2Ref = useRef<SVGGElement>(null)
  const g3Ref = useRef<SVGGElement>(null)

  const ring1Ref = useRef<SVGCircleElement>(null)
  const ring2Ref = useRef<SVGCircleElement>(null)
  const ring3Ref = useRef<SVGCircleElement>(null)

  const chapterRefs = useRef<(HTMLDivElement | null)[]>(Array(3).fill(null))
  const progFillRef = useRef<HTMLDivElement>(null)
  const progDotRefs = useRef<(HTMLDivElement | null)[]>(Array(3).fill(null))

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      /* ── Initial GSAP state ─────────────────────────── */
      gsap.set([g2Ref.current, g3Ref.current], { opacity: 0 })
      gsap.set(chapterRefs.current, { opacity: 0 })

      /* ── Helper: morph all dots to new positions ─────── */
      const morphDots = (positions: [number, number][], col: string) => {
        const sub = gsap.timeline()
        dotRefs.current.forEach((dot, i) => {
          if (!dot || !positions[i]) return
          sub.to(dot, {
            attr: { cx: positions[i][0], cy: positions[i][1], fill: col },
            duration: 0.7, ease: "power3.inOut",
          }, i * 0.028)
        })
        dotGlowRefs.current.forEach((glow, i) => {
          if (!glow || !positions[i]) return
          sub.to(glow, {
            attr: { cx: positions[i][0], cy: positions[i][1], fill: col },
            duration: 0.7, ease: "power3.inOut",
          }, i * 0.028)
        })
        return sub
      }

      /* ── Helper: stagger-reveal a chapter's children ── */
      const revealChapter = (el: HTMLDivElement | null) => {
        if (!el) return gsap.timeline()
        const sub = gsap.timeline()
        sub
          .to(el, { opacity: 1, duration: 0.1 })
          .from(el.querySelector(".ch-tag"),  { x: -18, opacity: 0, duration: 0.35 }, 0)
          .from(el.querySelector(".ch-h1"),   { y: "105%", duration: 0.55, ease: "power3.out" }, 0.1)
          .from(el.querySelector(".ch-h2"),   { y: "105%", duration: 0.55, ease: "power3.out" }, 0.22)
          .from(el.querySelector(".ch-body"), { opacity: 0, y: 16, duration: 0.4 }, 0.35)
          .from(el.querySelector(".ch-quote"),{ opacity: 0, x: -12, duration: 0.35 }, 0.45)
        return sub
      }

      /* ── Helper: stagger-hide a chapter ─────────────── */
      const hideChapter = (el: HTMLDivElement | null) => {
        if (!el) return gsap.timeline()
        return gsap.timeline()
          .to(el, { opacity: 0, y: -22, duration: 0.35, ease: "power2.in" })
      }

      /* ══════════════════════════════════════════════════
         MASTER SCRUB TIMELINE
      ══════════════════════════════════════════════════ */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.2,
          end: "+=5800",
          onUpdate: (self) => {
            if (progFillRef.current)
              gsap.set(progFillRef.current, { scaleX: self.progress })
            const phase = self.progress < 0.38 ? 0 : self.progress < 0.72 ? 1 : 2
            progDotRefs.current.forEach((d, i) => {
              if (!d) return
              gsap.set(d, { backgroundColor: i === phase ? chapters[i].col : "rgba(255,255,255,0.12)", scale: i === phase ? 1.6 : 1 })
            })
          },
        },
      })

      /* ── PHASE 1: Scene intro + Chapter 1 ─────────── */
      tl
        .from(svgWrapRef.current, { opacity: 0, scale: 0.85, duration: 0.5, ease: "power3.out" })
        .from(ring3Ref.current, { attr: { r: 0 }, duration: 0.8, ease: "expo.out" }, "<0.05")
        .from(ring2Ref.current, { attr: { r: 0 }, duration: 0.75, ease: "expo.out" }, "<0.1")
        .from(ring1Ref.current, { attr: { r: 0 }, duration: 0.7, ease: "expo.out" }, "<0.1")
        /* dots burst in with stagger */
        .to(dotGlowRefs.current, {
          attr: { r: 20 },
          stagger: { each: 0.06, from: "random" },
          duration: 0.5, ease: "back.out(1.4)",
        }, "-=0.4")
        .to(dotRefs.current, {
          attr: { r: 6 },
          stagger: { each: 0.06, from: "random" },
          duration: 0.4, ease: "back.out(2.2)",
        }, "<")
        /* state 1 lines draw in */
        .to(lineRefs1.current, {
          attr: { "stroke-dashoffset": 0 },
          stagger: { each: 0.07, from: "center" },
          duration: 0.4,
        }, "-=0.3")
        /* SVG tilts right (3D) */
        .to(svgWrapRef.current, {
          rotateY: 22, rotateX: -9, scale: 1.04,
          duration: 0.9, ease: "power2.inOut",
        }, "<0.15")
        /* Chapter 1 stagger reveal */
        .add(revealChapter(chapterRefs.current[0]), "-=0.5")
        .to({}, { duration: 0.55 })   // hold

      /* ── TRANSITION 1→2 ────────────────────────────── */
      tl
        .add(hideChapter(chapterRefs.current[0]), "+=0.25")
        /* undraw state 1 lines */
        .to(lineRefs1.current, {
          attr: { "stroke-dashoffset": 1 },
          stagger: { each: 0.04, from: "end" },
          duration: 0.35,
        }, "<0.05")
        /* SVG swings back */
        .to(svgWrapRef.current, {
          rotateY: -6, rotateX: 3, scale: 1,
          duration: 0.5, ease: "power2.inOut",
        }, "<")
        /* dots morph to grid */
        .add(morphDots(pos2, "#a78bfa"), "+=0.05")
        /* reveal state 2 lines */
        .set(g2Ref.current, { opacity: 1 })
        .to(lineRefs2.current, {
          attr: { "stroke-dashoffset": 0 },
          stagger: { each: 0.05, from: "edges" },
          duration: 0.4,
        }, "-=0.25")
        /* SVG tilts left */
        .to(svgWrapRef.current, {
          rotateY: -20, rotateX: 8, scale: 1.04,
          duration: 0.85, ease: "power2.inOut",
        }, "<0.1")
        /* Chapter 2 reveal */
        .add(revealChapter(chapterRefs.current[1]), "-=0.5")
        .to({}, { duration: 0.55 })

      /* ── TRANSITION 2→3 ────────────────────────────── */
      tl
        .add(hideChapter(chapterRefs.current[1]), "+=0.25")
        /* undraw state 2 lines */
        .to(lineRefs2.current, {
          attr: { "stroke-dashoffset": 1 },
          stagger: { each: 0.04, from: "start" },
          duration: 0.35,
        }, "<0.05")
        .to(svgWrapRef.current, {
          rotateY: 5, rotateX: -4, scale: 1,
          duration: 0.5, ease: "power2.inOut",
        }, "<")
        /* dots morph to dodecagon */
        .add(morphDots(pos3, "#38bdf8"), "+=0.05")
        /* reveal state 3 lines */
        .set(g3Ref.current, { opacity: 1 })
        .to(lineRefs3.current, {
          attr: { "stroke-dashoffset": 0 },
          stagger: { each: 0.04, from: "random" },
          duration: 0.4,
        }, "-=0.25")
        /* SVG returns face-on, slight scale up (climax) */
        .to(svgWrapRef.current, {
          rotateY: 0, rotateX: 0, scale: 1.1,
          duration: 1.0, ease: "power3.inOut",
        }, "<0.1")
        /* Chapter 3 reveal */
        .add(revealChapter(chapterRefs.current[2]), "-=0.55")
        /* dot pulse at peak */
        .to(dotRefs.current, {
          attr: { r: 8 },
          stagger: { each: 0.04, from: "center" },
          duration: 0.4, ease: "back.out(2)",
        }, "-=0.3")
        .to(dotGlowRefs.current, {
          attr: { r: 28 },
          stagger: { each: 0.04, from: "center" },
          duration: 0.4,
        }, "<")
        .to({}, { duration: 0.65 })   // final hold

    }, section)

    return () => ctx.revert()
  }, [])

  /* ── JSX ──────────────────────────────────────────────── */
  return (
    <section
      ref={sectionRef}
      className="relative bg-[#040404] overflow-hidden"
      style={{ height: "100vh" }}
    >
      {/* dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-end pr-[10%]">
        <div style={{
          width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />
      </div>

      {/* section eyebrow */}
      <div className="absolute top-0 inset-x-0 px-10 md:px-16 pt-12 z-10 flex items-center justify-between pointer-events-none">
        <span className="text-[#B8FF40] font-mono text-[10px] tracking-[0.28em] uppercase">
          브랜드 스토리
        </span>
        <div className="hidden md:flex items-center gap-4">
          {chapters.map((c, i) => (
            <div key={c.no} className="flex items-center gap-1.5">
              <div
                ref={el => { progDotRefs.current[i] = el }}
                className="rounded-full"
                style={{ width: 6, height: 6, background: i === 0 ? c.col : "rgba(255,255,255,0.12)" }}
              />
              <span className="text-white/20 font-mono text-[9px]">{c.no}</span>
            </div>
          ))}
        </div>
      </div>

      {/* progress bar */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-white/6 z-10">
        <div ref={progFillRef} className="h-full bg-[#B8FF40] origin-left" style={{ transform: "scaleX(0)" }} />
      </div>

      {/* ── MAIN: text left | SVG right ─────────────────── */}
      <div className="absolute inset-0 flex flex-col md:flex-row items-center px-5 md:px-16 gap-4 md:gap-10 lg:gap-20"
        style={{ paddingTop: "clamp(72px, 10vh, 80px)", paddingBottom: "clamp(12px, 2vh, 20px)" }}>

        {/* ── LEFT: stacked chapters (absolute) ── */}
        <div className="relative flex-shrink-0"
          style={{ width: "min(100%, 440px)", height: "clamp(240px, 38vh, 560px)" }}>
          {chapters.map((c, i) => (
            <div
              key={c.no}
              ref={el => { chapterRefs.current[i] = el }}
              className="absolute inset-0 flex flex-col justify-center"
            >
              {/* tag */}
              <div className="ch-tag flex items-center gap-3 mb-4 md:mb-7">
                <div className="h-px w-7" style={{ background: c.col }} />
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase" style={{ color: c.col }}>
                  {c.no} — {c.tag}
                </span>
              </div>

              {/* heading line 1 */}
              <div style={{ overflow: "hidden", lineHeight: 1.0 }}>
                <div
                  className="ch-h1 font-black text-white tracking-tight"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
                >
                  {c.h1}
                </div>
              </div>
              {/* heading line 2 */}
              <div style={{ overflow: "hidden", lineHeight: 1.1, marginBottom: "1.75rem" }}>
                <div
                  className="ch-h2 font-black tracking-tight"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: c.col }}
                >
                  {c.h2}
                </div>
              </div>

              {/* body */}
              <p className="ch-body text-white/30 text-xs sm:text-sm leading-relaxed mb-4 md:mb-8 max-w-[380px]">
                {c.body}
              </p>

              {/* quote */}
              <div
                className="ch-quote text-sm italic font-light border-l-2 pl-4 max-w-[340px]"
                style={{ color: c.col, borderColor: `${c.col}55` }}
              >
                {c.quote}
              </div>
            </div>
          ))}
        </div>

        {/* ── RIGHT: 3D SVG constellation ── */}
        <div className="flex-1 flex items-center justify-center" style={{ perspective: "900px" }}>
          <div
            ref={svgWrapRef}
            style={{
              width: "min(500px, 48vw, 72vh)",
              aspectRatio: "1",
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            <svg viewBox="0 0 500 500" width="100%" height="100%" overflow="visible">
              <defs>
                <filter id="bs-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="bs-center-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(184,255,64,0.12)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>

              {/* background rings */}
              <circle ref={ring3Ref} cx={CX} cy={CY} r={225} fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
              <circle ref={ring2Ref} cx={CX} cy={CY} r={155} fill="none" stroke="rgba(184,255,64,0.05)" strokeWidth="1" />
              <circle ref={ring1Ref} cx={CX} cy={CY} r={85}  fill="none" stroke="rgba(184,255,64,0.09)" strokeWidth="1" />
              {/* center marker */}
              <circle cx={CX} cy={CY} r={3} fill="rgba(255,255,255,0.12)" />
              <circle cx={CX} cy={CY} r={8} fill="url(#bs-center-grad)" />

              {/* ── State 1 lines (scattered) ── */}
              <g>
                {conns1.map(([a, b], i) => (
                  <line
                    key={i}
                    ref={el => { lineRefs1.current[i] = el }}
                    x1={pos1[a][0]} y1={pos1[a][1]}
                    x2={pos1[b][0]} y2={pos1[b][1]}
                    stroke="#B8FF40" strokeWidth="0.85" strokeOpacity="0.35"
                    strokeDasharray="1" pathLength="1" strokeDashoffset="1"
                  />
                ))}
              </g>

              {/* ── State 2 lines (grid) ── */}
              <g ref={g2Ref}>
                {conns2.map(([a, b], i) => (
                  <line
                    key={i}
                    ref={el => { lineRefs2.current[i] = el }}
                    x1={pos2[a][0]} y1={pos2[a][1]}
                    x2={pos2[b][0]} y2={pos2[b][1]}
                    stroke="#a78bfa" strokeWidth="0.85" strokeOpacity="0.4"
                    strokeDasharray="1" pathLength="1" strokeDashoffset="1"
                  />
                ))}
              </g>

              {/* ── State 3 lines (dodecagon + diameters) ── */}
              <g ref={g3Ref}>
                {conns3.map(([a, b], i) => (
                  <line
                    key={i}
                    ref={el => { lineRefs3.current[i] = el }}
                    x1={pos3[a][0]} y1={pos3[a][1]}
                    x2={pos3[b][0]} y2={pos3[b][1]}
                    stroke="#38bdf8" strokeWidth="0.85" strokeOpacity="0.4"
                    strokeDasharray="1" pathLength="1" strokeDashoffset="1"
                  />
                ))}
              </g>

              {/* ── Glow halos behind dots ── */}
              {Array.from({ length: N }, (_, i) => (
                <circle
                  key={`glow-${i}`}
                  ref={el => { dotGlowRefs.current[i] = el }}
                  cx={pos1[i][0]} cy={pos1[i][1]}
                  r={0}
                  fill="#B8FF40" opacity={0.18}
                  filter="url(#bs-glow)"
                />
              ))}

              {/* ── Main dots ── */}
              {Array.from({ length: N }, (_, i) => (
                <circle
                  key={`dot-${i}`}
                  ref={el => { dotRefs.current[i] = el }}
                  cx={pos1[i][0]} cy={pos1[i][1]}
                  r={0}
                  fill="#B8FF40"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* corner accents */}
      {[
        { top: 0, left: 0,   borderTop: "1px solid", borderLeft: "1px solid" },
        { top: 0, right: 0,  borderTop: "1px solid", borderRight: "1px solid" },
        { bottom: 0, left: 0, borderBottom: "1px solid", borderLeft: "1px solid" },
        { bottom: 0, right: 0, borderBottom: "1px solid", borderRight: "1px solid" },
      ].map((s, i) => (
        <div key={i} className="absolute m-7 w-5 h-5 pointer-events-none" style={{ ...s, borderColor: "rgba(255,255,255,0.08)" }} />
      ))}
    </section>
  )
}
