import { downloads } from './theme/downloads.ts'
import { assetUrl } from './theme/assets.ts'

export const siteUrl = 'https://chaosorder.app'
export const homeTitle = '混沌与秩序 ChaosOrder｜免费离线排盘 App：八字、紫微、奇门'
export const homeDescription = '混沌与秩序是一款无广告、免登录、支持离线排盘的免费 App。汇集四柱八字、紫微斗数、奇门遁甲、六壬、六爻、七政四余和古籍阅读，提供 iOS 与 Android 下载。'

// Only describe facts already shown on the page; never fabricate reviews or ratings.
export const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: '混沌与秩序', alternateName: 'ChaosOrder', inLanguage: 'zh-CN' },
    { '@type': 'WebPage', '@id': `${siteUrl}/#webpage`, url: `${siteUrl}/`, name: homeTitle, description: homeDescription, inLanguage: 'zh-CN', isPartOf: { '@id': `${siteUrl}/#website` }, mainEntity: { '@id': `${siteUrl}/#app` } },
    {
      '@type': 'SoftwareApplication', '@id': `${siteUrl}/#app`,
      name: '混沌与秩序', alternateName: 'ChaosOrder', url: `${siteUrl}/`,
      description: homeDescription, applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'iOS, Android', inLanguage: 'zh-CN', isAccessibleForFree: true,
      image: assetUrl('/app-icon.png'),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
      installUrl: downloads.ios, downloadUrl: downloads.android,
      featureList: ['免费排盘', '无广告', '免登录', '核心排盘可离线使用', '四柱八字', '紫微斗数', '奇门遁甲：茅山、置闰、拆补、阴盘排法', '大六壬与小六壬', '六爻', '七政四余', '古籍阅读与摘录笔记'],
      screenshot: ['bazi', 'ziwei', 'qimen', 'liuren-liuyao', 'qizheng', 'books'].map(id => assetUrl(`/screenshots/${id}-01-day.webp`)),
    },
  ],
}
