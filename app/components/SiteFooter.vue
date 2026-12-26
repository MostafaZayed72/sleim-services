<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <footer class="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-navy-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div class="flex items-center gap-4">
          <BrandLogo size="md" />
          <div>
            <div class="text-base font-bold text-slate-900 dark:text-white">
              {{ businessInfo.fullName }}
            </div>
            <p class="mt-1 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {{ businessInfo.tagline }}
            </p>
            <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {{ businessInfo.address }} • سجل تجاري: <span dir="ltr">{{ businessInfo.commercialRegister }}</span> • رقم ضريبي: <span dir="ltr">{{ businessInfo.taxNumber }}</span> • <a :href="`mailto:${businessInfo.email}`" class="hover:underline" dir="ltr">{{ businessInfo.email }}</a>
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
          <a
            :href="businessInfo.phones[0].tel"
            dir="ltr"
            class="font-semibold text-slate-700 transition hover:text-[#e56b24] dark:text-slate-300 dark:hover:text-[#e8c652]"
          >
            {{ businessInfo.phones[0].display }}
          </a>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <a
            :href="businessInfo.phones[1].whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            class="font-semibold text-slate-700 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
          >
            {{ businessInfo.phones[1].display }} (واتساب)
          </a>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <a
            :href="businessInfo.facebookUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-[#0858a6] transition hover:underline dark:text-sky-400"
          >
            فيسبوك
          </a>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <NuxtLink
            to="/about"
            class="font-semibold text-slate-700 transition hover:text-[#e56b24] dark:text-slate-300 dark:hover:text-[#e8c652]"
          >
            من نحن
          </NuxtLink>
          <span class="text-slate-300 dark:text-slate-700">|</span>
          <NuxtLink
            to="/privacy"
            class="font-semibold text-slate-700 transition hover:text-[#e56b24] dark:text-slate-300 dark:hover:text-[#e8c652]"
          >
            سياسة الخصوصية
          </NuxtLink>
        </div>
      </div>

      <!-- Independent Center Legal Disclaimer -->
      <div
        class="mt-8 rounded-2xl border border-[#e56b24]/25 bg-[#e56b24]/5 p-4 text-center text-xs leading-relaxed text-slate-700 dark:border-[#e8c652]/20 dark:bg-[#e8c652]/5 dark:text-slate-300"
      >
        {{ businessInfo.disclaimer }}
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400"
      >
        <p>
          جميع الحقوق محفوظة © {{ new Date().getFullYear() }} {{ businessInfo.fullName }} — {{ businessInfo.area }}
        </p>

        <a
          :href="`https://wa.me/201099658770?text=${encodeURIComponent('مرحباً، أريد الاستفسار عن إنشاء موقع مثل موقع شركة سليم لصيانة الأجهزة المنزلية عبر منصة Zaydex')}`"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 shadow-xs transition-all hover:bg-slate-200 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          dir="ltr"
        >
          <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Powered by</span>
          <img
            src="/images/zaydex/logo.png"
            alt="Zaydex"
            class="h-5 w-auto object-contain transition-transform group-hover:scale-105 dark:hidden"
          />
          <img
            src="/images/zaydex/logo-dark.png"
            alt="Zaydex"
            class="hidden h-5 w-auto object-contain transition-transform group-hover:scale-105 dark:block"
          />
          <span class="text-xs font-black tracking-tight text-slate-900 dark:text-white">Zaydex</span>
        </a>
      </div>
    </div>
  </footer>
</template>
