<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: 'الصورة',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const uploading = ref(false)
const uploadError = ref('')
const fileInput = ref<HTMLInputElement | null>(null)

async function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  uploading.value = true
  uploadError.value = ''

  try {
    const formData = new FormData()
    formData.append('file', file)
    const res = await $fetch<{ url: string }>('/api/admin/upload', {
      method: 'POST',
      body: formData,
    })
    emit('update:modelValue', res.url)
  } catch (err: any) {
    uploadError.value =
      err?.data?.statusMessage || err?.statusMessage || 'تعذر رفع الصورة إلى كلاودينري'
  } finally {
    uploading.value = false
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
}
</script>

<template>
  <div class="space-y-2">
    <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">
      {{ props.label }}
    </label>

    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div
        v-if="props.modelValue"
        class="h-20 w-32 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
      >
        <img :src="props.modelValue" alt="معاينة" class="h-full w-full object-cover" />
      </div>

      <div class="flex-1 space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handleFileChange"
          />
          <button
            type="button"
            :disabled="uploading"
            class="inline-flex items-center gap-2 rounded-xl bg-[#0858a6] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#064585] disabled:opacity-60"
            @click="fileInput?.click()"
          >
            <span v-if="uploading">جاري الرفع إلى كلاودينري...</span>
            <span v-else>رفع صورة عبر كلاودينري</span>
          </button>

          <span class="text-[11px] text-slate-500 dark:text-slate-400">
            أو أدخل رابط الصورة مباشرة
          </span>
        </div>

        <input
          :value="props.modelValue"
          type="text"
          dir="ltr"
          placeholder="https://res.cloudinary.com/... أو /images/..."
          class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-left text-xs text-slate-900 outline-none transition focus:border-[#e56b24] dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <p v-if="uploadError" class="text-xs font-medium text-rose-600 dark:text-rose-400">
      {{ uploadError }}
    </p>
  </div>
</template>
