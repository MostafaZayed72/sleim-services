<script setup lang="ts">
import { brandPageDetails } from '~/data/brands'
import { businessInfo } from '~/data/business'

const route = useRoute()
const slug = computed(() => String(route.params.slug || '').toLowerCase())

const brand = computed(() => brandPageDetails[slug.value])

if (!brand.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'صفحة الماركة غير موجودة',
  })
}

const openFaqIndex = ref<number | null>(0)

function toggleFaq(index: number) {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}

const whatsappUrl = computed(() => {
  const text = encodeURIComponent(brand.value?.whatsappPrefill || '')
  return `${businessInfo.phones[1].whatsapp}?text=${text}`
})

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl

useSeoMeta({
  title: () => brand.value?.seoTitle || businessInfo.fullName,
  description: () => brand.value?.seoDescription || businessInfo.tagline,
  keywords: () => brand.value?.keywords || '',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: () => `${siteOrigin}/brands/${slug.value}`,
  ogTitle: () => brand.value?.seoTitle || businessInfo.fullName,
  ogDescription: () => brand.value?.seoDescription || businessInfo.tagline,
  ogImage: `${siteOrigin}/images/logo.jpg`,
  twitterCard: 'summary_large_image',
  twitterTitle: () => brand.value?.seoTitle || businessInfo.fullName,
  twitterDescription: () => brand.value?.seoDescription || businessInfo.tagline,
  twitterImage: `${siteOrigin}/images/logo.jpg`,
})

