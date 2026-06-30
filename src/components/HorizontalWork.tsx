import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: "01", title: "Nebula Finance",  cat: "Brand & Web",     year: "2024",
    accent: "#8b5cf6", bg: "linear-gradient(145deg, #1a0533 0%, #07040f 100%)",
    tag: "Fintech",
  },
  {
    id: "02", title: "Apex Sports",     cat: "E-commerce",      year: "2024",
    accent: "#f97316", bg: "linear-gradient(145deg, #2d0a00 0%, #0a0202 100%)",
    tag: "Sports",
  },
  {
    id: "03", title: "Flora Organic",   cat: "Brand Identity",  year: "2023",
    accent: "#22c55e", bg: "linear-gradient(145deg, #052912 0%, #020c06 100%)",
    tag: "Lifestyle",
  },
  {
    id: "04", title: "Volta Electric",  cat: "Web & Motion",    year: "2023",
    accent: "#38bdf8", bg: "linear-gradient(145deg, #001529 0%, #000508 100%)",
    tag: "EV Tech",
  },
  {
    id: "05", title: "Orion SaaS",      cat: "Product Design",  year: "2024",
    accent: "#ec4899", bg: "linear-gradient(145deg, #1f0a1a 0%, #080209 100%)",
    tag: "SaaS",
  },
]

export function HorizontalWork() {
  const sectionRef  = useRef<HTMLElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const counterRef  = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track   = trackRef.current
    if (!section || !track) return

    const ctx = gsap.context(() => {
      // ── Horizontal scroll ────────────────────────────────
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          onUpdate: (self) => {
            // Progress bar
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress })
            }
            // Current slide counter
            if (counterRef.current) {
              const idx = Math.round(self.progress * (projects.length - 1)) + 1
              counterRef.current.textContent = String(idx).padStart(2, "0")
            }
          },
        },
      })

      // (card entrance handled via CSS opacity on load)
    }, section)

    // ── 3D tilt on hover ─────────────────────────────────
    const cards = track.querySelectorAll<HTMLElement>(".tilt-card")
    const cleanups: (() => void)[] = []

    cards.forEach((card) => {
      const inner = card.querySelector<HTMLElement>(".card-inner")
      if (!inner) return

      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect()
        const x = ((e.clientX - r.left)  / r.width  - 0.5) * 2
        const y = ((e.clientY - r.top)   / r.height - 0.5) * 2
        gsap.to(inner, {
          rotationY: x * 14,
          rotationX: -y * 10,
          transformPerspective: 900,
          ease: "power2.out",
          duration: 0.45,
        })
        // Move accent glow with mouse
        const glow = card.querySelector<HTMLElement>(".card-glow")
        if (glow) {
          gsap.to(glow, {
            x: x * 30, y: y * 20,
            duration: 0.5, ease: "power2.out",
          })
        }
      }

      const onEnter = () => {
        gsap.to(inner, {
          scale: 1.02,
          duration: 0.4, ease: "power2.out",
        })
      }

      const onLeave = () => {
        gsap.to(inner, {
          rotationY: 0, rotationX: 0, scale: 1,
          duration: 1.0, ease: "elastic.out(1, 0.5)",
        })
        const glow = card.querySelector<HTMLElement>(".card-glow")
        if (glow) gsap.to(glow, { x: 0, y: 0, duration: 0.8, ease: "power2.out" })
      }

      card.addEventListener("mousemove",  onMove)
      card.addEventListener("mouseenter", onEnter)
      card.addEventListener("mouseleave", onLeave)
      cleanups.push(() => {
        card.removeEventListener("mousemove",  onMove)
        card.removeEventListener("mouseenter", onEnter)
        card.removeEventListener("mouseleave", onLeave)
      })
    })

    return () => {
      ctx.revert()
      cleanups.forEach(fn => fn())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-[#0a0a0a] overflow-hidden"
      style={{ height: "100vh" }}
    >
      {/* ── Header overlay ── */}
      <div
        className="absolute top-0 inset-x-0 z-20 px-8 md:px-14 pt-14 pb-8 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, #0a0a0a 55%, transparent)" }}
      >
        <p className="text-[#B8FF40] text-[10px] font-mono tracking-[0.25em] uppercase mb-3">
          선별된 작업물
        </p>
        <div className="flex items-end justify-between">
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-black text-white leading-[0.95] tracking-tight">
            주요<br />프로젝트
          </h2>
          <div className="hidden md:flex items-center gap-4 text-white/20 text-xs font-mono">
            <span ref={counterRef} className="text-[#B8FF40] text-2xl font-black">01</span>
            <span>/</span>
            <span>{String(projects.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div className="absolute bottom-0 inset-x-0 z-20 h-[2px] bg-white/5">
        <div
          ref={progressRef}
          className="h-full bg-[#B8FF40] origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* ── Horizontal track ── */}
      <div
        ref={trackRef}
        className="flex h-full will-change-transform"
        style={{ width: `${projects.length * 100}vw` }}
      >
        {projects.map((p, i) => (
          <div
            key={p.id}
            className="h-panel flex-shrink-0 flex items-end px-8 md:px-14 pb-14 pt-44"
            style={{ width: "100vw" }}
          >
            {/* Tilt wrapper */}
            <div className="tilt-card w-full max-w-5xl cursor-pointer">
              <div className="card-inner" style={{ transformStyle: "preserve-3d" }}>

                {/* ── Visual block ── */}
                <div
                  className="card-visual relative rounded-2xl overflow-hidden mb-6"
                  style={{ aspectRatio: "16/9", background: p.bg }}
                >
                  {/* Glow — moves with mouse */}
                  <div
                    className="card-glow absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <div
                      className="w-72 h-72 rounded-full blur-[90px] opacity-35"
                      style={{ background: p.accent }}
                    />
                  </div>

                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-[0.06]" style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                    backgroundSize: "52px 52px",
                  }} />

                  {/* Giant index number */}
                  <div
                    className="absolute right-8 bottom-4 font-black leading-none select-none pointer-events-none"
                    style={{
                      fontSize: "clamp(7rem, 16vw, 13rem)",
                      color: p.accent,
                      opacity: 0.1,
                    }}
                  >
                    {p.id}
                  </div>

                  {/* Tag chip */}
                  <div className="absolute top-6 left-6">
                    <span
                      className="text-[10px] font-mono px-3 py-1 rounded-full border"
                      style={{
                        color: p.accent,
                        borderColor: `${p.accent}40`,
                        background: `${p.accent}12`,
                      }}
                    >
                      {p.tag}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/8 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all text-base">
                    ↗
                  </div>

                  {/* Bottom shimmer */}
                  <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>

                {/* ── Meta info ── */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-white/30 text-xs font-mono mb-2 tracking-wider">
                      {p.cat} — {p.year}
                    </div>
                    <div className="text-white font-bold" style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)" }}>
                      {p.title}
                    </div>
                  </div>
                  <div className="text-white/12 font-mono text-xs hidden md:block">
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint (only visible at start) */}
      <div className="absolute bottom-8 right-14 text-white/20 text-xs font-mono hidden md:flex items-center gap-2">
        <span>드래그하여 탐색</span>
        <span className="text-lg">→</span>
      </div>
    </section>
  )
}
