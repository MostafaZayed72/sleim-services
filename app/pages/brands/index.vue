<script setup lang="ts">
import { allBrands } from '~/data/brands'
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl

useSeoMeta({
  title: 'الماركات والشركات التي نقدم لها الصيانة | شركة سليم',
  description:
    'تعرف على جميع الماركات العالمية والمحلية التي يتخصص فنيو شركة سليم في صيانتها بالمنزل: توشيبا، سامسونج، إل جي، زانوسي، شارب، فريش، كريازي، يونيون إير، بوش، بيكو، أريستون، ويرلبول.',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: `${siteOrigin}/brands`,
  ogTitle: 'الماركات التي نقدم لها الصيانة | شركة سليم لصيانة الأجهزة المنزلية',
  ogDescription:
    'مركز صيانة مستقل متخصص في إصلاح جميع الماركات العالمية والمحلية بالمنزل مع قطع غيار أصلية وضمان 6 شهور.',
  ogImage: `${siteOrigin}/images/logo.jpg`,
})

useHead({
  link: [{ rel: 'canonical', href: `${siteOrigin}/brands` }],
})

function getBrandWhatsappUrl(brandNameAr: string) {
  const msg = encodeURIComponent(`مرحباً شركة سليم، أرغب في حجز صيانة لجهاز ${brandNameAr} بالمنزل.`)
  return `${businessInfo.phones[1].whatsapp}?text=${msg}`
}
</script>

<template>
  <div class="py-12 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav
        class="mb-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        aria-label="مسار التنقل"
      >
        <NuxtLink to="/" class="transition hover:text-[#e56b24] dark:hover:text-[#e8c652]">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-slate-900 dark:text-white">الماركات</span>
      </nav>

      <!-- Header -->
      <div class="mx-auto max-w-3xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1.5 text-xs font-bold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          مركز صيانة مستقل • خارج الضمان
        </span>
        <h1 class="mt-4 text-3xl font-bold text-slate-900 sm:text-5xl dark:text-white">
          الماركات التي نصلحها في منزلك
        </h1>
        <p class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          فنيون متخصصون في صيانة وإصلاح جميع الماركات العالمية والمحلية بأحدث أجهزة الفحص، قطع غيار أصلية، وضمان مكتوب لمدة 6 شهور في الإسكندرية وجميع المحافظات.
        </p>
      </div>

      <!-- Brands Grid -->
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(brand, idx) in allBrands"
          :key="brand.slug"
          class="group relative flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900/80"
          :class="
            brand.hasDedicatedPage
              ? 'border-[#e56b24]/45 ring-1 ring-[#e56b24]/15 dark:border-[#e8c652]/40 dark:ring-[#e8c652]/15'
              : 'border-slate-200 dark:border-slate-800'
          "
          data-aos="fade-up"
          :data-aos-delay="(idx % 3) * 80"
        >
          <div>
            <div class="flex items-start justify-between gap-3">
              <div
                class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-extrabold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                dir="ltr"
              >
                <span class="h-2.5 w-2.5 rounded-full bg-[#e56b24]" />
                <span>{{ brand.nameEn }}</span>
              </div>
              <span
                v-if="brand.hasDedicatedPage"
                class="rounded-full bg-[#e56b24]/10 px-3 py-1 text-[11px] font-bold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
              >
                صفحة متخصصة
              </span>
            </div>

            <div class="mt-5 flex items-baseline justify-between gap-2">
              <h2 class="text-xl font-bold text-slate-900 dark:text-white">
                صيانة {{ brand.nameAr }}
              </h2>
              <span dir="ltr" class="text-xs font-bold tracking-wider text-slate-400">
                {{ brand.nameEn }}
              </span>
            </div>

            <p class="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {{ brand.summary }}
            </p>

            <div class="mt-4 flex flex-wrap gap-1.5">
              <span
                v-for="item in brand.appliances"
                :key="item"
                class="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {{ item }}
              </span>
            </div>
          </div>

          <!-- Action CTA -->
          <div class="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
            <NuxtLink
              v-if="brand.hasDedicatedPage"
              :to="`/brands/${brand.slug}`"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#e56b24] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#e56b24]/20 transition hover:bg-[#d15c18]"
            >
              <span>دخول صفحة صيانة {{ brand.nameAr }}</span>
              <span>←</span>
            </NuxtLink>

            <div v-else class="flex gap-2">
              <a
                :href="businessInfo.phones[0].tel"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0858a6] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#064585]"
              >
                <span>اتصل الآن</span>
              </a>
              <a
                :href="getBrandWhatsappUrl(brand.nameAr)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#20bd5a]"
              >
                <span>واتساب</span>
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Disclaimer + Bottom CTA -->
      <div
        class="mt-14 rounded-3xl border border-[#0858a6]/25 bg-gradient-to-l from-navy-900 to-slate-900 p-7 text-white shadow-xl sm:p-10"
        data-aos="fade-up"
      >
        <div class="grid items-center gap-6 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <h2 class="text-2xl font-bold sm:text-3xl">
              لم تجد جهازك أو تحتاج استشارة فنية فورية؟
            </h2>
            <p class="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {{ businessInfo.disclaimer }}
            </p>
          </div>
          <div class="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#e56b24] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#d15c18]"
            >
              <span>اتصل:</span>
              <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
            </a>
            <a
              :href="businessInfo.phones[1].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#20bd5a]"
            >
              <span>واتساب مباشر</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
