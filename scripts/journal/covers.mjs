import sharp from 'sharp'

// Source of the unmodified publisher artwork, checked 2026-12-23.
// https://apps.apple.com/de/app/splitwise/id458023433
// https://apps.apple.com/de/app/tricount-ausgaben-teilen/id349866256
// https://www.kittysplit.com/en (publisher's 192px icon)
const pairs = [
  ['splitwise', 'wg-schluessel', 'splitwise.jpg'],
  ['tricount', 'kuestenstrasse', 'tricount.jpg'],
  ['kittysplit', 'openair', 'kittysplit.png'],
]
const svg = (width, height, contents) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${contents}</svg>`,
  )
const shape = '<rect width="360" height="360" rx="82" fill="white"/>'
async function tile(src, size) {
  const logo = await sharp(src).resize(size, size, { fit: 'contain' }).png().toBuffer()
  return sharp(svg(360, 360, shape))
    .composite([{ input: logo }, { input: svg(360, 360, shape), blend: 'dest-in' }])
    .png()
    .toBuffer()
}
const equa = await tile('public/icon.png', 360)
const frame = svg(
  1440,
  960,
  `
  <defs><filter id="shadow" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="22"/>
  </filter></defs>
  <rect width="1440" height="960" fill="#061734" opacity=".14"/>
  <g fill="#071325" opacity=".46" filter="url(#shadow)">
    <rect x="260" y="318" width="360" height="360" rx="82"/>
    <rect x="820" y="318" width="360" height="360" rx="82"/>
    <circle cx="720" cy="490" r="68"/>
  </g>
  <circle cx="720" cy="480" r="68" fill="#141928"/>
  <g fill="white" transform="translate(677 456) skewX(-7)">
    <path d="M4 0h13l11 36L40 0h13L35 49H21z"/>
    <path d="M90 5C83 0 78 -1 70 -1C47 -1 46 23 64 28L74 31C83 34 77 45 57 34L51 43C75 60 103 42 88 25C82 18 64 19 65 13Q66 5 84 14Z"/>
  </g>`,
)
for (const [brand, scene, logo] of pairs) {
  const rival = await tile('scripts/journal/' + logo, brand === 'kittysplit' ? 270 : 360)
  await sharp('public/journal/' + scene + '.webp')
    .resize(1440, 960)
    .composite([
      { input: frame },
      { input: rival, left: 260, top: 300 },
      { input: equa, left: 820, top: 300 },
    ])
    .webp({ quality: 90 })
    .toFile('public/journal/' + brand + '-equa.webp')
}
await sharp('scripts/journal/duel.svg').webp({ quality: 92 }).toFile('public/journal/quizduell.webp')
