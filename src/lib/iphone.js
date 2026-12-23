// Set this one value after confirming the public Equa listing in App Store Connect.
// The header, both badges, app metadata and the FAQs share this release switch.
export function storeListing(link) {
  if (!link) return ''
  if (!/^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[\w%-]+\/)?id[1-9]\d{5,12}\/?$/.test(link)) {
    throw new Error('Expected the verified public Equa URL on apps.apple.com without tracking parameters')
  }
  return link
}
export const appStoreUrl = storeListing('')
