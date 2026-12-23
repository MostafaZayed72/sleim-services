import type { CrudConfig } from './crudHandler'

export const servicesCrudConfig: CrudConfig = {
  table: 'services',
  orderBy: 'sort_order',
  ascending: true,
  mapInput: (b) => ({
    id: b.id ? String(b.id).trim() : undefined,
    title: String(b.title || '').trim(),
    description: String(b.description || '').trim(),
    image: String(b.image || '/images/logo.jpg').trim(),
    icon: String(b.icon || 'tools').trim(),
    sort_order: Number(b.sort_order ?? 0),
  }),
}

export const galleryCrudConfig: CrudConfig = {
  table: 'gallery',
  orderBy: 'sort_order',
  ascending: true,
  mapInput: (b) => ({
    id: b.id ? String(b.id).trim() : undefined,
    src: String(b.src || '').trim(),
    title: String(b.title || '').trim(),
    category: String(b.category || 'عام').trim(),
    alt: String(b.alt || b.title || '').trim(),
    sort_order: Number(b.sort_order ?? 0),
  }),
}

export const testimonialsCrudConfig: CrudConfig = {
  table: 'testimonials',
  orderBy: 'sort_order',
  ascending: true,
  mapInput: (b) => ({
    id: b.id ? String(b.id).trim() : undefined,
    name: String(b.name || '').trim(),
    area: String(b.area || 'الإسكندرية').trim(),
    service: String(b.service || '').trim(),
    rating: Math.min(5, Math.max(1, Number(b.rating ?? 5))),
    quote: String(b.quote || '').trim(),
    sort_order: Number(b.sort_order ?? 0),
  }),
}

export const articlesCrudConfig: CrudConfig = {
  table: 'articles',
  orderBy: 'published_at',
  ascending: false,
  mapInput: (b) => {
    const title = String(b.title || '').trim()
    const slug = String(b.slug || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
    return {
      id: b.id ? String(b.id).trim() : undefined,
      slug: slug || `article-${Date.now()}`,
      title,
      category: String(b.category || 'نصائح عامة').trim(),
      read_time: String(b.read_time || b.readTime || '٤ دقائق قراءة').trim(),
      published_at: String(b.published_at || b.publishedAt || new Date().toISOString().slice(0, 10)).trim(),
      image: String(b.image || '/images/logo.jpg').trim(),
      excerpt: String(b.excerpt || '').trim(),
      seo_title: String(b.seo_title || b.seoTitle || title).trim(),
      seo_description: String(b.seo_description || b.seoDescription || b.excerpt || '').trim(),
      keywords: String(b.keywords || '').trim(),
      content: Array.isArray(b.content) ? b.content : [],
      sections: Array.isArray(b.sections) ? b.sections : [],
    }
  },
}
