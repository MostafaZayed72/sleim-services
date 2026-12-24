<script setup lang="ts">
import { businessInfo } from '~/data/business'

const mobileMenuOpen = ref(false)

const navLinks = [
  { label: 'الرئيسية', to: '/#hero' },
  { label: 'خدماتنا', to: '/#services' },
  { label: 'الماركات', to: '/brands' },
  { label: 'معرض الأعمال', to: '/#gallery' },
  { label: 'آراء العملاء', to: '/#testimonials' },
  { label: 'المقالات', to: '/articles' },
  { label: 'تواصل معنا', to: '/#contact' },
]

function closeMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-navy-950/85"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
      <!-- Brand -->
      <NuxtLink
        to="/"
        aria-label="شركة سليم لصيانة الأجهزة المنزلية"
        class="flex items-center gap-3 focus:outline-none"
      >
        <BrandLogo size="md" />
        <div class="hidden sm:block">
          <div class="text-sm font-bold text-slate-900 dark:text-white">
            {{ businessInfo.name }}
          </div>
          <div class="text-xs font-medium text-[#e56b24] dark:text-[#e8c652]">
            {{ businessInfo.subtitle }}
          </div>
        </div>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden items-center gap-2 lg:flex" aria-label="التنقل الرئيسي">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-xl px-3.5 py-2 text-[15px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#e56b24] dark:text-slate-100 dark:hover:bg-white/10 dark:hover:text-[#e8c652]"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-2.5">
        <a
          :href="businessInfo.phones[0].tel"
          class="hidden items-center gap-2 rounded-xl bg-[#e56b24] px-4 py-2.5 text-[15px] font-bold text-white shadow-sm shadow-[#e56b24]/25 transition hover:bg-[#d15c18] sm:inline-flex"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
            />
          </svg>
          <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
        </a>

        <ThemeToggle />

        <!-- Mobile menu button -->
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          :aria-expanded="mobileMenuOpen"
          aria-label="فتح القائمة"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg
            v-if="!mobileMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Nav Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-navy-950"
    >
      <nav class="flex flex-col gap-3" aria-label="قائمة الجوال">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#e56b24] dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-[#e8c652]"
          @click="closeMenu"
        >
          {{ link.label }}
        </NuxtLink>
        <a
          :href="businessInfo.phones[0].tel"
          class="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#e56b24] px-4 py-2.5 text-sm font-semibold text-white"
          @click="closeMenu"
        >
          <span>اتصل الآن:</span>
          <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
        </a>
      </nav>
    </div>
  </header>
</template>
