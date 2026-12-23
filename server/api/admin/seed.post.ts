import { businessInfo } from '~/data/business'
import { requireAdmin } from '../../utils/auth'
import { requireSupabaseAdmin } from '../../utils/supabase'

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const supabase = requireSupabaseAdmin()

  const servicesRows = businessInfo.services.map((s, idx) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    image: s.image,
    icon: s.icon,
    sort_order: idx + 1,
  }))

  const galleryRows = businessInfo.gallery.map((g, idx) => ({
    id: g.id,
    src: g.src,
    title: g.title,
    category: g.category,
    alt: g.alt,
    sort_order: idx + 1,
  }))

  const testimonialsRows = businessInfo.testimonials.map((t, idx) => ({
    id: t.id,
    name: t.name,
    area: t.area,
    service: t.service,
    rating: t.rating,
    quote: t.quote,
    sort_order: idx + 1,
  }))

  const articlesRows = businessInfo.articles.map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title,
    category: a.category,
    read_time: a.readTime,
    published_at: a.publishedAt,
    image: a.image,
    excerpt: a.excerpt,
    seo_title: a.seoTitle,
    seo_description: a.seoDescription,
    keywords: a.keywords,
    content: a.content,
    sections: a.sections || [],
  }))

  const [sRes, gRes, tRes, aRes] = await Promise.all([
    supabase.from('services').upsert(servicesRows, { onConflict: 'id' }),
    supabase.from('gallery').upsert(galleryRows, { onConflict: 'id' }),
    supabase.from('testimonials').upsert(testimonialsRows, { onConflict: 'id' }),
    supabase.from('articles').upsert(articlesRows, { onConflict: 'id' }),
  ])

  const errors = [sRes.error, gRes.error, tRes.error, aRes.error].filter(Boolean)
  if (errors.length > 0) {
    throw createError({
      statusCode: 500,
      statusMessage: errors.map((e) => e?.message).join(' | '),
    })
  }

  return {
    ok: true,
    counts: {
      services: servicesRows.length,
      gallery: galleryRows.length,
      testimonials: testimonialsRows.length,
      articles: articlesRows.length,
    },
  }
})
