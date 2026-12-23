<script setup lang="ts">
import { getPublishedArticles } from '~/data/business'

const latestArticles = computed(() => getPublishedArticles().slice(0, 3))
</script>

<template>
  <section id="articles" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-sm font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          المقالات والنصائح
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          نصائح وإرشادات لصيانة الأجهزة المنزلية
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          مقالات عملية تساعدك على تجنب الأعطال المتكررة والحفاظ على كفاءة أجهزتك المنزلية.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article
          v-for="(article, index) in latestArticles"
          :key="article.id"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <NuxtLink
            :to="`/articles/${article.slug}`"
            class="block aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800"
          >
            <img
              :src="article.image"
              :alt="article.title"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </NuxtLink>

          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center justify-between gap-2 text-xs">
                <span
                  class="rounded-full bg-[#e56b24]/10 px-3 py-1 font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
                >
                  {{ article.category }}
                </span>
                <span class="text-slate-500 dark:text-slate-400">
                  {{ article.readTime }}
                </span>
              </div>

              <h3 class="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                <NuxtLink
                  :to="`/articles/${article.slug}`"
                  class="transition hover:text-[#e56b24] dark:hover:text-[#e8c652]"
                >
                  {{ article.title }}
                </NuxtLink>
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ article.excerpt }}
              </p>
            </div>

            <NuxtLink
              :to="`/articles/${article.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0858a6] transition hover:text-[#e56b24] dark:text-[#e8c652]"
            >
              <span>اقرأ المقال كاملاً</span>
              <span>←</span>
            </NuxtLink>
          </div>
        </article>
      </div>

      <div class="mt-10 text-center" data-aos="fade-up">
        <NuxtLink
          to="/articles"
          class="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-xs transition hover:border-[#e56b24] hover:text-[#e56b24] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#e8c652] dark:hover:text-[#e8c652]"
        >
          <span>عرض جميع المقالات</span>
          <span>←</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
