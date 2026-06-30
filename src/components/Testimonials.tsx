import { motion } from "framer-motion"

const testimonials = [
  {
    quote: "FLUX는 우리 브랜드를 완전히 변화시켰습니다. 그들이 가져온 세심함과 창의적 비전은 타의 추종을 불허했습니다. 런칭 후 3개월 내에 매출이 40% 증가했습니다.",
    author: "Sarah Chen",
    title: "CEO, Nebula Finance",
    initials: "SC",
  },
  {
    quote: "FLUX와 함께한 것은 올해 가장 좋은 비즈니스 결정이었습니다. 모든 기대를 뛰어넘는 제품을 납품했고, 우리 고객들은 정말 열광하고 있습니다.",
    author: "Marcus Rivera",
    title: "Founder, Apex Sports",
    initials: "MR",
  },
  {
    quote: "우리의 비전을 일관된 디지털 경험으로 번역해내는 팀의 능력은 정말 놀라웠습니다. 진정한 월드클래스 에이전시입니다.",
    author: "Amelia Park",
    title: "CMO, Flora Organic",
    initials: "AP",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 md:py-36 px-5 sm:px-8 md:px-12 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <motion.p className="text-[#B8FF40] text-xs font-mono tracking-[0.22em] uppercase mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            클라이언트 이야기
          </motion.p>
          <motion.h2 className="text-[clamp(2.2rem,5vw,4rem)] font-black tracking-tight text-white"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}>
            클라이언트가<br />말하는 FLUX
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div key={t.author}
              className="bg-[#111] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col gap-6"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16,1,0.3,1] }}
              whileHover={{ y: -5, borderColor: "rgba(184,255,64,0.18)" }}>
              <div className="text-[#B8FF40] text-sm tracking-wider">★★★★★</div>
              <p className="text-white/60 text-sm leading-relaxed flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-[#B8FF40]/10 border border-[#B8FF40]/20 flex items-center justify-center text-[#B8FF40] text-xs font-bold shrink-0">
                  {t.initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.author}</div>
                  <div className="text-white/30 text-xs">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
