import { readFileSync } from 'node:fs'
import { films } from '../src/films.js'

// Both renders use the same timed text as the native player.
export function readCaptions() {
  const captions = {}
  for (const { base } of Object.values(films)) {
    for (const lang of ['de', 'en']) {
      const file = base + '.' + lang + '.vtt'
      const text = readFileSync(new URL('../public' + file, import.meta.url), 'utf8')
      const [header, ...blocks] = text.trim().split(/\r?\n\r?\n/)
      if (header !== 'WEBVTT' || !blocks.length) throw Error(file)
      captions[file] = blocks.map(block => {
        const [range, ...lines] = block.split(/\r?\n/)
        const [start] = range.split(' --> ')
        const seconds = start.split(':').reduce((n, part) => n * 60 + Number(part), 0)
        if (!Number.isFinite(seconds) || !lines.length) throw Error(file + ' ' + range)
        return [seconds, lines.join(' ')]
      })
    }
  }
  return captions
}
