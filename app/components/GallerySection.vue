<script setup lang="ts">
import { businessInfo, type GalleryItem } from '~/data/business'

const { gallery } = useSiteContent()

const selectedCategory = ref('الكل')
const activePhoto = ref<GalleryItem | null>(null)

const categories = computed(() => {
  const unique = new Set(gallery.value.map((item) => item.category))
  return ['الكل', ...Array.from(unique)]
})

const filteredGallery = computed(() => {
  if (selectedCategory.value === 'الكل') {
    return gallery.value
  }
  return gallery.value.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <section id="gallery" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#0d9488]/10 px-4 py-1 text-sm font-semibold text-[#0d9488] dark:bg-[#2dd4bf]/15 dark:text-[#2dd4bf]"
        >
          معرض الأعمال والمعدات
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          لقطات من أعمال الصيانة الميدانية
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          شاهد تجهيزات فريقنا الهندسي وأجهزة الفحص والقياس المستخدمة في صيانة الأجهزة المنزلية.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="mt-8 flex flex-wrap items-center justify-center gap-2.5" data-aos="fade-up">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full px-4 py-2 text-sm font-medium transition"
          :class="
            selectedCategory === cat
              ? 'bg-[#0d9488] font-bold text-white shadow-sm shadow-[#0d9488]/25'
              : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0d9488]/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          "
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Gallery Grid -->
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="(item, index) in filteredGallery"
          :key="item.id"
          type="button"
          class="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white text-right shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
          data-aos="fade-up"
          :data-aos-delay="(index % 3) * 100"
          @click="activePhoto = item"
        >
          <div class="aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              :src="item.src"
              :alt="item.alt"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <div
            class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/60 to-transparent p-5 pt-12"
          >
            <span
              class="inline-block rounded-full bg-[#2dd4bf] px-3 py-0.5 text-[11px] font-bold text-slate-950"
            >
              {{ item.category }}
            </span>
            <h3 class="mt-2 text-base font-bold text-white">
              {{ item.title }}
            </h3>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div
      v-if="activePhoto"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
      @click.self="activePhoto = null"
    >
      <div
        class="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700 bg-navy-950 shadow-2xl"
      >
        <button
          type="button"
          aria-label="إغلاق الصورة"
          class="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-[#0d9488]"
          @click="activePhoto = null"
        >
          ✕
        </button>
        <img
          :src="activePhoto.src"
          :alt="activePhoto.alt"
          class="max-h-[75vh] w-full bg-black object-contain"
        />
        <div class="flex items-center justify-between gap-4 p-5 text-white">
          <div>
            <span class="text-xs font-semibold text-[#2dd4bf]">{{ activePhoto.category }}</span>
            <h3 class="text-lg font-bold">{{ activePhoto.title }}</h3>
          </div>
          <a
            :href="businessInfo.phones[1].whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="shrink-0 rounded-xl bg-[#0d9488] px-4 py-2 text-xs font-bold text-white hover:bg-[#0f766e]"
          >
            اطلب صيانة مماثلة
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
