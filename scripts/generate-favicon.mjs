import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'

const root = resolve(import.meta.dirname, '..')
const publicDir = resolve(root, 'public')
const svgPath = resolve(publicDir, 'favicon.svg')
const svgMarkup = await readFile(svgPath, 'utf8')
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
  throw new Error('No local Chromium browser found for favicon rendering.')
}

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox']
})

try {
  await renderPng(256, resolve(publicDir, 'favicon-256.png'))
  await renderPng(180, resolve(publicDir, 'apple-touch-icon.png'))

  const icoSizes = [16, 32, 48, 64, 128, 256]
  const icoImages = []

  for (const size of icoSizes) {
    icoImages.push({ size, data: await renderPng(size) })
  }

  await writeFile(resolve(publicDir, 'favicon.ico'), createIco(icoImages))
  console.log('Generated favicon.ico, favicon-256.png, and apple-touch-icon.png')
} finally {
  await browser.close()
}

async function renderPng(size, outputPath) {
  const page = await browser.newPage({
    viewport: { width: size, height: size },
    deviceScaleFactor: 1
  })

  try {
    await page.setContent(
      `<!doctype html><html><head><style>html,body{margin:0;width:${size}px;height:${size}px;background:transparent;overflow:hidden}svg{display:block;width:${size}px;height:${size}px}</style></head><body><div id="icon">${svgMarkup}</div></body></html>`,
      { waitUntil: 'load' }
    )
    await page.locator('#icon').waitFor({ state: 'visible' })
    const buffer = await page.locator('#icon').screenshot({
      path: outputPath,
      omitBackground: true
    })

    return buffer
  } finally {
    await page.close()
  }
}

function createIco(images) {
  const headerSize = 6
  const entrySize = 16
  const directorySize = headerSize + images.length * entrySize
  const totalSize = directorySize + images.reduce((sum, image) => sum + image.data.length, 0)
  const ico = Buffer.alloc(totalSize)

  ico.writeUInt16LE(0, 0)
  ico.writeUInt16LE(1, 2)
  ico.writeUInt16LE(images.length, 4)

  let imageOffset = directorySize

  images.forEach((image, index) => {
    const entryOffset = headerSize + index * entrySize
    const sizeByte = image.size >= 256 ? 0 : image.size

    ico.writeUInt8(sizeByte, entryOffset)
    ico.writeUInt8(sizeByte, entryOffset + 1)
    ico.writeUInt8(0, entryOffset + 2)
    ico.writeUInt8(0, entryOffset + 3)
    ico.writeUInt16LE(1, entryOffset + 4)
    ico.writeUInt16LE(32, entryOffset + 6)
    ico.writeUInt32LE(image.data.length, entryOffset + 8)
    ico.writeUInt32LE(imageOffset, entryOffset + 12)
    image.data.copy(ico, imageOffset)
    imageOffset += image.data.length
  })

  return ico
}
