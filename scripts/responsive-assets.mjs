// Build smaller delivery variants only. Keep the approved images and their
// aspect ratios intact, including the 2x2 CSS sprite sheets.
import { posts } from '../src/blog.js'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const variants = [
  ...posts.map(post => ['public' + post.image, 'story-' + post.slug, 480, 82]),
  ['public/equa-wordmark.png', 'wordmark', 400, 96],
  ['public/riviera.webp', 'riviera', 820, 84],
  ['public/segelboot.webp', 'segelboot', 1000, 85],
  ['src/assets/season-photos.webp', 'ticket', 448, 90],
  ['src/assets/season-photos.webp', 'seasons', 960, 85],
  ['src/assets/napoli-day.webp', 'napoli', 512, 88],
  ['src/assets/napoli-stickers.webp', 'napoli-art', 680, 88],
  ['src/assets/season-stickers.webp', 'season-art', 680, 88],
]
await mkdir('public/responsive', { recursive: true })
await Promise.all(variants.map(([src, name, width, quality]) =>
  sharp(src).resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 }).toFile('public/responsive/' + name + '.webp')
))
