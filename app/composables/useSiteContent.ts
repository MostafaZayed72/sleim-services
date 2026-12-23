import { businessInfo, getEgyptTodayDate, type ArticleItem, type GalleryItem, type TestimonialItem } from '~/data/business'

export interface SiteContentResponse {
  source: 'supabase' | 'fallback'
  services: typeof businessInfo.services
  gallery: GalleryItem[]
  testimonials: TestimonialItem[]
  articles: ArticleItem[]
}

export function useSiteContent() {
  const { data, refresh, pending } = useAsyncData<SiteContentResponse>(
    'sleim-site-content',
    () => $fetch<SiteContentResponse>('/api/content'),
    {
      default: () => ({
        source: 'fallback',
        services: businessInfo.services,
        gallery: businessInfo.gallery,
        testimonials: businessInfo.testimonials,
        articles: businessInfo.articles,
      }),
    }
  )

  const services = computed(() => data.value?.services || businessInfo.services)
  const gallery = computed(() => data.value?.gallery || businessInfo.gallery)
  const testimonials = computed(() => data.value?.testimonials || businessInfo.testimonials)
  const articles = computed(() => {
    const list = data.value?.articles || businessInfo.articles
    const today = getEgyptTodayDate()
    return [...list]
      .filter((a) => !a.publishedAt || a.publishedAt <= today)
      .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
  })

  return {
    services,
    gallery,
    testimonials,
    articles,
    refresh,
    pending,
  }
}
