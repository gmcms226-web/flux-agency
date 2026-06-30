import { motion } from "framer-motion"

const steps = [
  { no: "01", title: "발견",   desc: "비즈니스, 오디언스, 목표를 깊이 파악하여 전략을 이끌어내는 인사이트를 발굴합니다." },
  { no: "02", title: "전략",   desc: "인사이트를 명확한 로드맵으로 전환합니다. 무엇을, 누구를 위해, 어떻게 측정할지 정의합니다." },
  { no: "03", title: "디자인", desc: "아름다울 뿐만 아니라 목적 있는 비주얼을 만듭니다. 모든 픽셀에는 이유가 있습니다." },
  { no: "04", title: "개발",   desc: "깔끔한 코드와 현대적인 아키텍처로 견고하고 확장 가능한 솔루션을 엔지니어링합니다." },
  { no: "05", title: "출시",   desc: "완벽한 런칭을 위해 신중한 배포, 테스트, 최적화를 진행합니다." },
  { no: "06", title: "성장",   desc: "지속적인 지원, 분석, 반복 개선으로 디지털 프레즌스가 항상 앞서나가도록 합니다." },
]

export function Process() {
  return (
    <section className="py-24 md:py-36 px-5 sm:px-8 md:px-12 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.p className="text-[#B8FF40] text-xs font-mono tracking-[0.22em] uppercase mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            프로세스
          </motion.p>
          <motion.h2 className="text-[clamp(2.2rem,5vw,4rem)] font-black tracking-tight text-white"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}>
            우리의<br />작업 방식
          </motion.h2>
        </div>

        <div>
          {steps.map((step, i) => (
            <motion.div key={step.no}
              className="group flex gap-5 md:gap-10 items-start py-6 md:py-7 border-b border-white/5 hover:border-white/10 transition-colors cursor-default"
              initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.16,1,0.3,1] }}>
              <span className="text-white/15 font-mono text-sm w-8 md:w-10 shrink-0 pt-0.5">{step.no}</span>
              <div className="flex-1 flex flex-col md:flex-row gap-2 md:gap-14 md:items-center">
                <h3 className="text-white text-lg md:text-xl font-bold w-24 md:w-40 shrink-0 group-hover:text-[#B8FF40] transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="text-white/35 text-sm leading-relaxed">{step.desc}</p>
              </div>
              <span className="text-[#B8FF40] text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0 pt-0.5">→</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