useHead({
  link: [{ rel: 'canonical', href: () => `${siteOrigin}/brands/${slug.value}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: `صيانة أجهزة ${brand.value?.nameAr} بالمنزل`,
          provider: {
            '@type': 'LocalBusiness',
            name: businessInfo.fullName,
            telephone: businessInfo.phones[0].display,
            areaServed: 'الإسكندرية، مصر',
          },
          description: brand.value?.seoDescription,
        })
      ),
    },
  ],
})

const steps = [
  {
    num: '1',
    title: 'اتصل أو راسلنا واتساب',
    desc: 'أخبرنا بنوع الجهاز والعطل الظاهر ومنطقتك لتحديد أقرب موعد في نفس اليوم.',
  },
  {
    num: '2',
    title: 'فحص دقيق وتحديد التكلفة',
    desc: 'يفحص الفني الجهاز بأحدث أجهزة القياس ويوضح لك التكلفة كاملة قبل بدء الإصلاح.',
  },
  {
    num: '3',
    title: 'إصلاح فوري وضمان 6 شهور',
    desc: 'يتم الإصلاح بالمنزل بقطع غيار أصلية مع تسليمك شهادة ضمان مكتوبة من شركة سليم.',
  },
]
</script>

<template>
  <div v-if="brand">
    <!-- Hero Landing Section (Google Ads Conversion Optimized) -->
    <section
      class="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-900 via-navy-900 to-navy-950 py-14 text-white sm:py-20 dark:border-slate-800"
    >
      <div
        class="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#e56b24]/15 blur-3xl"
      />
      <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav
          class="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          aria-label="مسار التنقل"
        >
          <NuxtLink to="/" class="transition hover:text-[#e8c652]">الرئيسية</NuxtLink>
          <span>/</span>
          <NuxtLink to="/brands" class="transition hover:text-[#e8c652]">الماركات</NuxtLink>
          <span>/</span>
          <span class="font-semibold text-white">صيانة {{ brand.nameAr }}</span>
        </nav>

        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <div class="flex flex-wrap items-center gap-3">
              <BrandLogo size="sm" />
              <span
                class="inline-flex items-center gap-2 rounded-full border border-[#e8c652]/35 bg-[#e8c652]/10 px-4 py-1.5 text-xs font-semibold text-[#e8c652]"
              >
                شركة سليم • {{ brand.badge }}
              </span>
            </div>

            <h1 class="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">
              {{ brand.heroTitle }}
              <span class="mt-1 block text-[#e8c652]">{{ brand.heroHighlight }}</span>
            </h1>

            <p class="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {{ brand.heroSubtitle }}
            </p>

            <!-- Clear Above-the-Fold Independent Service Disclosure -->
            <div
              class="mt-4 max-w-2xl rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs leading-relaxed text-amber-100"
            >
              تنويه مهم: شركة سليم لصيانة الأجهزة المنزلية مركز صيانة مستقل (خارج الضمان) ولا تتبع شركة {{ brand.nameAr }} أو أي توكيل رسمي.
            </div>

            <!-- Primary Above-the-Fold CTAs -->
            <div class="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                :href="businessInfo.phones[0].tel"
                class="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#e56b24] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-[#e56b24]/30 transition hover:scale-[1.02] hover:bg-[#d15c18]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  />
                </svg>
                <span>اتصل الآن:</span>
                <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
              </a>

              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-[#25D366]/25 transition hover:scale-[1.02] hover:bg-[#20bd5a]"
              >
                <WhatsappIcon class="h-6 w-6" />
                <span>احجز فني عبر واتساب</span>
              </a>
            </div>

            <p class="mt-4 text-xs text-slate-400">
              خدمة عملاء وطوارئ يومياً • بدون مصاريف خفية • الإسكندرية وجميع المحافظات
            </p>
          </div>

          <!-- Right Conversion Card -->
          <div class="lg:col-span-4">
            <div
              class="overflow-hidden rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md"
            >
              <div class="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  :src="brand.heroImage"
                  :alt="`فني صيانة أجهزة ${brand.nameAr}`"
                  class="h-full w-full object-cover"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"
                />
                <span
                  class="absolute bottom-3 right-3 rounded-full bg-[#e56b24] px-3 py-1 text-[11px] font-bold text-white shadow"
                >
                  فحص وإصلاح بالمنزل
                </span>
              </div>

              <div class="p-6">
                <h2 class="text-lg font-bold text-white">
                  احجز موعد صيانة {{ brand.nameAr }} في دقيقة
                </h2>
                <p class="mt-1.5 text-xs leading-relaxed text-slate-300">
                  تواصل مباشر مع فريق الدعم الفني لتحديد أقرب فني متخصص لمنطقتك اليوم.
                </p>

                <div class="mt-4 grid grid-cols-2 gap-2.5">
                  <div
                    v-for="item in brand.highlights"
                    :key="item.label"
                    class="rounded-2xl border border-white/10 bg-white/5 p-3 text-center"
                  >
                    <div class="text-sm font-extrabold text-[#e8c652]">{{ item.value }}</div>
                    <div class="mt-0.5 text-[11px] text-slate-300">{{ item.label }}</div>
                  </div>
                </div>

                <a
                  :href="businessInfo.phones[0].tel"
                  class="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-extrabold text-navy-900 transition hover:bg-slate-100"
                >
                  <span>اطلب زيارة فني الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Appliances & Faults Covered -->
    <section class="py-14 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <span
            class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-xs font-bold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
          >
            تغطية شاملة لأجهزة {{ brand.nameAr }}
          </span>
          <h2 class="mt-3 text-2xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            الأجهزة والأعطال التي نصلحها لـ {{ brand.nameAr }}
          </h2>
          <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">
            نوفر فحصاً إلكترونياً دقيقاً وقطع غيار أصلية لكل جهاز مع شهادة ضمان مكتوبة لمدة 6 شهور.
          </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">
          <article
            v-for="(appliance, idx) in brand.appliances"
            :key="appliance.title"
            class="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-[#e56b24]/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80"
            data-aos="fade-up"
            :data-aos-delay="idx * 80"
          >
            <div>
              <div class="relative aspect-[16/9] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  :src="appliance.image"
                  :alt="appliance.title"
                  class="h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
                <span
                  class="absolute top-3 left-3 rounded-full bg-[#0858a6]/90 px-3 py-1 text-[11px] font-bold text-white shadow backdrop-blur-sm"
                >
                  صيانة بالمنزل
                </span>
              </div>

              <div class="p-6 sm:p-7">
                <h3 class="text-xl font-bold text-slate-900 dark:text-white">
                  {{ appliance.title }}
                </h3>

              <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {{ appliance.description }}
              </p>

              <ul class="mt-5 space-y-2.5">
                <li
                  v-for="fault in appliance.commonFaults"
                  :key="fault"
                  class="flex items-start gap-2.5 text-xs text-slate-700 sm:text-sm dark:text-slate-200"
                >
                  <span
                    class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e56b24]/15 text-[11px] font-bold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
                  >
                    ✓
                  </span>
                  <span>{{ fault }}</span>
                </li>
              </ul>
              </div>
            </div>

            <div class="flex flex-wrap gap-2.5 border-t border-slate-100 px-6 pb-6 pt-4 sm:px-7 sm:pb-7 dark:border-slate-800">
              <a
                :href="businessInfo.phones[0].tel"
                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#e56b24] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#d15c18]"
              >
                <span>اتصل لصيانة هذا الجهاز</span>
              </a>
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-xs font-bold text-[#159947] transition hover:bg-[#25D366]/20 dark:text-[#25D366]"
              >
                <span>واتساب</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3-Step Process -->
    <section
      class="border-y border-slate-200/70 bg-slate-100/70 py-14 sm:py-20 dark:border-slate-800/70 dark:bg-navy-900/40"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            كيف تتم صيانة جهاز {{ brand.nameAr }} في 3 خطوات؟
          </h2>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <div
            v-for="(step, idx) in steps"
            :key="step.num"
            class="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
            data-aos="fade-up"
            :data-aos-delay="idx * 90"
          >
            <div
              class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e56b24]/15 text-lg font-extrabold text-[#e56b24] ring-2 ring-[#e56b24]/25 dark:bg-[#e8c652]/15 dark:text-[#e8c652] dark:ring-[#e8c652]/25"
            >
              {{ step.num }}
            </div>
            <h3 class="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              {{ step.title }}
            </h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              {{ step.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="py-14 sm:py-20">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="text-center" data-aos="fade-up">
          <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            أسئلة شائعة عن صيانة {{ brand.nameAr }}
          </h2>
        </div>

        <div class="mt-8 space-y-3" data-aos="fade-up">
          <div
            v-for="(faq, idx) in brand.faqs"
            :key="faq.question"
            class="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/80"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-slate-900 transition hover:bg-slate-50 sm:text-base dark:text-white dark:hover:bg-slate-800/60"
              @click="toggleFaq(idx)"
            >
              <span>{{ faq.question }}</span>
              <span class="text-lg font-bold text-[#e56b24] dark:text-[#e8c652]">
                {{ openFaqIndex === idx ? '−' : '+' }}
              </span>
            </button>
            <div
              v-if="openFaqIndex === idx"
              class="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm dark:border-slate-800 dark:text-slate-300"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>

        <!-- Strong Bottom CTA Banner -->
        <div
          class="mt-14 rounded-3xl border border-[#e56b24]/30 bg-gradient-to-l from-navy-900 to-slate-900 p-7 text-center text-white shadow-xl sm:p-10"
          data-aos="fade-up"
        >
          <h2 class="text-2xl font-extrabold sm:text-3xl">
            جاهزون لإصلاح جهاز {{ brand.nameAr }} اليوم في منزلك
          </h2>
          <p class="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            تواصل معنا الآن لحجز زيارة فني متخصص مع فحص شامل، قطع غيار أصلية، وضمان مكتوب لمدة 6 شهور.
          </p>

          <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#e56b24] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#d15c18]"
            >
              <span>اتصل الآن:</span>
              <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
            </a>
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#20bd5a]"
            >
              <WhatsappIcon class="h-5 w-5" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>

          <p class="mt-6 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-slate-400">
            {{ businessInfo.disclaimer }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
