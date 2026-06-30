export function Ticker() {
  const items = [
    "브랜드 전략", "웹 디자인", "모션 디자인",
    "UI/UX", "개발", "크리에이티브 디렉션",
    "디지털 마케팅", "3D & 이머시브",
  ]
  const doubled = [...items, ...items]

  return (
    <div className="py-3.5 bg-[#B8FF40] overflow-hidden flex border-y border-black/10">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-5 px-5 text-black font-bold text-sm uppercase tracking-wider">
            {item}
            <span className="text-black/25 text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
