import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// BrandStory starts at ~15300 (after ScrollStory 5200px pin)
// BrandStory has 5800px pin, so spans 15300 -> 21100
// Chapter 1 active: 0-38% → 15300 + 0-2200
// Chapter 2 active: 38-72% → 15300 + 2200-4200
// Chapter 3 active: 72-100% → 15300 + 4200-5800

const brandBase = 15300

const shots = [
  { name: 'brand-intro',    offset: 600  },
  { name: 'brand-ch1',      offset: 1400 },
  { name: 'brand-ch2',      offset: 3000 },
  { name: 'brand-ch3',      offset: 5000 },
]

for (const s of shots) {
  const y = brandBase + s.offset
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
  await page.waitForTimeout(2000)
  await page.screenshot({ path: `C:/Users/Administrator/AppData/Local/Temp/${s.name}.png` })
  console.log(`✓ ${s.name} (y=${y})`)
}

// Mobile BrandStory ch1
const mobile = await browser.newPage()
await mobile.setViewportSize({ width: 390, height: 844 })
await mobile.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(1500)
// Mobile scroll: layout height is different, try smaller base
await mobile.evaluate(() => window.scrollTo({ top: 10500, behavior: 'instant' }))
await mobile.waitForTimeout(2000)
await mobile.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/brand-mobile-ch1.png' })
console.log('✓ brand-mobile-ch1')

await browser.close()
console.log('\nDone!')
