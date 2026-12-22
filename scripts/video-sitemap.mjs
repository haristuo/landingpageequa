import { films } from '../src/films.js'
import { structuredData } from '../src/lib/seo.js'

const xml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function videoSitemap() {
  const entries = []
  for (const lang of ['de', 'en']) {
    for (const slug of Object.keys(films)) {
      const [page] = JSON.parse(structuredData(lang, slug))['@graph']
      const video = page.mainEntity
      const tags = {
        thumbnail_loc: video.thumbnailUrl,
        title: video.name,
        description: video.description,
        content_loc: video.contentUrl,
        duration: Number(video.duration.slice(2, -1)),
        publication_date: video.uploadDate,
        family_friendly: video.isFamilyFriendly ? 'yes' : 'no',
        requires_subscription: video.isAccessibleForFree ? 'no' : 'yes',
      }
      const fields = Object.entries(tags).map(([name, value]) =>
        '      <video:' + name + '>' + xml(value) + '</video:' + name + '>')
      entries.push(['  <url>', '    <loc>' + xml(page.url) + '</loc>', '    <video:video>',
        ...fields, '    </video:video>', '  </url>'].join('\n'))
    }
  }
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
    ...entries, '</urlset>', '',
  ].join('\n')
}
