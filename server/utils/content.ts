import { businessInfo, type ArticleItem, type GalleryItem, type TestimonialItem } from '~/data/business'
import { getSupabaseClient } from './supabase'

export interface ServiceItem {
  id: string
  title: string
  description: string
  image: string
  icon: string
  sort_order?: number
}

function mapArticleFromDb(row: Record<string, any>): ArticleItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category),
    readTime: String(row.read_time || '٤ دقائق قراءة'),
    publishedAt: String(row.published_at || ''),
    image: String(row.image || '/images/logo.jpg'),
    excerpt: String(row.excerpt || ''),
    seoTitle: String(row.seo_title || row.title || ''),
    seoDescription: String(row.seo_description || row.excerpt || ''),
    keywords: String(row.keywords || ''),
    content: Array.isArray(row.content) ? row.content : [],
    sections: Array.isArray(row.sections) ? row.sections : [],
  }
}

export async function fetchSiteContent() {
  const client = getSupabaseClient(false)

  if (!client) {
    return {
      source: 'fallback' as const,
      services: businessInfo.services as ServiceItem[],
      gallery: businessInfo.gallery as GalleryItem[],
      testimonials: businessInfo.testimonials as TestimonialItem[],
      articles: businessInfo.articles as ArticleItem[],
    }
  }

  try {
    const [servicesRes, galleryRes, testimonialsRes, articlesRes] = await Promise.all([
      client.from('services').select('*').order('sort_order', { ascending: true }),
      client.from('gallery').select('*').order('sort_order', { ascending: true }),
      client.from('testimonials').select('*').order('sort_order', { ascending: true }),
      client.from('articles').select('*').order('published_at', { ascending: false }),
    ])

    const services =
      !servicesRes.error && servicesRes.data && servicesRes.data.length > 0
        ? (servicesRes.data as ServiceItem[])
        : (businessInfo.services as ServiceItem[])

    const gallery =
      !galleryRes.error && galleryRes.data && galleryRes.data.length > 0
        ? (galleryRes.data as GalleryItem[])
        : (businessInfo.gallery as GalleryItem[])

    const testimonials =
      !testimonialsRes.error && testimonialsRes.data && testimonialsRes.data.length > 0
        ? (testimonialsRes.data as TestimonialItem[])
        : (businessInfo.testimonials as TestimonialItem[])

    const articles =
      !articlesRes.error && articlesRes.data && articlesRes.data.length > 0
        ? articlesRes.data.map(mapArticleFromDb)
        : (businessInfo.articles as ArticleItem[])

    return {
      source: 'supabase' as const,
      services,
      gallery,
      testimonials,
      articles,
    }
  } catch {
    return {
      source: 'fallback' as const,
      services: businessInfo.services as ServiceItem[],
      gallery: businessInfo.gallery as GalleryItem[],
      testimonials: businessInfo.testimonials as TestimonialItem[],
      articles: businessInfo.articles as ArticleItem[],
    }
  }
}
