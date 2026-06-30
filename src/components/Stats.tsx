import { useEffect, useRef } from "react"
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion"

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const count    = useMotionValue(0)
  const display  = useTransform(count, (v) => Math.round(v).toLocaleString())

  useEffect(() => {
    if (isInView) {
      const c = animate(count, to, { duration: 2, ease: "easeOut" })
      return () => c.stop()
    }
  }, [isInView, count, to])

  return <span ref={ref}><motion.span>{display}</motion.span>{suffix}</span>
}

const stats = [
  { to: 150, suffix: "+",   label: "완료 프로젝트"    },
  { to: 8,   suffix: "년",  label: "업력"             },
  { to: 98,  suffix: "%",   label: "고객 만족도"       },
  { to: 42,  suffix: "+",   label: "팀 멤버"          },
]

export function Stats() {
  return (
    <section className="py-20 md:py-24 bg-[#B8FF40]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16,1,0.3,1] }}>
              <div className="text-[clamp(2.2rem,5vw,4rem)] font-black text-black leading-none">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <div className="text-black/45 text-sm mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
