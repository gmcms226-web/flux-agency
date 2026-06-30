import { chromium } from 'playwright'

const browser = await chromium.launch()

// Desktop screenshot
const page = await browser.newPage()
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)

// Hero
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/verify-hero.png' })
console.log('✓ Hero (desktop)')

// Scroll down to see Nav scrolled
await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }))
await page.waitForTimeout(500)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/verify-nav-scrolled.png' })
console.log('✓ Nav scrolled')

// Mobile screenshot
const mobile = await browser.newPage()
await mobile.setViewportSize({ width: 390, height: 844 })
await mobile.goto('http://localhost:5174', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(2000)
await mobile.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/verify-mobile-hero.png' })
console.log('✓ Hero (mobile)')

// Mobile hamburger
await mobile.locator('button[aria-label="메뉴 열기"]').click()
await mobile.waitForTimeout(600)
await mobile.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/verify-mobile-menu.png' })
console.log('✓ Mobile menu')

// Services section (desktop)
await page.evaluate(() => window.scrollTo({ top: 2200, behavior: 'instant' }))
await page.waitForTimeout(800)
await page.screenshot({ path: 'C:/Users/Administrator/AppData/Local/Temp/verify-services.png' })
console.log('✓ Services')

await browser.close()
console.log('\nDone!')
