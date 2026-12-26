<script setup lang="ts">
import { businessInfo } from '~/data/business'

const route = useRoute()
const isServiceLanding = computed(() => route.path.startsWith('/services/'))
</script>

<template>
  <div
    class="fixed left-5 z-40 flex flex-col gap-3"
    :class="isServiceLanding ? 'bottom-20 md:bottom-5' : 'bottom-5'"
  >
    <a
      :href="businessInfo.phones[1].whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      class="animate-contact-shake relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/35 transition hover:scale-105 hover:bg-[#20bd5a] sm:h-13 sm:w-13"
    >
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/60"
      />
      <WhatsappIcon class="h-7 w-7" />
    </a>

    <a
      :href="businessInfo.phones[0].tel"
      aria-label="اتصال مباشر"
      class="animate-contact-shake relative flex h-11 w-11 items-center justify-center rounded-full bg-[#0d9488] text-white shadow-lg shadow-[#0d9488]/35 transition hover:scale-105 hover:bg-[#0f766e] sm:h-13 sm:w-13"
      style="animation-delay: 1.3s"
    >
      <span
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#0d9488]/60"
        style="animation-delay: 0.5s"
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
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
    </a>
  </div>
</template>
