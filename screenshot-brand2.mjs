import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)

// First determine exact BrandStory pin start
// Scroll step by step to find where BrandStory section is pinned
const findBrandStory = async () => {
  for (let y = 14000; y <= 22000; y += 500) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
    await page.waitForTimeout(200)
    const scrollY = await page.evaluate(() => window.scrollY)
    const hasText = await page.evaluate(() => {
      const el = document.querySelector('[data-brand-start]')
      return el ? el.getBoundingClientRect().top : null
    })
  }
}

// Just try various y positions with long waits
const shots = [
  { name: 'brand-y16k', y: 16000 },
  { name: 'brand-y17k', y: 17000 },
  { name: 'brand-y17.5k', y: 17500 },
  { name: 'brand-y18k', y: 18000 },
  { name: 'brand-y19k', y: 19000 },
  { name: 'brand-y20k', y: 20000 },
]

for (const s of shots) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), s.y)
  await page.waitForTimeout(3000)  // wait longer for scrub:1.2 to settle
  await page.screenshot({ path: `C:/Users/Administrator/AppData/Local/Temp/${s.name}.png` })
  console.log(`✓ ${s.name}`)
}

await browser.close()
console.log('\nDone!')
