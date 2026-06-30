import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { RippleButton } from "./RippleButton"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y       = useTransform(scrollYProgress, [0, 1], ["0%", "35%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const badge1Y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const badge2Y = useTransform(scrollYProgress, [0, 1], [0, -50])

  const lines = ["디지털을", "경험으로", "만듭니다"]

  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-[#080808] overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-[700px] h-[700px] rounded-full blur-[160px]"
          style={{ background: "radial-gradient(circle, rgba(184,255,64,0.06) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)" }} />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }} />

      <motion.div style={{ y, opacity }} className="relative z-10 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto w-full pt-28 pb-20">
        {/* Eyebrow */}
        <motion.div className="inline-flex items-center gap-2.5 mb-8"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}>
          <span className="w-2 h-2 rounded-full bg-[#B8FF40] pulse-dot" />
          <span className="text-white/40 text-xs tracking-[0.22em] uppercase font-mono">디지털 에이전시 — Est. 2019</span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,9.5vw,9rem)] font-black leading-[0.92] tracking-tight text-white mb-8">
          {lines.map((line, i) => (
            <div key={line} className="overflow-hidden">
              <motion.span
                className={`inline-block ${line === "경험으로" ? "text-[#B8FF40]" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.3 + i * 0.13, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Sub + CTAs */}
        <div className="flex flex-col md:flex-row gap-8 md:items-end">
          <motion.p className="text-white/40 text-base sm:text-lg max-w-md leading-relaxed"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}>
            문화를 움직이고 측정 가능한 결과를 이끌어내는 대담한 디지털 제품, 브랜드, 경험을 만듭니다.
          </motion.p>

          <motion.div className="flex flex-wrap gap-3 shrink-0"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}>
            <RippleButton variant="lime" className="text-sm px-6 py-3.5 sm:px-8 sm:py-4">
              작업물 보기 →
            </RippleButton>
            <RippleButton variant="outline" className="text-sm px-6 py-3.5 sm:px-8 sm:py-4">
              문의하기
            </RippleButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating badges */}
      <motion.div className="absolute right-8 lg:right-14 top-1/3 hidden lg:block" style={{ y: badge1Y }}
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
          <div className="text-3xl font-black text-white">150+</div>
          <div className="text-white/40 text-xs mt-1">완료 프로젝트</div>
        </div>
      </motion.div>

      <motion.div className="absolute right-36 lg:right-52 bottom-28 lg:bottom-36 hidden lg:block" style={{ y: badge2Y }}
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}>
        <div className="bg-[#B8FF40]/10 backdrop-blur-xl border border-[#B8FF40]/20 rounded-2xl p-5">
          <div className="text-3xl font-black text-[#B8FF40]">98%</div>
          <div className="text-white/40 text-xs mt-1">고객 만족도</div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        <motion.div className="w-px h-14 bg-gradient-to-b from-transparent via-white/25 to-transparent"
          animate={{ scaleY: [0, 1, 0], y: [0, 12, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} />
        <span className="text-white/20 text-[10px] tracking-widest uppercase font-mono">스크롤</span>
      </motion.div>
    </section>
  )
}
