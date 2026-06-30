import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RippleButton } from "./RippleButton"

const navItems = [
  { label: "작업물", href: "#work" },
  { label: "서비스", href: "#services" },
  { label: "소개",   href: "#about"    },
  { label: "문의",   href: "#contact"  },
]

export function Nav() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <motion.header
        className={`fixed top-0 inset-x-0 z-50 px-5 sm:px-8 md:px-12 py-4 md:py-5 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "bg-[#080808]/90 backdrop-blur-xl border-b border-white/5" : ""
        }`}
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo */}
        <a href="#" className="text-white font-black text-2xl tracking-tighter relative z-10">
          FLUX<span className="text-[#B8FF40]">.</span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((it) => (
            <a key={it.label} href={it.href}
              className="text-white/50 text-sm hover:text-white transition-colors duration-200">
              {it.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <RippleButton variant="lime" className="text-sm px-5 py-2.5">
            프로젝트 시작 →
          </RippleButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <motion.span className="block w-5 h-[1.5px] bg-white origin-center"
            animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.22 }} />
          <motion.span className="block w-5 h-[1.5px] bg-white"
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.18 }} />
          <motion.span className="block w-5 h-[1.5px] bg-white origin-center"
            animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.22 }} />
        </button>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#080808] flex flex-col items-center justify-center gap-2 md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            animate={{ clipPath: "circle(170% at calc(100% - 40px) 36px)" }}
            exit={{    clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {navItems.map((it, i) => (
              <motion.a
                key={it.label}
                href={it.href}
                className="text-white text-[2.8rem] font-black tracking-tight hover:text-[#B8FF40] transition-colors"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.06, duration: 0.4, ease: [0.16,1,0.3,1] }}
                onClick={() => setMenuOpen(false)}
              >
                {it.label}
              </motion.a>
            ))}
            <motion.div className="mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4 }}
            >
              <RippleButton variant="lime" className="text-base px-8 py-4" onClick={() => setMenuOpen(false)}>
                프로젝트 시작 →
              </RippleButton>
            </motion.div>

            {/* Bottom email */}
            <motion.p className="absolute bottom-10 text-white/20 text-xs font-mono"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              hello@fluxagency.com
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
