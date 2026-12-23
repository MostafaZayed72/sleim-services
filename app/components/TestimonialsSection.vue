<script setup lang="ts">
import { businessInfo } from '~/data/business'

const topRowReviews = computed(() => {
  const half = Math.ceil(businessInfo.testimonials.length / 2)
  return businessInfo.testimonials.slice(0, half)
})

const bottomRowReviews = computed(() => {
  const half = Math.ceil(businessInfo.testimonials.length / 2)
  const rest = businessInfo.testimonials.slice(half)
  return rest.length ? rest : businessInfo.testimonials
})
</script>

<template>
  <section
    id="testimonials"
    class="overflow-hidden border-y border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-navy-900/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-sm font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          آراء عملائنا
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          ماذا يقول عملاؤنا عن خدماتنا؟
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          ثقة عملائنا في صيانة الأجهزة المنزلية هي أكبر شهادة على التزامنا بالدقة والأمانة وسرعة الاستجابة.
        </p>
      </div>
    </div>

    <!-- Dual-row opposing marquee -->
    <div class="relative mt-12 space-y-6">
      <!-- Edge fade masks -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-100 to-transparent sm:w-28 dark:from-navy-950"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-100 to-transparent sm:w-28 dark:from-navy-950"
      />

      <!-- Row 1: Right to Left -->
      <div class="marquee-group overflow-hidden" dir="ltr">
        <div class="animate-marquee-rtl flex w-max gap-5">
          <article
            v-for="(review, idx) in [...topRowReviews, ...topRowReviews]"
            :key="`row1-${review.id}-${idx}`"
            dir="rtl"
            class="flex w-[310px] shrink-0 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#e56b24]/50 sm:w-[370px] dark:border-slate-800 dark:bg-slate-900/85"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1 text-[#e8c652]" aria-label="تقييم ٥ من ٥">
                  <svg
                    v-for="star in review.rating"
                    :key="star"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    />
                  </svg>
                </div>
                <span class="rounded-full bg-[#0858a6]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0858a6] dark:bg-sky-500/15 dark:text-sky-300">
                  عميل موثق
                </span>
              </div>

              <p class="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                "{{ review.quote }}"
              </p>
            </div>

            <div
              class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800"
            >
              <div>
                <div class="text-sm font-bold text-slate-900 dark:text-white">
                  {{ review.name }}
                </div>
                <div class="text-xs text-slate-500 dark:text-slate-400">
                  {{ review.area }}
                </div>
              </div>
              <span
                class="rounded-full bg-[#e56b24]/10 px-3 py-1 text-xs font-medium text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
              >
                {{ review.service }}
              </span>
            </div>
          </article>
        </div>
      </div>

      <!-- Row 2: Left to Right -->
      <div class="marquee-group overflow-hidden" dir="ltr">
        <div class="animate-marquee-ltr flex w-max gap-5">
          <article
            v-for="(review, idx) in [...bottomRowReviews, ...bottomRowReviews]"
            :key="`row2-${review.id}-${idx}`"
            dir="rtl"
            class="flex w-[310px] shrink-0 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0858a6]/50 sm:w-[370px] dark:border-slate-800 dark:bg-slate-900/85"
          >
            <div>
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1 text-[#e8c652]" aria-label="تقييم ٥ من ٥">
                  <svg
                    v-for="star in review.rating"
                    :key="star"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    />
                  </svg>
                </div>
                <span class="rounded-full bg-[#0858a6]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0858a6] dark:bg-sky-500/15 dark:text-sky-300">
                  عميل موثق
                </span>
              </div>

              <p class="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                "{{ review.quote }}"
              </p>
            </div>

            <div
              class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800"
            >
              <div>
                <div class="text-sm font-bold text-slate-900 dark:text-white">
                  {{ review.name }}
                </div>
                <div class="text-xs text-slate-500 dark:text-slate-400">
                  {{ review.area }}
                </div>
              </div>
              <span
                class="rounded-full bg-[#e56b24]/10 px-3 py-1 text-xs font-medium text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
              >
                {{ review.service }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
