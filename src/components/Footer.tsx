const links: Record<string, string[]> = {
  "서비스":  ["브랜드 아이덴티티", "웹 디자인", "개발", "모션 & 3D"],
  "회사":    ["소개", "작업물", "프로세스", "채용"],
  "소셜":    ["Twitter", "Instagram", "LinkedIn", "Dribbble"],
}

export function Footer() {
  return (
    <footer className="bg-[#0c0c0c] border-t border-white/5 px-5 sm:px-8 md:px-12 py-14 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-14 md:mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="text-white font-black text-2xl tracking-tighter mb-4">
              FLUX<span className="text-[#B8FF40]">.</span>
            </div>
            <p className="text-white/25 text-sm leading-relaxed max-w-[200px]">
              한 프로젝트씩, 디지털의 미래를 만들어갑니다.
            </p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <div className="text-white/18 text-xs font-mono uppercase tracking-widest mb-5">{category}</div>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/35 text-sm hover:text-white transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
          <p className="text-white/18 text-xs">© 2024 FLUX 디지털 에이전시. 모든 권리 보유.</p>
          <p className="text-white/18 text-xs">서울에서 ✦ 로 제작</p>
        </div>
      </div>
    </footer>
  )
}
