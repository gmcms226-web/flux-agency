import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const floatCards = [
  { label: "전략",  sub: "리서치 & 인사이트", top: "6%",  left: "1%",   z: 130 },
  { label: "디자인", sub: "UI/UX & 브랜드",    top: "3%",  left: "66%",  z:  75 },
  { label: "개발",  sub: "React & Next.js",   top: "71%", left: "2%",   z: 170 },
  { label: "모션",  sub: "GSAP & Three.js",   top: "73%", left: "65%",  z:  35 },
]

export function Scene3D() {
  const sectionRef = useRef<HTMLElement>(null)
  const sceneRef   = useRef<HTMLDivElement>(null)
  const centerRef  = useRef<HTMLDivElement>(null)
  const floatRefs  = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    // Mouse lerp state
    let tx = 0, ty = 0, cx = 0, cy = 0

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth  - 0.5) *  24
      ty = (e.clientY / window.innerHeight - 0.5) * -16
    }

    const tick = () => {
      cx += (tx - cx) * 0.055
      cy += (ty - cy) * 0.055
      gsap.set(scene, {
        rotationY: cx,
        rotationX: cy,
        transformPerspective: 1100,
      })
    }

    window.addEventListener("mousemove", onMove)
    gsap.ticker.add(tick)

    // Scroll-triggered entrance
    const ctx = gsap.context(() => {
      gsap.from(centerRef.current, {
        opacity: 0, scale: 0.6, z: -200,
        duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current!, start: "top 68%" },
      })

      floatRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.from(el, {
          opacity: 0, scale: 0.5,
          duration: 0.9, delay: 0.15 + i * 0.1,
          ease: "back.out(1.5)",
          scrollTrigger: { trigger: sectionRef.current!, start: "top 65%" },
        })
      })

      // Decorative rings entrance
      gsap.from(".ring-deco", {
        opacity: 0, scale: 0.3,
        duration: 1.5, stagger: 0.15, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current!, start: "top 65%" },
      })
    }, sectionRef)

    // Continuous floating on center card
    if (centerRef.current) {
      gsap.to(centerRef.current, {
        y: -12, duration: 2.5, ease: "sine.inOut",
        yoyo: true, repeat: -1,
      })
    }

    // Staggered floating for float cards
    floatRefs.current.forEach((el, i) => {
      if (!el) return
      gsap.to(el, {
        y: -8 - i * 3, duration: 2 + i * 0.4,
        ease: "sine.inOut", yoyo: true, repeat: -1,
        delay: i * 0.3,
      })
    })

    return () => {
      window.removeEventListener("mousemove", onMove)
      gsap.ticker.remove(tick)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(184,255,64,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(184,255,64,0.025) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Center ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[560px] h-[560px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(184,255,64,0.045) 0%, transparent 65%)", filter: "blur(50px)" }} />
      </div>

      {/* Section header */}
      <div className="relative z-10 text-center mb-14">
        <p className="text-[#B8FF40] text-xs font-mono tracking-[0.22em] uppercase mb-4">3D 인터랙션</p>
        <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-black text-white tracking-tight">
          우리의 역량
        </h2>
        <p className="text-white/25 text-sm mt-3 font-mono">↑ 마우스를 움직여보세요</p>
      </div>

      {/* 3D scene container */}
      <div
        ref={sceneRef}
        className="relative"
        style={{
          width: "min(860px, 90vw)",
          height: 500,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Decorative rings — behind */}
        <div
          className="ring-deco absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ transform: "translateZ(-80px)" }}
        >
          <div className="w-64 h-64 rounded-full border border-white/[0.04]" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-white/[0.025]" />
          <div className="absolute w-[520px] h-[520px] rounded-full border border-white/[0.015]" />
        </div>

        {/* Center card */}
        <div
          ref={centerRef}
          className="absolute"
          style={{
            top: "50%", left: "50%",
            transform: "translateX(-50%) translateY(-50%) translateZ(0px)",
          }}
        >
          <div
            className="rounded-3xl p-10 text-center"
            style={{
              width: 230,
              background: "rgba(12,12,12,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 0 60px rgba(184,255,64,0.08), inset 0 0 30px rgba(255,255,255,0.02)",
            }}
          >
            <div className="text-[2.6rem] font-black text-white leading-none tracking-tighter">
              FLUX<span className="text-[#B8FF40]">.</span>
            </div>
            <div className="text-white/20 text-[9px] font-mono tracking-[0.25em] mt-2 uppercase">
              디지털 에이전시
            </div>
            <div className="mt-5 flex gap-1.5 justify-center flex-wrap">
              {["브랜드", "개발", "모션", "AI"].map((t) => (
                <span key={t} className="text-[9px] bg-white/5 text-white/25 px-2 py-0.5 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            {/* Accent bar */}
            <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-[#B8FF40]/30 to-transparent" />
          </div>
        </div>

        {/* Floating capability cards */}
        {floatCards.map((c, i) => (
          <div
            key={c.label}
            ref={(el) => { floatRefs.current[i] = el }}
            className="absolute"
            style={{
              top: c.top,
              left: c.left,
              transform: `translateZ(${c.z}px)`,
            }}
          >
            <div
              className="rounded-2xl px-5 py-4 backdrop-blur-md"
              style={{
                width: 168,
                background: "rgba(14,14,14,0.9)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: `0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(184,255,64,0.04)`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#B8FF40]" />
                <div className="text-[#B8FF40] text-[10px] font-mono tracking-[0.2em] uppercase">
                  {c.label}
                </div>
              </div>
              <div className="text-white text-sm font-semibold leading-snug">{c.sub}</div>
            </div>
          </div>
        ))}

        {/* Connecting dots */}
        {[
          { top: "50%", left: "50%", tz: 50 },
          { top: "20%", left: "20%", tz: 90 },
          { top: "80%", left: "78%", tz: 70 },
          { top: "25%", left: "76%", tz: 110 },
          { top: "75%", left: "22%", tz: 130 },
        ].map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#B8FF40]/20"
            style={{
              top: dot.top, left: dot.left,
              transform: `translateZ(${dot.tz}px)`,
            }}
          />
        ))}
      </div>
    </section>
  )
}
