<script setup lang="ts">
useSeoMeta({
  title: 'تسجيل دخول لوحة التحكم | شركة سليم',
})

const email = ref('admin')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

onMounted(async () => {
  try {
    const session = await $fetch<{ authenticated: boolean }>('/api/admin/session')
    if (session.authenticated) {
      await navigateTo('/admin')
    }
  } catch {
    // ignore
  }
})

async function handleLogin() {
  loading.value = true
  errorMessage.value = ''

  try {
    await $fetch('/api/admin/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value,
      },
    })
    await navigateTo('/admin')
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage || err?.statusMessage || 'تعذر تسجيل الدخول، تأكد من البيانات'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="flex min-h-[75vh] items-center justify-center px-4 py-14">
    <div
      class="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9 dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="flex flex-col items-center text-center">
        <BrandLogo size="md" />
        <h1 class="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          لوحة تحكم شركة سليم
        </h1>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
          سجل الدخول لإدارة الخدمات، المعرض، آراء العملاء، والمقالات
        </p>
      </div>

      <form class="mt-7 space-y-4" @submit.prevent="handleLogin">
        <div>
          <label for="admin-email" class="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            اسم المستخدم
          </label>
          <input
            id="admin-email"
            v-model="email"
            type="text"
            required
            dir="ltr"
            placeholder="admin"
            class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-left text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label for="admin-password" class="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            كلمة المرور
          </label>
          <input
            id="admin-password"
            v-model="password"
            type="password"
            required
            dir="ltr"
            placeholder="••••••••"
            class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-left text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <p
          v-if="errorMessage"
          class="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300"
        >
          {{ errorMessage }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-2xl bg-[#e56b24] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#e56b24]/25 transition hover:bg-[#d15c18] disabled:opacity-60"
        >
          <span v-if="loading">جاري التحقق...</span>
          <span v-else>دخول إلى لوحة التحكم</span>
        </button>
      </form>
    </div>
  </section>
</template>
