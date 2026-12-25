<script setup lang="ts">
import { businessInfo } from '~/data/business'

const { services } = useSiteContent()
</script>

<template>
  <section id="services" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-sm font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          خدمات الصيانة
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          صيانة شاملة لجميع الأجهزة المنزلية
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          فريق هندسي وفني مجهز لإصلاح الأعطال في منزلك بدقة وسرعة مع توفير قطع الغيار الأصلية.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(service, index) in services"
          :key="service.id"
          class="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e56b24]/50 hover:shadow-xl hover:shadow-[#e56b24]/5 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-[#e8c652]/50"
          data-aos="fade-up"
          :data-aos-delay="(index % 3) * 100"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              :src="service.image"
              :alt="service.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
            />
            <div
              class="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e56b24] text-white shadow-lg"
            >
              <!-- Washing -->
              <svg
                v-if="service.icon === 'washing'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="2" width="18" height="20" rx="2" />
                <circle cx="12" cy="13" r="5" />
                <path d="M7 6h.01" />
                <path d="M11 6h.01" />
              </svg>

              <!-- Fridge -->
              <svg
                v-else-if="service.icon === 'fridge'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z" />
                <path d="M5 10h14" />
                <path d="M15 7v1" />
                <path d="M15 13v3" />
              </svg>

              <!-- AC -->
              <svg
                v-else-if="service.icon === 'ac'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 2v20" />
                <path d="m17 5-5 3-5-3" />
                <path d="m17 19-5-3-5 3" />
                <path d="M2 12h20" />
                <path d="m5 7 3 5-3 5" />
                <path d="m19 7-3 5 3 5" />
              </svg>

              <!-- Stove -->
              <svg
                v-else-if="service.icon === 'stove'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
              </svg>

              <!-- Dishwasher -->
              <svg
                v-else-if="service.icon === 'dishwasher'"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 8h18" />
                <path d="M7 13h10" />
                <path d="M9 17h6" />
              </svg>

              <!-- Tools / Electronics -->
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
                <path
                  d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
                />
              </svg>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white">
              {{ service.title }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {{ service.description }}
            </p>
          </div>
        </article>
      </div>

      <!-- Brands Serviced Strip -->
      <div
        class="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/70"
        data-aos="fade-up"
      >
        <div class="text-center">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            نقدم خدمات الصيانة لجميع الماركات العالمية والمحلية (خارج الضمان)
          </h3>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            تُذكر أسماء الماركات التالية لتوضيح أنواع الأجهزة التي يتخصص فنيونا في إصلاحها، دون أي تبعية للتوكيلات الرسمية.
          </p>
        </div>

        <div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <template v-for="brand in businessInfo.brandsServiced" :key="brand">
            <NuxtLink
              v-if="brand.includes('Toshiba')"
              to="/brands/toshiba"
              dir="ltr"
              class="rounded-full border border-[#e56b24]/45 bg-[#e56b24]/5 px-4 py-1.5 text-xs font-bold text-[#e56b24] transition hover:bg-[#e56b24] hover:text-white dark:border-[#e8c652]/45 dark:bg-[#e8c652]/10 dark:text-[#e8c652] dark:hover:bg-[#e8c652] dark:hover:text-navy-950"
            >
              {{ brand }}
            </NuxtLink>
            <NuxtLink
              v-else-if="brand.includes('Samsung')"
              to="/brands/samsung"
              dir="ltr"
              class="rounded-full border border-[#0858a6]/45 bg-[#0858a6]/5 px-4 py-1.5 text-xs font-bold text-[#0858a6] transition hover:bg-[#0858a6] hover:text-white dark:border-sky-400/45 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-navy-950"
            >
              {{ brand }}
            </NuxtLink>
            <NuxtLink
              v-else
              to="/brands"
              dir="ltr"
              class="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#0858a6]/50 hover:text-[#0858a6] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#e8c652]/50 dark:hover:text-[#e8c652]"
            >
              {{ brand }}
            </NuxtLink>
          </template>
        </div>

        <div class="mt-5 text-center">
          <NuxtLink
            to="/brands"
            class="inline-flex items-center gap-1.5 text-xs font-bold text-[#0858a6] transition hover:text-[#e56b24] dark:text-[#e8c652]"
          >
            <span>تصفح جميع الماركات التي نصلحها</span>
            <span>←</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
