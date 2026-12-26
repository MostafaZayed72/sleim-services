<script setup lang="ts">
const progress = ref(0)
const isVisible = ref(false)

const radius = 22
const circumference = 2 * Math.PI * radius

const dashOffset = computed(() => {
  return circumference - (progress.value / 100) * circumference
})

function updateScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const docHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
  progress.value = pct
  isVisible.value = scrollTop > 180
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('resize', updateScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('resize', updateScroll)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-4 scale-90 opacity-0"
    enter-to-class="translate-y-0 scale-100 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 scale-100 opacity-100"
    leave-to-class="translate-y-4 scale-90 opacity-0"
  >
    <button
      v-show="isVisible"
      type="button"
      aria-label="العودة إلى أعلى الصفحة"
      title="العودة للأعلى"
      class="group fixed right-5 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-xl shadow-slate-900/15 backdrop-blur-md transition hover:-translate-y-1 hover:text-[#0d9488] dark:bg-navy-900/90 dark:text-slate-100 dark:shadow-black/40 dark:hover:text-[#2dd4bf]"
      @click="scrollToTop"
    >
      <!-- Circular Progress SVG -->
      <svg
        class="h-full w-full -rotate-90"
        viewBox="0 0 52 52"
        aria-hidden="true"
      >
        <circle
          cx="26"
          cy="26"
          :r="radius"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          class="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx="26"
          cy="26"
          :r="radius"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          class="text-[#0d9488] transition-[stroke-dashoffset] duration-75 ease-out dark:text-[#2dd4bf]"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
        />
      </svg>

      <!-- Up Arrow -->
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="absolute h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  </Transition>
</template>
