import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

// Source of the unmodified publisher artwork, checked 2026-12-23.
// https://apps.apple.com/de/app/splitwise/id458023433
// https://apps.apple.com/de/app/tricount-ausgaben-teilen/id349866256
// https://www.kittysplit.com/en (publisher's 192px icon)
const svg = (width, height, contents) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${contents}</svg>`,
  )

// Use the signet alone. Keep the publishers' square icon shapes where applicable.
const equa = await sharp(
  Buffer.from((await readFile('public/favicon.svg', 'utf8')).replace(/<rect[^>]*\/>/, '')),
  { density: 360 },
)
  .resize(392)
  .png()
  .toBuffer()
const words = svg(
  140,
  90,
  `<text x="70" y="65" text-anchor="middle" fill="#596273"
  font-family="Georgia, serif" font-style="italic" font-size="76">vs.</text>`,
)
const shape = svg(340, 340, '<rect width="340" height="340" rx="76" fill="white"/>')
for (const brand of ['splitwise', 'tricount', 'kittysplit']) {
  const cat = brand === 'kittysplit'
  const asset = sharp('scripts/journal/' + brand + (cat ? '.png' : '.jpg')).resize(340, 340)
  const rival = await (cat ? asset : asset.composite([{ input: shape, blend: 'dest-in' }]))
    .png()
    .toBuffer()
  await sharp({ create: { width: 1440, height: 680, channels: 4, background: 'transparent' } })
    .composite([
      { input: rival, left: 212, top: 170 },
      { input: words },
      { input: equa, left: 856, top: 144 },
    ])
    .webp({ lossless: true })
    .toFile('public/journal/' + brand + '-equa.webp')
}
await sharp('scripts/journal/duel.svg').webp({ quality: 92 }).toFile('public/journal/quizduell.webp')
