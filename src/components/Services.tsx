import { motion } from "framer-motion"

const services = [
  {
    no: "01",
    title: "브랜드 & 아이덴티티",
    desc: "타겟 고객에게 공명하고 시간의 시험을 견디는 차별화된 브랜드 아이덴티티를 만들어냅니다.",
    tags: ["전략", "비주얼 아이덴티티", "가이드라인"],
  },
  {
    no: "02",
    title: "웹 디자인 & 개발",
    desc: "놀라운 디자인과 견고한 엔지니어링을 결합하여 전환율을 높이는 고성능 웹사이트를 구축합니다.",
    tags: ["UI/UX", "React", "Next.js"],
  },
  {
    no: "03",
    title: "모션 & 3D",
    desc: "애니메이션, 모션 그래픽, 몰입형 3D 경험을 통해 브랜드에 생명을 불어넣습니다.",
    tags: ["애니메이션", "Three.js", "After Effects"],
  },
  {
    no: "04",
    title: "디지털 마케팅",
    desc: "투자한 모든 비용의 수익을 극대화하고 오디언스를 성장시키는 데이터 기반 캠페인을 운영합니다.",
    tags: ["SEO", "유료 광고", "애널리틱스"],
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 50 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
}

export function Services() {
  return (
    <section id="services" className="py-24 md:py-36 px-5 sm:px-8 md:px-12 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <motion.h2
            className="text-[clamp(2.2rem,5vw,4rem)] font-black tracking-tight text-white leading-tight"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          >
            우리가 가장<br /><span className="text-[#B8FF40]">잘하는 것</span>
          </motion.h2>
          <motion.p className="text-white/35 max-w-sm text-sm leading-relaxed"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.25 }}>
            전략에서 실행까지, 야심 찬 브랜드를 위한 풀스택 디지털 서비스를 제공합니다.
          </motion.p>
        </div>

        <motion.div
          className="grid sm:grid-cols-2 gap-px bg-white/5 border border-white/5 overflow-hidden rounded-2xl"
          variants={container} initial="hidden" whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {services.map((s) => (
            <motion.div key={s.no} variants={item}
              className="group bg-[#080808] p-8 md:p-11 hover:bg-[#0f0f0f] transition-colors duration-300 cursor-pointer">
              <div className="flex items-start justify-between mb-6">
                <span className="text-white/15 text-xs font-mono">{s.no}</span>
                <span className="text-[#B8FF40] text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200">→</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#B8FF40] transition-colors duration-200">
                {s.title}
              </h3>
              <p className="text-white/35 text-sm leading-relaxed mb-6">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-white/5 text-white/30 px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
