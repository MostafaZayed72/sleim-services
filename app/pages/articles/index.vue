<script setup lang="ts">
import { businessInfo, getPublishedArticles } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const ogImageUrl = `${siteOrigin}/images/logo.jpg`
const canonicalUrl = `${siteOrigin}/articles`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: `المقالات ونصائح صيانة الأجهزة المنزلية | ${businessInfo.fullName}`,
  description:
    'مقالات وإرشادات عملية حول صيانة الغسالات الأوتوماتيك، الثلاجات النوفروست، التكييفات، البوتاجازات، وكيفية الحفاظ على الأجهزة المنزلية.',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: `${siteOrigin}/articles`,
  ogTitle: `المقالات ونصائح صيانة الأجهزة المنزلية | ${businessInfo.fullName}`,
  ogDescription:
    'دليلك الشامل لصيانة الأجهزة المنزلية واكتشاف الأعطال مبكراً والحفاظ على كفاءة التشغيل.',
  ogImage: ogImageUrl,
  ogImageAlt: `المقالات ونصائح صيانة الأجهزة المنزلية | ${businessInfo.fullName}`,
  twitterCard: 'summary_large_image',
  twitterTitle: `المقالات ونصائح صيانة الأجهزة المنزلية | ${businessInfo.fullName}`,
  twitterDescription:
    'دليلك الشامل لصيانة الأجهزة المنزلية واكتشاف الأعطال مبكراً والحفاظ على كفاءة التشغيل.',
  twitterImage: ogImageUrl,
})

const publishedArticles = computed(() => getPublishedArticles())

const selectedCategory = ref('الكل')

const categories = computed(() => {
  const unique = new Set(publishedArticles.value.map((a) => a.category))
  return ['الكل', ...Array.from(unique)]
})

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'الكل') {
    return publishedArticles.value
  }
  return publishedArticles.value.filter((a) => a.category === selectedCategory.value)
})
</script>

<template>
  <div class="py-12 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400" aria-label="مسار التنقل">
        <NuxtLink to="/" class="transition hover:text-[#e56b24] dark:hover:text-[#e8c652]">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-slate-900 dark:text-white">المقالات</span>
      </nav>

      <!-- Header -->
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-sm font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          المدونة والمقالات
        </span>
        <h1 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          مقالات ونصائح صيانة الأجهزة المنزلية
        </h1>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          دليلك العملي للحفاظ على الغسالات والثلاجات والتكييفات والأفران وتجنب الأعطال المفاجئة.
        </p>
      </div>

      <!-- Category Filter -->
      <div class="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-medium transition"
          :class="
            selectedCategory === cat
              ? 'bg-[#e56b24] font-bold text-white shadow-sm shadow-[#e56b24]/25'
              : 'border border-slate-200 bg-white text-slate-700 hover:border-[#e56b24]/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          "
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Articles Grid -->
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <article
          v-for="(article, index) in filteredArticles"
          :key="article.id"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
          data-aos="fade-up"
          :data-aos-delay="index * 80"
        >
          <NuxtLink :to="`/articles/${article.slug}`" class="block aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              :src="article.image"
              :alt="article.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </NuxtLink>

          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs">
                <span
                  class="rounded-full bg-[#e56b24]/10 px-3 py-1 font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
                >
                  {{ article.category }}
                </span>
                <span class="text-slate-500 dark:text-slate-400">
                  {{ article.readTime }}
                </span>
              </div>

              <h2 class="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                <NuxtLink :to="`/articles/${article.slug}`" class="transition hover:text-[#e56b24] dark:hover:text-[#e8c652]">
                  {{ article.title }}
                </NuxtLink>
              </h2>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ article.excerpt }}
              </p>
            </div>

            <NuxtLink
              :to="`/articles/${article.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0858a6] transition hover:text-[#e56b24] dark:text-[#e8c652]"
            >
              <span>اقرأ المقال كاملاً</span>
              <span>←</span>
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>
