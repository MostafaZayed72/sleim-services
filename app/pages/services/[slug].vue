<script setup lang="ts">
import { serviceCategories, serviceCategoriesList } from '~/data/services'
import { businessInfo } from '~/data/business'
import { GADS_CONVERSIONS, trackGoogleAdsConversion } from '~/plugins/gtag.client'

const route = useRoute()
const slug = computed(() => String(route.params.slug || '').toLowerCase())
const callbackPhone = ref('')

function requestCallback() {
  const phone = callbackPhone.value.trim()
  if (!phone) return
  const msg = encodeURIComponent(
    `السلام عليكم، أرجو معاودة الاتصال بي بخصوص ${service.value?.nameAr || 'صيانة جهاز منزلي'} على الرقم: ${phone}`
  )
  trackGoogleAdsConversion(GADS_CONVERSIONS.whatsappOrLead)
  window.open(`${businessInfo.phones[1].whatsapp}?text=${msg}`, '_blank', 'noopener,noreferrer')
  callbackPhone.value = ''
}

const service = computed(() => serviceCategories[slug.value])

if (!service.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'قسم الصيانة غير موجود',
  })
}

const otherServices = computed(() =>
  serviceCategoriesList.filter((item) => item.slug !== slug.value).slice(0, 3)
)

const openFaqIndex = ref<number | null>(0)

function toggleFaq(index: number) {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}

const whatsappUrl = computed(() => {
  const text = encodeURIComponent(service.value?.whatsappPrefill || '')
  return `${businessInfo.phones[1].whatsapp}?text=${text}`
})

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl

useSeoMeta({
  title: () => service.value?.seoTitle || businessInfo.fullName,
  description: () => service.value?.seoDescription || businessInfo.tagline,
  keywords: () => service.value?.keywords || '',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: () => `${siteOrigin}/services/${slug.value}`,
  ogTitle: () => service.value?.seoTitle || businessInfo.fullName,
  ogDescription: () => service.value?.seoDescription || businessInfo.tagline,
  ogImage: () => `${siteOrigin}${service.value?.image || '/images/logo.jpg'}`,
  twitterCard: 'summary_large_image',
  twitterTitle: () => service.value?.seoTitle || businessInfo.fullName,
  twitterDescription: () => service.value?.seoDescription || businessInfo.tagline,
})

