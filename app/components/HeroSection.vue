<script setup lang="ts">
import { businessInfo } from '~/data/business'

const heroSlides = [
  {
    src: '/images/service-washing.jpg',
    alt: 'صيانة الغسالات الأوتوماتيك في الإسكندرية - شركة سليم',
  },
  {
    src: '/images/service-fridge.jpg',
    alt: 'صيانة الثلاجات والديب فريزر النوفروست - شركة سليم',
  },
  {
    src: '/images/service-ac.jpg',
    alt: 'صيانة وشحن وتنظيف التكييفات - شركة سليم',
  },
  {
    src: '/images/service-stove.jpg',
    alt: 'صيانة البوتاجازات والأفران - شركة سليم',
  },
  {
    src: '/images/service-dishwasher.jpg',
    alt: 'صيانة غسالات الأطباق والميكروويف - شركة سليم',
  },
  {
    src: '/images/service-electronics.jpg',
    alt: 'إصلاح البوردات الإلكترونية للأجهزة المنزلية - شركة سليم',
  },
]

const activeSlide = ref(0)
let slideTimer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  slideTimer = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % heroSlides.length
  }, 5500)
})

onUnmounted(() => {
  if (slideTimer) {
    clearInterval(slideTimer)
  }
})
</script>

<template>
  <section
    id="hero"
    class="relative flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden bg-navy-950 py-10 sm:py-16 lg:py-20"
  >
    <!-- Responsive Full-Bleed Ken Burns Image Carousel -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        v-for="(slide, idx) in heroSlides"
        :key="slide.src"
        class="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        :class="activeSlide === idx ? 'opacity-100' : 'opacity-0'"
      >
        <img
          :src="slide.src"
          :alt="slide.alt"
          class="h-full w-full object-cover object-center"
          :class="{ 'animate-ken-burns': activeSlide === idx }"
          :loading="idx === 0 ? 'eager' : 'lazy'"
        />
      </div>
    </div>

    <!-- Adaptive Contrast Overlay -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/70 to-navy-950/90 lg:bg-gradient-to-l lg:from-navy-950/92 lg:via-navy-950/75 lg:to-navy-950/55"
    />

    <!-- Subtle Brand Ambient Glow -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#e56b24]/15 blur-3xl"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#0858a6]/20 blur-3xl"
    />

    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Text Content -->
        <div class="text-center lg:col-span-7 lg:text-right" data-aos="fade-up">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-[#e8c652]/40 bg-[#e8c652]/15 px-3.5 py-1 text-xs font-semibold text-[#e8c652] backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-sm"
          >
            <span class="h-2 w-2 animate-pulse rounded-full bg-[#e56b24]" />
            <span>{{ businessInfo.area }} • {{ businessInfo.availability }}</span>
          </div>

          <h1
            class="mt-4 text-3xl font-bold leading-snug text-white sm:mt-6 sm:text-5xl sm:leading-tight"
          >
            {{ businessInfo.name }}
            <span class="block text-[#e8c652]">
              {{ businessInfo.subtitle }}
            </span>
          </h1>

          <p class="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg lg:mx-0">
            {{ businessInfo.tagline }}
          </p>

          <!-- Independent Center Notice Pill -->
          <p class="mx-auto mt-3 max-w-2xl rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-[11px] leading-relaxed text-slate-200 backdrop-blur-sm sm:px-4 sm:text-xs lg:mx-0">
            مركز صيانة مستقل لجميع الأجهزة المنزلية خارج الضمان — لا نتبع الشركات الأم أو التوكيلات الرسمية.
          </p>

          <!-- CTAs -->
          <div class="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4 lg:justify-start">
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex items-center gap-2 rounded-2xl bg-[#e56b24] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#e56b24]/30 transition hover:-translate-y-0.5 hover:bg-[#d15c18] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 sm:h-5 sm:w-5"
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
              <span>اتصل الآن</span>
              <span dir="ltr" class="font-bold">{{ businessInfo.phones[0].display }}</span>
            </a>

            <a
              :href="businessInfo.phones[1].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-base"
            >
              <WhatsappIcon class="h-4 w-4 text-[#25D366] sm:h-5 sm:w-5" />
              <span>واتساب</span>
              <span dir="ltr" class="font-semibold">{{ businessInfo.phones[1].display }}</span>
            </a>
          </div>

          <!-- Highlights Strip -->
          <div class="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-4">
            <div
              v-for="item in businessInfo.highlights"
              :key="item.label"
              class="rounded-2xl border border-white/15 bg-white/10 p-3 text-center backdrop-blur-md sm:p-3.5"
            >
              <div class="text-sm font-bold text-[#e8c652] sm:text-lg">
                {{ item.value }}
              </div>
              <div class="mt-0.5 text-[11px] text-slate-200 sm:text-xs">
                {{ item.label }}
              </div>
            </div>
          </div>

          <!-- Carousel Dots -->
          <div class="mt-5 flex items-center justify-center gap-2 lg:justify-start">
            <button
              v-for="(slide, idx) in heroSlides"
              :key="slide.src"
              type="button"
              :aria-label="`عرض الصورة ${idx + 1}`"
              class="h-1.5 rounded-full transition-all duration-300"
              :class="activeSlide === idx ? 'w-7 bg-[#e56b24]' : 'w-2 bg-white/35 hover:bg-white/60'"
              @click="activeSlide = idx"
            />
          </div>
        </div>

        <!-- Circular Emblem Showcase -->
        <div
          class="hidden flex-col items-center justify-center sm:flex lg:col-span-5"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div class="relative flex items-center justify-center p-4">
            <BrandLogo size="xl" decorative />

            <!-- Floating badge 1 -->
            <div
              class="absolute -bottom-1 right-0 rounded-2xl border border-white/15 bg-navy-950/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:right-2"
            >
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-[#e56b24]/20 text-[#e56b24]">
                  ✓
                </span>
                <div class="text-right">
                  <div class="text-xs font-bold text-white">إصلاح فوري بالمنزل</div>
                  <div class="text-[11px] text-slate-300">فنيون متخصصون في نفس اليوم</div>
                </div>
              </div>
            </div>

            <!-- Floating badge 2 -->
            <div
              class="absolute -top-1 left-0 rounded-2xl border border-white/15 bg-navy-950/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:left-2"
            >
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-[#0858a6]/30 text-sky-300">
                  ★
                </span>
                <div class="text-right">
                  <div class="text-xs font-bold text-white">ضمان مكتوب من شركة سليم</div>
                  <div class="text-[11px] text-slate-300">قطع غيار أصلية 100%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
