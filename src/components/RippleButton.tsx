import { useRef } from "react"
import type { ReactNode, MouseEvent } from "react"
import { gsap } from "gsap"

interface RippleButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  variant?: "lime" | "dark" | "outline"
  as?: "button" | "a"
  href?: string
  type?: "button" | "submit"
}

const variants = {
  lime:    { base: "bg-[#B8FF40] text-black",                    overlayBg: "bg-black",      overlayText: "text-[#B8FF40]" },
  dark:    { base: "bg-[#111] text-white border border-white/10", overlayBg: "bg-[#B8FF40]", overlayText: "text-black"     },
  outline: { base: "border border-white/20 text-white",          overlayBg: "bg-white",      overlayText: "text-black"     },
}

export function RippleButton({
  children, className = "", onClick, variant = "lime",
  as: Tag = "button", href, type = "button",
}: RippleButtonProps) {
  const containerRef = useRef<HTMLElement>(null)
  const overlayRef   = useRef<HTMLSpanElement>(null)

  const v = variants[variant]

  const getXY = (e: MouseEvent) => {
    const rect = (containerRef.current as HTMLElement).getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left)  / rect.width)  * 100,
      y: ((e.clientY - rect.top)   / rect.height) * 100,
    }
  }

  const handleEnter = (e: MouseEvent) => {
    const { x, y } = getXY(e)
    const ov = overlayRef.current!
    gsap.killTweensOf(ov)
    gsap.set(ov, { clipPath: `circle(0% at ${x}% ${y}%)` })
    gsap.to(ov,  { clipPath: `circle(150% at ${x}% ${y}%)`, duration: 0.52, ease: "power2.out" })
  }

  const handleLeave = (e: MouseEvent) => {
    const { x, y } = getXY(e)
    const ov = overlayRef.current!
    gsap.killTweensOf(ov)
    gsap.to(ov,  { clipPath: `circle(0% at ${x}% ${y}%)`, duration: 0.42, ease: "power2.in" })
  }

  const props: Record<string, unknown> = {
    className: `relative overflow-hidden inline-flex items-center justify-center cursor-pointer select-none rounded-full font-bold ${v.base} ${className}`,
    onMouseEnter: handleEnter,
    onMouseLeave: handleLeave,
    onClick,
  }
  if (Tag === "button") props.type = type
  if (Tag === "a")      props.href = href

  return (
    <Tag ref={containerRef as React.RefObject<HTMLButtonElement>} {...(props as any)}>
      {/* Default label */}
      <span className="relative z-10 flex items-center gap-2 pointer-events-none">{children}</span>

      {/* Ripple overlay: contains background + inverted text — both clipped together */}
      <span
        ref={overlayRef}
        className={`absolute inset-0 z-20 ${v.overlayBg} flex items-center justify-center`}
        style={{ clipPath: "circle(0% at 50% 50%)" }}
        aria-hidden
      >
        <span className={`flex items-center gap-2 font-bold pointer-events-none ${v.overlayText}`}>
          {children}
        </span>
      </span>
    </Tag>
  )
}
