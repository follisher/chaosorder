import { defineConfig, type HeadConfig } from 'vitepress'
import { assetUrl, assetBaseUrl } from './theme/assets.ts'
import { siteUrl, homeTitle, homeDescription, homeStructuredData } from './seo.mts'

const base = process.env.SITE_BASE || '/'
export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '混沌与秩序 ChaosOrder',
  description: homeDescription,
  srcExclude: ['README.md', 'public/**'],
  sitemap: {
    hostname: `${siteUrl}${base}`,
    transformItems: items => items.filter(item => !item.url.endsWith('404.html')),
  },
  head: [
    ['link', { rel: 'icon', href: assetUrl('/app-icon.png') }],
    ['link', { rel: 'apple-touch-icon', href: assetUrl('/app-icon.png') }],
    ['link', { rel: 'preconnect', href: new URL(assetBaseUrl).origin, crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#131209' }],
  ],
  transformHead({ page, pageData, title, description }) {
    const outputPath = page.replace(/\.md$/, '.html')
    const is404 = pageData.isNotFound || outputPath === '404.html'
    const isHome = outputPath === 'index.html'
    const canonical = new URL(`${base}${isHome ? '' : outputPath}`, siteUrl).href
    const pageTitle = isHome ? homeTitle : title
    const pageDescription = description || homeDescription
    const image = assetUrl('/app-icon.png')
    const head: HeadConfig[] = [
      ['meta', { name: 'robots', content: is404 ? 'noindex, follow' : 'index, follow, max-image-preview:large' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: '混沌与秩序 ChaosOrder' }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: '1024' }],
      ['meta', { property: 'og:image:height', content: '1024' }],
      ['meta', { property: 'og:image:alt', content: '混沌与秩序 App 图标' }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['meta', { name: 'twitter:image', content: image }],
      ['meta', { name: 'twitter:image:alt', content: '混沌与秩序 App 图标' }],
    ]
    if (!is404) head.push(['link', { rel: 'canonical', href: canonical }], ['meta', { property: 'og:url', content: canonical }])
    const schema = isHome ? homeStructuredData : pageData.frontmatter.layout === 'privacy' ? {
      '@context': 'https://schema.org', '@type': 'WebPage', url: canonical,
      name: pageTitle, description: pageDescription, inLanguage: 'zh-CN',
      isPartOf: { '@id': `${siteUrl}/#website` },
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: '隐私政策', item: canonical },
      ] },
    } : null
    if (schema) head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')])
    return head
  },
  appearance: false,
})
