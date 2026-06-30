import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// 가로 스크롤 섹션 진입 — 패널별 정확한 스냅 위치로
// 각 패널은 pinned section 내에서 1440px 단위로 이동
// 섹션 시작 스크롤 y ≈ 3200, 각 패널 간격 ≈ 1440px

const hBase = 3200
const panelW = 1440

for (let i = 0; i < 5; i++) {
  const y = hBase + i * panelW
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
  await page.waitForTimeout(1000)
  await page.screenshot({ path: `C:/Users/Administrator/AppData/Local/Temp/panel-${i+1}.png` })
  console.log(`✓ panel ${i+1} (y=${y})`)
}

// Scene3D
await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }))
await page.waitForTimeout(1200)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/scene3d-final.png' })
console.log('✓ scene3d')

await browser.close()
