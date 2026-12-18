// Versioned URLs allow long-lived caching without stale screenshots after updates.
export const assetBaseUrl = 'https://chaosorder.site/images/v-835834483ed0'
export function assetUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  return `${assetBaseUrl}/${path.replace(/^\/+/, '')}`
}
