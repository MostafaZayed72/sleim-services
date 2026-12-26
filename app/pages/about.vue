<script setup lang="ts">
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl

useSeoMeta({
  title: `من نحن | ${businessInfo.fullName}`,
  description:
    'تعرف على شركة سليم لصيانة الأجهزة المنزلية (سليم سيرفس) — مركز صيانة مستقل مسجل رسمياً متخصص في صيانة الغسالات والثلاجات والتكييفات والأجهزة المنزلية.',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: `${siteOrigin}/about`,
})

useHead({
  link: [{ rel: 'canonical', href: `${siteOrigin}/about` }],
})
</script>

<template>
  <div class="py-12 sm:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <nav
        class="mb-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        aria-label="مسار التنقل"
      >
        <NuxtLink to="/" class="transition hover:text-[#e56b24] dark:hover:text-[#e8c652]">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-slate-900 dark:text-white">من نحن</span>
      </nav>

      <div
        class="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/80"
      >
        <div class="flex flex-wrap items-center gap-4">
          <BrandLogo size="md" />
          <div>
            <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              من نحن — {{ businessInfo.fullName }}
            </h1>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              مركز صيانة مستقل للأجهزة المنزلية • {{ businessInfo.area }}
            </p>
          </div>
        </div>

        <div class="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
          <p>
            {{ businessInfo.tagline }}
          </p>

          <div
            class="rounded-2xl border border-[#e56b24]/30 bg-[#e56b24]/5 p-4 text-xs leading-relaxed text-slate-800 sm:text-sm dark:border-[#e8c652]/25 dark:bg-[#e8c652]/5 dark:text-slate-200"
          >
            {{ businessInfo.disclaimer }}
          </div>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              البيانات القانونية والرسمية للنشاط
            </h2>
            <ul class="mt-3 grid gap-3 sm:grid-cols-2">
              <li class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div class="text-slate-500 dark:text-slate-400">الاسم التجاري</div>
                <div class="mt-1 font-bold text-slate-900 dark:text-white">سليم سيرفس — شركة سليم لصيانة الأجهزة المنزلية (الموقع الرسمي: talaby.net)</div>
              </li>
              <li class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div class="text-slate-500 dark:text-slate-400">السجل التجاري والبطاقة الضريبية</div>
                <div class="mt-1 font-bold text-slate-900 dark:text-white" dir="ltr">
                  CR: {{ businessInfo.commercialRegister }} | Tax ID: {{ businessInfo.taxNumber }}
                </div>
              </li>
              <li class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:col-span-2 dark:border-slate-800 dark:bg-slate-950/60">
                <div class="text-slate-500 dark:text-slate-400">العنوان الرسمي المسجل</div>
                <div class="mt-1 font-bold text-slate-900 dark:text-white">{{ businessInfo.address }}</div>
              </li>
              <li class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div class="text-slate-500 dark:text-slate-400">ساعات العمل</div>
                <div class="mt-1 font-bold text-slate-900 dark:text-white">{{ businessInfo.workingHours }}</div>
              </li>
              <li class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div class="text-slate-500 dark:text-slate-400">البريد الإلكتروني</div>
                <div class="mt-1 font-bold text-slate-900 dark:text-white" dir="ltr">{{ businessInfo.email }}</div>
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              ماذا نقدم لعملائنا؟
            </h2>
            <p class="mt-2">
              نقدم خدمات الفحص والإصلاح المنزلي للغسالات الأوتوماتيك والفوق أوتوماتيك، الثلاجات والديب فريزر، التكييفات، البوتاجازات والأفران والسخانات، غسالات الأطباق والميكروويف، وإصلاح البوردات الإلكترونية، مع توضيح التكلفة قبل التنفيذ وتسليم ضمان مكتوب لمدة 6 شهور.
            </p>
          </section>

          <div class="flex flex-wrap gap-3 pt-2">
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex items-center gap-2 rounded-xl bg-[#e56b24] px-5 py-3 text-xs font-bold text-white"
            >
              <span>اتصل الآن:</span>
              <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
            </a>
            <a
              :href="businessInfo.phones[1].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-xs font-bold text-white"
            >
              <span>واتساب:</span>
              <span dir="ltr">{{ businessInfo.phones[1].display }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
