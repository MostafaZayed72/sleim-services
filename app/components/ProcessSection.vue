<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section id="process" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#0d9488]/10 px-4 py-1 text-sm font-semibold text-[#0d9488] dark:bg-[#2dd4bf]/15 dark:text-[#2dd4bf]"
        >
          آلية العمل
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          خطوات منظمة لإصلاح جهازك في نفس اليوم
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          إجراءات واضحة تضمن لك سرعة الاستجابة والشفافية الكاملة من البلاغ حتى استلام شهادة الضمان.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(item, index) in businessInfo.processSteps"
          :key="item.step"
          class="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <div class="flex items-center justify-between">
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0d9488] text-base font-bold text-white shadow-sm shadow-[#0d9488]/25"
            >
              {{ item.step }}
            </span>
            <span class="mr-4 h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>
          <h3 class="mt-5 text-lg font-bold text-slate-900 dark:text-white">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
