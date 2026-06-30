import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { RippleButton } from "./RippleButton"

export function CTA() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const blobY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden py-24 md:py-52 px-5 sm:px-8 md:px-12 bg-[#080808]">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div className="w-[700px] h-[700px] rounded-full blur-[180px]"
          style={{ y: blobY, background: "radial-gradient(circle, rgba(184,255,64,0.07) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <motion.p className="text-[#B8FF40] text-xs font-mono tracking-[0.22em] uppercase mb-6"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          시작할 준비가 되셨나요?
        </motion.p>

        <motion.h2
          className="text-[clamp(2.8rem,9vw,8rem)] font-black tracking-tight text-white leading-[0.92] mb-10"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.16,1,0.3,1] }}>
          함께 멋진 것을<br />만들어봅시다<br /><span className="text-[#B8FF40]">지금 바로</span>
        </motion.h2>

        <motion.p className="text-white/35 text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}>
          프로젝트 아이디어가 있으신가요? 이야기를 들려주세요. 목표 달성을 어떻게 도울 수 있는지 함께 이야기해봅시다.
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <RippleButton variant="lime" className="text-base px-8 md:px-10 py-4 md:py-5">
            프로젝트 시작하기 →
          </RippleButton>
          <RippleButton variant="outline" className="text-base px-8 md:px-10 py-4 md:py-5">
            hello@fluxagency.com
          </RippleButton>
        </motion.div>
      </div>
    </section>
  )
}
