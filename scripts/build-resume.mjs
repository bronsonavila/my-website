// Prints resume/resume.html to public/resume.pdf with headless Chrome.
// Usage: pnpm resume [--variant <a|b|c|d>] [--out <path>]
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import puppeteer from 'puppeteer-core'

const { values } = parseArgs({ options: { variant: { type: 'string' }, out: { type: 'string' } } })
const root = new URL('..', import.meta.url)
const file = (path) => fileURLToPath(new URL(path, root))

const footer = `<div style="width:100%;padding:0 0.75in;font:7.5pt Helvetica,sans-serif;color:#66746f;display:flex;justify-content:space-between">
  <span>Bronson Avila – Resume</span>
  <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true
})
try {
  const page = await browser.newPage()
  await page.goto(`file://${file('resume/resume.html')}`, { waitUntil: 'load' })
  if (values.variant) await page.evaluate((v) => (document.documentElement.dataset.v = v), values.variant)
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({
    path: values.out ?? file('public/resume.pdf'),
    format: 'letter',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: footer,
    tagged: true
  })
} finally {
  await browser.close()
}
