<script setup lang="ts">
import { serviceCategoriesList } from '~/data/services'
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl

useSeoMeta({
  title: `أقسام صيانة الأجهزة المنزلية | ${businessInfo.fullName}`,
  description:
    'أقسام صيانة متخصصة في المنزل: صيانة الغسالات الأوتوماتيك، الثلاجات والديب فريزر، التكييفات، البوتاجازات والأفران، غسالات الأطباق والميكروويف بضمان 6 شهور.',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: `${siteOrigin}/services`,
})

useHead({
  link: [{ rel: 'canonical', href: `${siteOrigin}/services` }],
})
</script>

<template>
  <div class="py-12 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav
        class="mb-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        aria-label="مسار التنقل"
      >
        <NuxtLink to="/" class="transition hover:text-[#0d9488] dark:hover:text-[#2dd4bf]">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-slate-900 dark:text-white">أقسام الصيانة</span>
      </nav>

      <!-- Header -->
      <div class="mx-auto max-w-3xl text-center">
        <span
          class="inline-block rounded-full bg-[#0d9488]/10 px-4 py-1 text-sm font-semibold text-[#0d9488] dark:bg-[#2dd4bf]/15 dark:text-[#2dd4bf]"
        >
          خدمات الصيانة المنزلية
        </span>
        <h1 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          اختر قسم الصيانة المناسب لجهازك
        </h1>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          {{ businessInfo.disclaimer }}
        </p>
      </div>

      <!-- Services Directory Grid -->
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="cat in serviceCategoriesList"
          :key="cat.slug"
          :to="`/services/${cat.slug}`"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0d9488]/60 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/80"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              :src="cat.image"
              :alt="cat.heroTitle"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            <span
              class="absolute bottom-3 right-3 rounded-full bg-[#0d9488] px-3 py-1 text-[11px] font-bold text-white"
            >
              {{ cat.badge }}
            </span>
          </div>

          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <h2 class="text-xl font-bold text-slate-900 group-hover:text-[#0d9488] dark:text-white dark:group-hover:text-[#2dd4bf]">
                {{ cat.nameAr }}
              </h2>
              <p class="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ cat.heroSubtitle }}
              </p>
            </div>

            <div class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0284c7] dark:text-[#2dd4bf]">
              <span>عرض التفاصيل وحجز فني</span>
              <span>←</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
