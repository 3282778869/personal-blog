import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'

const root = resolve(import.meta.dirname, '..')
const port = 4300 + Math.floor(Math.random() * 400)
const baseURL = `http://127.0.0.1:${port}`
const screenshotDir = resolve(root, 'artifacts/verification')
const browserCandidates = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'
]
const executablePath = browserCandidates.find((candidate) => existsSync(candidate))

if (!executablePath) {
  throw new Error('No local Chromium browser found for Playwright verification.')
}

const server = spawn('node', ['.output/server/index.mjs'], {
  cwd: root,
  env: {
    ...process.env,
    HOST: '127.0.0.1',
    PORT: String(port)
  },
  stdio: ['ignore', 'pipe', 'pipe']
})

let serverLog = ''
server.stdout.on('data', (chunk) => {
  serverLog += chunk.toString()
})
server.stderr.on('data', (chunk) => {
  serverLog += chunk.toString()
})

try {
  await waitForServer(baseURL)
  await mkdir(screenshotDir, { recursive: true })

  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox']
  })
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 })
  const consoleErrors = []
  const badResponses = []

  desktop.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text())
    }
  })
  desktop.on('response', (response) => {
    if (response.status() >= 400) {
      badResponses.push(`${response.status()} ${response.url()}`)
    }
  })

  await desktop.goto(baseURL, { waitUntil: 'networkidle' })
  await desktop.waitForTimeout(1400)
  await desktop.screenshot({ path: resolve(screenshotDir, 'desktop-home.png'), fullPage: false })
  await desktop.mouse.click(720, 460)
  await desktop.waitForTimeout(180)
  const burstCount = await desktop.locator('.click-burst').count()
  await desktop.evaluate(() => window.scrollTo({ top: document.body.scrollHeight * 0.55, behavior: 'instant' }))
  await desktop.waitForTimeout(900)
  await desktop.screenshot({ path: resolve(screenshotDir, 'desktop-scroll.png'), fullPage: false })
  const revealedCards = await desktop.locator('.tech-card').count()
  const visibleTimelineItems = await desktop.locator('.timeline__item').count()

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    deviceScaleFactor: 2
  })
  await mobile.goto(baseURL, { waitUntil: 'networkidle' })
  await mobile.waitForTimeout(1400)
  await mobile.screenshot({ path: resolve(screenshotDir, 'mobile-home.png'), fullPage: false })
  await mobile.evaluate(() => window.scrollTo({ top: document.body.scrollHeight * 0.42, behavior: 'instant' }))
  await mobile.waitForTimeout(900)
  await mobile.screenshot({ path: resolve(screenshotDir, 'mobile-scroll.png'), fullPage: false })
  const mobileOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)

  await browser.close()

  const result = {
    ok:
      consoleErrors.length === 0 &&
      badResponses.length === 0 &&
      burstCount >= 1 &&
      revealedCards === 6 &&
      visibleTimelineItems === 3 &&
      !mobileOverflow,
    desktopScreenshot: 'artifacts/verification/desktop-home.png',
    desktopScrollScreenshot: 'artifacts/verification/desktop-scroll.png',
    mobileScreenshot: 'artifacts/verification/mobile-home.png',
    mobileScrollScreenshot: 'artifacts/verification/mobile-scroll.png',
    burstCount,
    revealedCards,
    visibleTimelineItems,
    mobileOverflow,
    consoleErrors,
    badResponses
  }

  console.log(JSON.stringify(result, null, 2))

  if (!result.ok) {
    process.exitCode = 1
  }
} finally {
  server.kill()
}

async function waitForServer(url) {
  for (let index = 0; index < 60; index += 1) {
    try {
      const response = await fetch(url)

      if (response.ok) {
        return
      }
    } catch {
      await new Promise((resolveDelay) => setTimeout(resolveDelay, 500))
    }
  }

  throw new Error(`Server did not start. Last log: ${serverLog.slice(-1000)}`)
}
