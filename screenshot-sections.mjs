import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// ScrollStory - phase 1 (around y=9900 based on prev session)
await page.evaluate(() => window.scrollTo({ top: 10100, behavior: 'instant' }))
await page.waitForTimeout(2500)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/ss-story1.png' })
console.log('✓ ScrollStory phase1')

// ScrollStory phase 3 - cards
await page.evaluate(() => window.scrollTo({ top: 12500, behavior: 'instant' }))
await page.waitForTimeout(2500)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/ss-story3.png' })
console.log('✓ ScrollStory phase3 cards')

// ScrollStory phase 4 - values
await page.evaluate(() => window.scrollTo({ top: 13700, behavior: 'instant' }))
await page.waitForTimeout(2500)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/ss-story4.png' })
console.log('✓ ScrollStory phase4 values')

// BrandStory - chapter 1
await page.evaluate(() => window.scrollTo({ top: 15500, behavior: 'instant' }))
await page.waitForTimeout(2500)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/ss-brand1.png' })
console.log('✓ BrandStory chapter1')

// BrandStory - chapter 2
await page.evaluate(() => window.scrollTo({ top: 17700, behavior: 'instant' }))
await page.waitForTimeout(2500)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/ss-brand2.png' })
console.log('✓ BrandStory chapter2')

// Mobile BrandStory
const mobile = await browser.newPage()
await mobile.setViewportSize({ width: 390, height: 844 })
await mobile.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(1500)
await mobile.evaluate(() => window.scrollTo({ top: 9000, behavior: 'instant' }))
await mobile.waitForTimeout(2500)
await mobile.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/ss-mobile-brand.png' })
console.log('✓ Mobile BrandStory')

await browser.close()
console.log('\nDone!')
