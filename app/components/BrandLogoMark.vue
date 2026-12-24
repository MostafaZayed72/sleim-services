<script setup lang="ts">
interface Props {
  slug: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const sizeClasses = computed(() => {
  if (props.size === 'sm') return 'h-10 px-3'
  if (props.size === 'lg') return 'h-16 px-6'
  return 'h-14 px-4'
})
</script>

<template>
  <div
    :class="[
      'inline-flex items-center justify-center rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-700/80 dark:bg-slate-950/90',
      sizeClasses,
    ]"
    dir="ltr"
  >
    <!-- TOSHIBA -->
    <svg
      v-if="slug === 'toshiba'"
      viewBox="0 0 180 40"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Toshiba"
    >
      <text
        x="90"
        y="28"
        text-anchor="middle"
        fill="#E60012"
        font-family="Arial Black, Impact, sans-serif"
        font-size="25"
        font-weight="900"
        letter-spacing="2"
      >
        TOSHIBA
      </text>
    </svg>

    <!-- SAMSUNG -->
    <svg
      v-else-if="slug === 'samsung'"
      viewBox="0 0 190 44"
      class="h-7 w-auto sm:h-8"
      role="img"
      aria-label="Samsung"
    >
      <ellipse
        cx="95"
        cy="22"
        rx="84"
        ry="17"
        fill="#1428A0"
        transform="rotate(-4 95 22)"
      />
      <text
        x="95"
        y="27"
        text-anchor="middle"
        fill="#FFFFFF"
        font-family="Arial, Helvetica, sans-serif"
        font-size="18"
        font-weight="800"
        letter-spacing="2.2"
      >
        SAMSUNG
      </text>
    </svg>

    <!-- LG -->
    <svg
      v-else-if="slug === 'lg'"
      viewBox="0 0 120 44"
      class="h-7 w-auto sm:h-8"
      role="img"
      aria-label="LG"
    >
      <circle cx="24" cy="22" r="16" fill="#A50034" />
      <path
        d="M24 12a10 10 0 1 0 10 10h-6"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <circle cx="20" cy="18" r="1.6" fill="#FFFFFF" />
      <path
        d="M24 15v8h4"
        fill="none"
        stroke="#FFFFFF"
        stroke-width="2"
        stroke-linecap="round"
      />
      <text
        x="76"
        y="30"
        text-anchor="middle"
        fill="currentColor"
        class="text-slate-800 dark:text-white"
        font-family="Arial, sans-serif"
        font-size="24"
        font-weight="800"
      >
        LG
      </text>
    </svg>

    <!-- ZANUSSI -->
    <svg
      v-else-if="slug === 'zanussi'"
      viewBox="0 0 180 42"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Zanussi"
    >
      <rect x="6" y="7" width="28" height="28" rx="6" fill="#F5B800" />
      <path
        d="M13 15h14l-14 12h14"
        fill="none"
        stroke="#1E293B"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <text
        x="108"
        y="28"
        text-anchor="middle"
        fill="currentColor"
        class="text-slate-800 dark:text-white"
        font-family="Arial, sans-serif"
        font-size="20"
        font-weight="800"
        letter-spacing="1.2"
      >
        ZANUSSI
      </text>
    </svg>

    <!-- SHARP -->
    <svg
      v-else-if="slug === 'sharp'"
      viewBox="0 0 160 40"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Sharp"
    >
      <text
        x="80"
        y="28"
        text-anchor="middle"
        fill="#E60012"
        font-family="Arial Black, sans-serif"
        font-size="24"
        font-weight="900"
        letter-spacing="2.5"
      >
        SHARP
      </text>
    </svg>

    <!-- FRESH -->
    <svg
      v-else-if="slug === 'fresh'"
      viewBox="0 0 160 40"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Fresh"
    >
      <rect x="8" y="6" width="144" height="28" rx="14" fill="#005AAB" />
      <text
        x="80"
        y="26"
        text-anchor="middle"
        fill="#FFFFFF"
        font-family="Arial, sans-serif"
        font-size="18"
        font-weight="800"
        letter-spacing="3"
      >
        FRESH
      </text>
    </svg>

    <!-- KIRIAZI -->
    <svg
      v-else-if="slug === 'kiriazi'"
      viewBox="0 0 175 40"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Kiriazi"
    >
      <text
        x="87"
        y="28"
        text-anchor="middle"
        fill="#0066B3"
        font-family="Arial, sans-serif"
        font-size="23"
        font-weight="900"
        letter-spacing="2"
      >
        KIRIAZI
      </text>
    </svg>

    <!-- UNIONAIRE -->
    <svg
      v-else-if="slug === 'unionaire'"
      viewBox="0 0 190 40"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Unionaire"
    >
      <text
        x="95"
        y="27"
        text-anchor="middle"
        fill="#0D47A1"
        class="dark:fill-sky-400"
        font-family="Arial, sans-serif"
        font-size="20"
        font-weight="800"
        letter-spacing="1.5"
      >
        UNIONAIRE
      </text>
    </svg>

    <!-- BOSCH -->
    <svg
      v-else-if="slug === 'bosch'"
      viewBox="0 0 175 42"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Bosch"
    >
      <circle cx="24" cy="21" r="14" fill="none" stroke="#64748B" stroke-width="2.5" />
      <rect x="19" y="13" width="10" height="16" rx="2" fill="none" stroke="#64748B" stroke-width="2" />
      <text
        x="104"
        y="28"
        text-anchor="middle"
        fill="#ED1C24"
        font-family="Arial Black, sans-serif"
        font-size="22"
        font-weight="900"
        letter-spacing="1.8"
      >
        BOSCH
      </text>
    </svg>

    <!-- BEKO -->
    <svg
      v-else-if="slug === 'beko'"
      viewBox="0 0 150 42"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Beko"
    >
      <rect x="12" y="6" width="126" height="30" rx="8" fill="#0072CE" />
      <text
        x="75"
        y="28"
        text-anchor="middle"
        fill="#FFFFFF"
        font-family="Arial, sans-serif"
        font-size="22"
        font-weight="900"
        letter-spacing="2"
      >
        beko
      </text>
    </svg>

    <!-- ARISTON -->
    <svg
      v-else-if="slug === 'ariston'"
      viewBox="0 0 180 40"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Ariston"
    >
      <text
        x="90"
        y="27"
        text-anchor="middle"
        fill="#C8102E"
        font-family="Arial, sans-serif"
        font-size="22"
        font-weight="800"
        letter-spacing="2"
      >
        ARISTON
      </text>
    </svg>

    <!-- WHIRLPOOL -->
    <svg
      v-else-if="slug === 'whirlpool'"
      viewBox="0 0 190 42"
      class="h-6 w-auto sm:h-7"
      role="img"
      aria-label="Whirlpool"
    >
      <circle cx="22" cy="21" r="12" fill="none" stroke="#EEB111" stroke-width="3" />
      <text
        x="110"
        y="27"
        text-anchor="middle"
        fill="currentColor"
        class="text-slate-800 dark:text-white"
        font-family="Arial, sans-serif"
        font-size="19"
        font-weight="800"
        letter-spacing="0.8"
      >
        Whirlpool
      </text>
    </svg>
  </div>
</template>
