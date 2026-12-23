export function storeListing(link) {
  if (!link) return ''
  if (!/^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[\w%-]+\/)?id[1-9]\d{5,12}\/?$/.test(link)) {
    throw new Error('Expected the verified public Equa URL on apps.apple.com without tracking parameters')
  }
  return link
}
export const appStoreUrl = storeListing('')

export function playListing(link) {
  if (!link) return ''
  if (!/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[A-Za-z]\w*(?:\.[A-Za-z]\w*)+$/.test(link)) {
    throw new Error('Expected the verified public Equa listing on play.google.com without tracking parameters')
  }
  return link
}
export const googlePlayUrl = playListing('')
export const storeLinks = [appStoreUrl, googlePlayUrl].filter(Boolean)

export function releaseText(lang) {
  const de = lang === 'de'
  if (appStoreUrl && googlePlayUrl) return de ? 'Equa gibt es für iPhone und Android.' : 'Equa is available on iPhone and Android.'
  if (appStoreUrl) return de ? 'Equa gibt es für iPhone. Android folgt bald.' : 'Equa is available on iPhone. Android is coming soon.'
  if (googlePlayUrl) return de ? 'Equa gibt es für Android. Die iPhone-App folgt bald.' : 'Equa is available on Android. The iPhone app is coming soon.'
  return de ? 'Equa kommt für iPhone und Android. Ein Starttermin steht noch nicht fest.' : 'Equa is coming to iPhone and Android. We don’t have a release date yet.'
}
