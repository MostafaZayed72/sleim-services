<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  decorative?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  decorative: false,
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-12 w-12 ring-2',
  md: 'h-14 w-14 sm:h-16 sm:w-16 ring-2',
  lg: 'h-48 w-48 sm:h-56 sm:w-56 ring-4',
  xl: 'h-64 w-64 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px] ring-4',
}
</script>

<template>
  <div class="relative inline-flex items-center justify-center">
    <div
      v-if="decorative"
      aria-hidden="true"
      class="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#e56b24]/30 via-[#e8c652]/20 to-[#0858a6]/25 blur-xl dark:from-[#e56b24]/30 dark:via-[#e8c652]/15 dark:to-[#0858a6]/25"
    />
    <div
      :class="[
        sizeClasses[props.size],
        'relative overflow-hidden rounded-full bg-[#e8c652] ring-[#e56b24]/85 shadow-lg shadow-slate-900/15 transition-all duration-300 dark:ring-[#e8c652]/90 dark:shadow-[#e56b24]/20',
      ]"
    >
      <img
        src="/images/logo.jpg"
        alt="شعار شركة سليم لصيانة الأجهزة المنزلية - Sleim Services"
        class="h-full w-full scale-[1.06] rounded-full object-cover object-center"
        loading="eager"
      />
    </div>
  </div>
</template>
