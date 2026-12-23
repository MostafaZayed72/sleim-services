<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section
    id="why-us"
    class="border-y border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-navy-900/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- 3 Pillars -->
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-sm font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          لماذا شركة سليم؟
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          ثلاث ركائز نلتزم بها في كل زيارة صيانة
        </h2>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <div
          v-for="(pillar, idx) in businessInfo.pillars"
          :key="pillar.title"
          class="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          data-aos="fade-up"
          :data-aos-delay="idx * 100"
        >
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e56b24]/15 text-xl font-bold text-[#e56b24] ring-2 ring-[#e56b24]/30 dark:bg-[#e8c652]/15 dark:text-[#e8c652] dark:ring-[#e8c652]/30"
          >
            {{ idx + 1 }}
          </div>
          <h3 class="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
            {{ pillar.title }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {{ pillar.description }}
          </p>
        </div>
      </div>

      <!-- Appliances Covered + Independent Disclaimer Banner -->
      <div
        class="mt-12 overflow-hidden rounded-3xl border border-[#0858a6]/30 bg-gradient-to-l from-navy-900 to-slate-900 p-8 text-white shadow-xl sm:p-10 dark:border-[#e8c652]/25 dark:from-navy-900 dark:to-slate-950"
        data-aos="fade-up"
      >
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <span
              class="inline-block rounded-full bg-[#e8c652]/15 px-3.5 py-1 text-xs font-semibold text-[#e8c652]"
            >
              مركز صيانة مستقل • تغطية شاملة
            </span>
            <h3 class="mt-3 text-2xl font-bold sm:text-3xl">
              الأجهزة التي نصلحها في منزلك بضمان 12 شهراً
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {{ businessInfo.disclaimer }}
            </p>
            <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">
              <li
                v-for="item in businessInfo.appliancesList"
                :key="item"
                class="flex items-center gap-2 text-sm text-slate-200"
              >
                <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e56b24] text-xs font-bold text-white">
                  ✓
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              :href="businessInfo.phones[1].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#e56b24] px-6 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:bg-[#d15c18] lg:w-auto"
            >
              أرسل صورة العطل عبر واتساب
            </a>
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/70 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800 lg:w-auto"
            >
              <span>اتصل على:</span>
              <span dir="ltr">{{ businessInfo.phones[0].display }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
