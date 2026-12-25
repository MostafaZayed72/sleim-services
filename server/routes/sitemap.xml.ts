import { getEgyptTodayDate, getPublishedArticles } from '../../app/data/business'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'https://sleimservices.com').replace(/\/$/, '')
  const today = getEgyptTodayDate()

  const staticRoutes = [
    { loc: `${siteUrl}/`, changefreq: 'weekly', priority: '1.0', lastmod: today },
    { loc: `${siteUrl}/brands`, changefreq: 'weekly', priority: '0.9', lastmod: today },
    { loc: `${siteUrl}/brands/toshiba`, changefreq: 'weekly', priority: '0.9', lastmod: today },
    { loc: `${siteUrl}/brands/samsung`, changefreq: 'weekly', priority: '0.9', lastmod: today },
    { loc: `${siteUrl}/articles`, changefreq: 'daily', priority: '0.9', lastmod: today },
    { loc: `${siteUrl}/privacy`, changefreq: 'yearly', priority: '0.5', lastmod: today },
  ]

  const articleRoutes = getPublishedArticles().map((article) => ({
    loc: `${siteUrl}/articles/${article.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: article.publishedAt,
  }))

  const urls = [...staticRoutes, ...articleRoutes]
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return xml
})