useHead({
  link: [{ rel: 'canonical', href: () => `${siteOrigin}/services/${slug.value}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: service.value?.heroTitle,
          provider: {
            '@type': 'LocalBusiness',
            name: businessInfo.fullName,
            telephone: businessInfo.phones[0].display,
            areaServed: businessInfo.area,
          },
          description: service.value?.seoDescription,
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
    desc: 'يتم الإصلاح بالمنزل بقطع غيار أصلية مع تسليمك شهادة ضمان مكتوبة من طلبي.',
  },
]
</script>

<template>
  <div v-if="service">
    <!-- Hero Landing Section -->
    <section
      class="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-900 via-navy-900 to-navy-950 py-14 text-white sm:py-20 dark:border-slate-800"
    >
      <div
        class="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#0d9488]/15 blur-3xl"
      />
      <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav
          class="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          aria-label="مسار التنقل"
        >
          <NuxtLink to="/" class="transition hover:text-[#2dd4bf]">الرئيسية</NuxtLink>
          <span>/</span>
          <NuxtLink to="/services" class="transition hover:text-[#2dd4bf]">أقسام الصيانة</NuxtLink>
          <span>/</span>
          <span class="font-semibold text-white">{{ service.nameAr }}</span>
        </nav>

        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="flex flex-wrap items-center gap-3">
              <BrandLogo size="sm" />
              <span
                class="inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/35 bg-[#2dd4bf]/10 px-4 py-1.5 text-xs font-semibold text-[#2dd4bf]"
              >
                طلبي • {{ service.badge }}
              </span>
            </div>

            <h1 class="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">
              {{ service.heroTitle }}
              <span class="mt-1 block text-[#2dd4bf]">{{ service.heroHighlight }}</span>
            </h1>

            <p class="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {{ service.heroSubtitle }}
            </p>

            <!-- Independent Service Disclosure -->
            <div
              class="mt-4 max-w-2xl rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs leading-relaxed text-amber-100"
            >
              {{ businessInfo.disclaimer }}
            </div>

            <!-- Primary Above-the-Fold CTAs -->
            <div class="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                :href="businessInfo.phones[0].tel"
                class="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#0d9488] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-[#0d9488]/30 transition hover:scale-[1.02] hover:bg-[#0f766e]"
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
                class="inline-flex items-center justify-center gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-7 py-4 text-base font-bold text-white transition hover:bg-emerald-500/25"
              >
                <WhatsappIcon class="h-5 w-5 text-[#25D366]" />
                <span>تواصل واتساب:</span>
                <span dir="ltr">{{ businessInfo.phones[1].display }}</span>
              </a>
            </div>

            <!-- Instant 1-Field Callback Form -->
            <form
              class="mt-5 flex max-w-xl flex-col gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md sm:flex-row"
              @submit.prevent="requestCallback"
            >
              <input
                v-model="callbackPhone"
                type="tel"
                required
                dir="ltr"
                placeholder="اكتب رقم موبايلك لمعاودة الاتصال خلال دقائق (01xxxxxxxxx)"
                class="flex-1 rounded-xl border border-white/15 bg-navy-950/70 px-4 py-2.5 text-right text-sm text-white placeholder-slate-300 outline-none focus:border-[#2dd4bf]"
              />
              <button
                type="submit"
                class="shrink-0 rounded-xl bg-[#2dd4bf] px-5 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-[#5eead4]"
              >
                اطلب مكالمة فورية
              </button>
            </form>
          </div>

          <div class="lg:col-span-5">
            <div class="overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-2xl">
              <img
                :src="service.image"
                :alt="service.heroTitle"
                class="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Common Faults & Checks -->
    <section class="py-14 sm:py-20">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              أبرز الأعطال التي نعالجها بالمنزل
            </h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
              يصل إليك الفني المختص في نفس اليوم مع قطع الغيار الأصلية وأجهزة الفحص الدقيقة.
            </p>
            <ul class="mt-6 space-y-3">
              <li
                v-for="fault in service.commonFaults"
                :key="fault"
                class="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
              >
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0d9488] text-xs font-bold text-white">
                  ✓
                </span>
                <span>{{ fault }}</span>
              </li>
            </ul>
          </div>

          <div class="lg:col-span-6">
            <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              ماذا تشمل زيارة الصيانة؟
            </h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
              التزام كامل بالشفافية في الأسعار وتسليم شهادة ضمان مكتوبة لمدة 6 شهور.
            </p>
            <div class="mt-6 space-y-4">
              <div
                v-for="check in service.includedChecks"
                :key="check.title"
                class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
              >
                <h3 class="text-base font-bold text-[#0284c7] dark:text-[#2dd4bf]">
                  {{ check.title }}
                </h3>
                <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {{ check.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3-Step Process -->
    <section class="border-y border-slate-200/70 bg-slate-100/70 py-14 dark:border-slate-800/70 dark:bg-navy-900/40">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          خطوات طلب الخدمة
        </h2>
        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <div
            v-for="step in steps"
            :key="step.num"
            class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
          >
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d9488] text-sm font-bold text-white">
              {{ step.num }}
            </span>
            <h3 class="mt-4 text-lg font-bold text-slate-900 dark:text-white">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section v-if="service.faqs.length" class="py-14 sm:py-20">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          الأسئلة الشائعة
        </h2>
        <div class="mt-8 space-y-3">
          <div
            v-for="(faq, idx) in service.faqs"
            :key="faq.question"
            class="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/80"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 p-5 text-right text-sm font-bold text-slate-900 sm:text-base dark:text-white"
              @click="toggleFaq(idx)"
            >
              <span>{{ faq.question }}</span>
              <span class="text-[#0d9488]">{{ openFaqIndex === idx ? '−' : '+' }}</span>
            </button>
            <div
              v-if="openFaqIndex === idx"
              class="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Services -->
    <section class="border-t border-slate-200/70 bg-slate-50 py-14 dark:border-slate-800/70 dark:bg-navy-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            أقسام صيانة أخرى
          </h2>
          <NuxtLink to="/services" class="text-sm font-bold text-[#0284c7] hover:text-[#0d9488] dark:text-[#2dd4bf]">
            جميع الأقسام ←
          </NuxtLink>
        </div>
        <div class="mt-6 grid gap-5 sm:grid-cols-3">
          <NuxtLink
            v-for="other in otherServices"
            :key="other.slug"
            :to="`/services/${other.slug}`"
            class="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:-translate-y-1 hover:border-[#0d9488]/50 dark:border-slate-800 dark:bg-slate-900"
          >
            <img :src="other.image" :alt="other.nameAr" class="aspect-[16/10] w-full rounded-xl object-cover" />
            <h3 class="mt-3 text-base font-bold text-slate-900 group-hover:text-[#0d9488] dark:text-white">
              {{ other.nameAr }}
            </h3>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Sticky Mobile Conversion Bar -->
    <div
      class="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_25px_rgba(15,23,42,0.12)] backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-navy-950/95"
    >
      <div class="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          :href="businessInfo.phones[0].tel"
          class="flex items-center justify-center gap-2 rounded-xl bg-[#0d9488] px-3 py-3 text-sm font-extrabold text-white shadow-md"
        >
          <span>اتصل الآن</span>
        </a>
        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-3 text-sm font-extrabold text-white shadow-md"
        >
          <WhatsappIcon class="h-4 w-4" />
          <span>واتساب فوري</span>
        </a>
      </div>
    </div>
  </div>
</template>
