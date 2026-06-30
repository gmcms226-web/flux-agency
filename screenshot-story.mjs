import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// Find the ScrollStory section by scrolling past HorizontalWork
// HorizontalWork: 5 panels × 1440px ≈ 7200px of extra scroll + starting pos ~2700
// So ScrollStory pin starts roughly at 2700 + 7200 = ~9900px
// Pin duration = 5200px, so section spans 9900 → 15100

// Phase offsets within the pinned section:
// Phase 1 entrance: 0–10%  → +0
// Phase 2 blowout:  20-30% → +1040
// Phase 3 cards:    40-60% → +2080
// Phase 4 values:   65-80% → +3380
// Phase 5 final:    88-100%→ +4576

const storyBase = 9900

const phases = [
  { name: 'story-phase1-entrance', offset: 200  },
  { name: 'story-phase2-blowout',  offset: 1300 },
  { name: 'story-phase3-cards',    offset: 2600 },
  { name: 'story-phase4-values',   offset: 3800 },
  { name: 'story-phase5-final',    offset: 4800 },
]

for (const ph of phases) {
  const y = storyBase + ph.offset
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
  await page.waitForTimeout(900)
  await page.screenshot({ path: `C:/Users/Administrator/AppData/Local/Temp/${ph.name}.png` })
  console.log(`✓ ${ph.name} (y=${y})`)
}

await browser.close()
console.log('\nDone!')
