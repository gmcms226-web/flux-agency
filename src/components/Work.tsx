import { motion } from "framer-motion"

const projects = [
  { id: "01", title: "Nebula Finance",  cat: "Brand & Web",      year: "2024", accent: "#7c3aed", bg: "from-violet-900/50 to-indigo-950/60"  },
  { id: "02", title: "Apex Sports",     cat: "E-commerce",       year: "2024", accent: "#ea580c", bg: "from-orange-900/50 to-red-950/60"     },
  { id: "03", title: "Flora Organic",   cat: "Brand Identity",   year: "2023", accent: "#16a34a", bg: "from-green-900/50 to-emerald-950/60"  },
  { id: "04", title: "Volta Electric",  cat: "Web & Motion",     year: "2023", accent: "#0284c7", bg: "from-sky-900/50 to-blue-950/60"       },
  { id: "05", title: "Orion SaaS",      cat: "Product Design",   year: "2024", accent: "#db2777", bg: "from-pink-900/50 to-rose-950/60"      },
  { id: "06", title: "Zenith Hotels",   cat: "Brand & Digital",  year: "2023", accent: "#ca8a04", bg: "from-amber-900/50 to-yellow-950/60"   },
]

export function Work() {
  return (
    <section id="work" className="py-28 md:py-36 px-6 md:px-12 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.p
            className="text-[#B8FF40] text-xs font-mono tracking-[0.22em] uppercase mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Selected Work
          </motion.p>
          <motion.h2
            className="text-[clamp(2.4rem,5vw,4rem)] font-black tracking-tight text-white"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Our Featured<br />Projects
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{ aspectRatio: "4/3" }}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.65, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02 }}
            >
              {/* BG layers */}
              <div className="absolute inset-0 bg-[#141414]" />
              <div className={`absolute inset-0 bg-gradient-to-br ${p.bg}`} />

              {/* Glow dot */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                <div className="w-40 h-40 rounded-full blur-3xl"
                  style={{ background: p.accent }} />
              </div>

              {/* Number */}
              <div className="absolute top-5 left-5 text-white/20 font-mono text-xs">{p.id}</div>

              {/* Arrow */}
              <motion.div
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white text-sm opacity-0 group-hover:opacity-100 transition-all duration-200"
                whileHover={{ rotate: 45 }}
              >
                ↗
              </motion.div>

              {/* Bottom info */}
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                <div className="translate-y-1.5 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  <div className="text-white/45 text-xs font-mono mb-1.5">{p.cat} — {p.year}</div>
                  <div className="text-white font-bold text-lg">{p.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-12 text-center"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <motion.button
            className="border border-white/12 text-white px-8 py-4 rounded-full text-sm cursor-pointer"
            whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            View All Projects →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
