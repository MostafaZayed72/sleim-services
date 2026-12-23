<script setup lang="ts">
useSeoMeta({
  title: 'لوحة تحكم الإدارة | شركة سليم لصيانة الأجهزة المنزلية',
})

type TabKey = 'services' | 'gallery' | 'testimonials' | 'articles'

const activeTab = ref<TabKey>('services')
const checkingAuth = ref(true)
const sessionInfo = ref<{
  authenticated: boolean
  email: string | null
  supabaseConfigured: boolean
  cloudinaryConfigured: boolean
}>({
  authenticated: false,
  email: null,
  supabaseConfigured: false,
  cloudinaryConfigured: false,
})

const services = ref<any[]>([])
const gallery = ref<any[]>([])
const testimonials = ref<any[]>([])
const articles = ref<any[]>([])

const loadingData = ref(false)
const seeding = ref(false)
const statusMessage = ref('')
const errorMessage = ref('')

// Modal / Form state
const showForm = ref(false)
const editingId = ref<string | null>(null)
const saving = ref(false)

const serviceForm = reactive({
  title: '',
  description: '',
  image: '/images/service-washing.jpg',
  icon: 'washing',
  sort_order: 0,
})

const galleryForm = reactive({
  title: '',
  category: 'الغسالات',
  src: '/images/service-washing.jpg',
  alt: '',
  sort_order: 0,
})

const testimonialForm = reactive({
  name: '',
  area: 'سموحة - الإسكندرية',
  service: '',
  rating: 5,
  quote: '',
  sort_order: 0,
})

const articleForm = reactive({
  title: '',
  slug: '',
  category: 'صيانة الغسالات',
  read_time: '٤ دقائق قراءة',
  published_at: new Date().toISOString().slice(0, 10),
  image: '/images/service-washing.jpg',
  excerpt: '',
  contentText: '',
  seo_title: '',
  seo_description: '',
  keywords: '',
})

const iconOptions = [
  { value: 'washing', label: 'غسالة' },
  { value: 'fridge', label: 'ثلاجة' },
  { value: 'ac', label: 'تكييف' },
  { value: 'stove', label: 'بوتاجاز / فرن' },
  { value: 'dishwasher', label: 'غسالة أطباق / ميكروويف' },
  { value: 'tools', label: 'صيانة وإلكترونيات' },
]

async function loadAllData() {
  if (!sessionInfo.value.supabaseConfigured) return
  loadingData.value = true
  errorMessage.value = ''

  try {
    const [s, g, t, a] = await Promise.all([
      $fetch<any[]>('/api/admin/services'),
      $fetch<any[]>('/api/admin/gallery'),
      $fetch<any[]>('/api/admin/testimonials'),
      $fetch<any[]>('/api/admin/articles'),
    ])
    services.value = s
    gallery.value = g
    testimonials.value = t
    articles.value = a
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage || err?.statusMessage || 'تعذر تحميل البيانات من سوبابيز'
  } finally {
    loadingData.value = false
  }
}

onMounted(async () => {
  try {
    const res = await $fetch<typeof sessionInfo.value>('/api/admin/session')
    sessionInfo.value = res
    if (!res.authenticated) {
      await navigateTo('/admin/login')
      return
    }
    await loadAllData()
  } catch {
    await navigateTo('/admin/login')
  } finally {
    checkingAuth.value = false
  }
})

async function handleLogout() {
  await $fetch('/api/admin/logout', { method: 'POST' })
  await navigateTo('/admin/login')
}

async function handleSeed() {
  seeding.value = true
  statusMessage.value = ''
  errorMessage.value = ''
  try {
    await $fetch('/api/admin/seed', { method: 'POST' })
    statusMessage.value = 'تم استيراد جميع البيانات الافتراضية إلى سوبابيز بنجاح!'
    await loadAllData()
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage || err?.statusMessage || 'فشل استيراد البيانات إلى سوبابيز'
  } finally {
    seeding.value = false
  }
}

function openCreate() {
  editingId.value = null
  errorMessage.value = ''
  if (activeTab.value === 'services') {
    Object.assign(serviceForm, {
      title: '',
      description: '',
      image: '/images/service-washing.jpg',
      icon: 'tools',
      sort_order: services.value.length + 1,
    })
  } else if (activeTab.value === 'gallery') {
    Object.assign(galleryForm, {
      title: '',
      category: 'الغسالات',
      src: '/images/service-washing.jpg',
      alt: '',
      sort_order: gallery.value.length + 1,
    })
  } else if (activeTab.value === 'testimonials') {
    Object.assign(testimonialForm, {
      name: '',
      area: 'سموحة - الإسكندرية',
      service: '',
      rating: 5,
      quote: '',
      sort_order: testimonials.value.length + 1,
    })
  } else {
    Object.assign(articleForm, {
      title: '',
      slug: '',
      category: 'نصائح عامة',
      read_time: '٤ دقائق قراءة',
      published_at: new Date().toISOString().slice(0, 10),
      image: '/images/service-washing.jpg',
      excerpt: '',
      contentText: '',
      seo_title: '',
      seo_description: '',
      keywords: '',
    })
  }
  showForm.value = true
}

function openEdit(item: any) {
  editingId.value = item.id
  errorMessage.value = ''
  if (activeTab.value === 'services') {
    Object.assign(serviceForm, {
      title: item.title,
      description: item.description,
      image: item.image,
      icon: item.icon || 'tools',
      sort_order: item.sort_order ?? 0,
    })
  } else if (activeTab.value === 'gallery') {
    Object.assign(galleryForm, {
      title: item.title,
      category: item.category,
      src: item.src,
      alt: item.alt || '',
      sort_order: item.sort_order ?? 0,
    })
  } else if (activeTab.value === 'testimonials') {
    Object.assign(testimonialForm, {
      name: item.name,
      area: item.area,
      service: item.service,
      rating: item.rating ?? 5,
      quote: item.quote,
      sort_order: item.sort_order ?? 0,
    })
  } else {
    Object.assign(articleForm, {
      title: item.title,
      slug: item.slug,
      category: item.category,
      read_time: item.read_time || '٤ دقائق قراءة',
      published_at: item.published_at || new Date().toISOString().slice(0, 10),
      image: item.image,
      excerpt: item.excerpt,
      contentText: Array.isArray(item.content) ? item.content.join('\n\n') : '',
      seo_title: item.seo_title || '',
      seo_description: item.seo_description || '',
      keywords: item.keywords || '',
    })
  }
  showForm.value = true
}

async function saveItem() {
  saving.value = true
  errorMessage.value = ''
  statusMessage.value = ''

  try {
    const endpointBase = `/api/admin/${activeTab.value}`
    const url = editingId.value ? `${endpointBase}/${editingId.value}` : endpointBase
    const method = editingId.value ? 'PUT' : 'POST'

    let body: Record<string, any> = {}
    if (activeTab.value === 'services') {
      body = { ...serviceForm }
    } else if (activeTab.value === 'gallery') {
      body = { ...galleryForm }
    } else if (activeTab.value === 'testimonials') {
      body = { ...testimonialForm }
    } else {
      body = {
        ...articleForm,
        content: articleForm.contentText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean),
      }
    }

    await $fetch(url, { method, body })
    showForm.value = false
    statusMessage.value = editingId.value ? 'تم تحديث العنصر بنجاح' : 'تمت إضافة العنصر بنجاح'
    await loadAllData()
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage || err?.statusMessage || 'حدث خطأ أثناء الحفظ'
  } finally {
    saving.value = false
  }
}

async function deleteItem(id: string) {
  if (!confirm('هل أنت متأكد من حذف هذا العنصر؟')) return
  errorMessage.value = ''
  statusMessage.value = ''

  try {
    await $fetch(`/api/admin/${activeTab.value}/${id}`, { method: 'DELETE' })
    statusMessage.value = 'تم الحذف بنجاح'
    await loadAllData()
  } catch (err: any) {
    errorMessage.value =
      err?.data?.statusMessage || err?.statusMessage || 'حدث خطأ أثناء الحذف'
  }
}
</script>

<template>
  <div class="min-h-[80vh] bg-slate-50 py-10 dark:bg-navy-950">
    <div v-if="checkingAuth" class="py-24 text-center text-sm text-slate-500">
      جاري التحقق من الجلسة...
    </div>

    <div v-else class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Top Bar -->
      <div
        class="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center dark:border-slate-800 dark:bg-slate-900"
      >
        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white">
            لوحة تحكم شركة سليم
          </h1>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            إدارة محتوى الموقع: الخدمات، معرض الأعمال، آراء العملاء، والمقالات
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <button
            v-if="sessionInfo.supabaseConfigured"
            type="button"
            :disabled="seeding"
            class="rounded-xl border border-[#0858a6]/40 bg-[#0858a6]/10 px-4 py-2 text-xs font-bold text-[#0858a6] transition hover:bg-[#0858a6]/20 disabled:opacity-50 dark:text-sky-300"
            @click="handleSeed"
          >
            {{ seeding ? 'جاري الاستيراد...' : 'استيراد البيانات الافتراضية إلى سوبابيز' }}
          </button>

          <NuxtLink
            to="/"
            class="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            عرض الموقع
          </NuxtLink>

          <button
            type="button"
            class="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-700"
            @click="handleLogout"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>

      <!-- Integration Status Badges -->
      <div class="mt-5 grid gap-3 sm:grid-cols-2">
        <div
          class="flex items-center justify-between rounded-2xl border p-4 text-xs"
          :class="
            sessionInfo.supabaseConfigured
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
              : 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
          "
        >
          <span class="font-bold">قاعدة بيانات سوبابيز</span>
          <span>
            {{ sessionInfo.supabaseConfigured ? 'متصل وجاهز ✓' : 'غير مكتمل — أضف المفاتيح في .env' }}
          </span>
        </div>

        <div
          class="flex items-center justify-between rounded-2xl border p-4 text-xs"
          :class="
            sessionInfo.cloudinaryConfigured
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
              : 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
          "
        >
          <span class="font-bold">رفع الصور عبر كلاودينري</span>
          <span>
            {{ sessionInfo.cloudinaryConfigured ? 'متصل وجاهز ✓' : 'غير مكتمل — أضف المفاتيح في .env' }}
          </span>
        </div>
      </div>

      <!-- Alerts -->
      <div
        v-if="statusMessage"
        class="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
      >
        {{ statusMessage }}
      </div>
      <div
        v-if="errorMessage"
        class="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-800 dark:text-rose-300"
      >
        {{ errorMessage }}
      </div>

      <!-- Tabs + Add Button -->
      <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in [
              { key: 'services', label: `الخدمات (${services.length})` },
              { key: 'gallery', label: `معرض الأعمال (${gallery.length})` },
              { key: 'testimonials', label: `آراء العملاء (${testimonials.length})` },
              { key: 'articles', label: `المقالات (${articles.length})` },
            ]"
            :key="tab.key"
            type="button"
            class="rounded-2xl px-4 py-2.5 text-xs font-bold transition sm:text-sm"
            :class="
              activeTab === tab.key
                ? 'bg-[#e56b24] text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-[#e56b24]/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            "
            @click="activeTab = tab.key as TabKey; showForm = false"
          >
            {{ tab.label }}
          </button>
        </div>

        <button
          v-if="sessionInfo.supabaseConfigured"
          type="button"
          class="rounded-2xl bg-[#0858a6] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#064585] sm:text-sm"
          @click="openCreate"
        >
          + إضافة جديد
        </button>
      </div>

      <!-- Form Modal / Card -->
      <div
        v-if="showForm"
        class="mt-6 rounded-3xl border border-[#e56b24]/40 bg-white p-6 shadow-lg dark:border-[#e8c652]/30 dark:bg-slate-900"
      >
        <div class="mb-5 flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white">
            {{ editingId ? 'تعديل العنصر' : 'إضافة عنصر جديد' }}
          </h2>
          <button
            type="button"
            class="rounded-lg px-3 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            @click="showForm = false"
          >
            إلغاء
          </button>
        </div>

        <form class="space-y-4" @submit.prevent="saveItem">
          <!-- Services Form -->
          <template v-if="activeTab === 'services'">
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1 block text-xs font-semibold">عنوان الخدمة</label>
                <input v-model="serviceForm.title" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="mb-1 block text-xs font-semibold">الأيقونة</label>
                  <select v-model="serviceForm.icon" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
                    <option v-for="ic in iconOptions" :key="ic.value" :value="ic.value">{{ ic.label }}</option>
                  </select>
                </div>
                <div>
                  <label class="mb-1 block text-xs font-semibold">الترتيب</label>
                  <input v-model.number="serviceForm.sort_order" type="number" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
                </div>
              </div>
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold">وصف الخدمة</label>
              <textarea v-model="serviceForm.description" required rows="3" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
            </div>
            <AdminImageUpload v-model="serviceForm.image" label="صورة الخدمة" />
          </template>

          <!-- Gallery Form -->
          <template v-else-if="activeTab === 'gallery'">
            <div class="grid gap-4 sm:grid-cols-3">
              <div>
                <label class="mb-1 block text-xs font-semibold">عنوان الصورة</label>
                <input v-model="galleryForm.title" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold">التصنيف</label>
                <input v-model="galleryForm.category" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold">الترتيب</label>
                <input v-model.number="galleryForm.sort_order" type="number" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold">النص البديل للصورة</label>
              <input v-model="galleryForm.alt" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
            </div>
            <AdminImageUpload v-model="galleryForm.src" label="صورة المعرض" />
          </template>

          <!-- Testimonials Form -->
          <template v-else-if="activeTab === 'testimonials'">
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1 block text-xs font-semibold">اسم العميل</label>
                <input v-model="testimonialForm.name" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold">المنطقة</label>
                <input v-model="testimonialForm.area" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold">الخدمة المقدمة</label>
                <input v-model="testimonialForm.service" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="mb-1 block text-xs font-semibold">التقييم (١ إلى ٥)</label>
                  <input v-model.number="testimonialForm.rating" type="number" min="1" max="5" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
                </div>
                <div>
                  <label class="mb-1 block text-xs font-semibold">الترتيب</label>
                  <input v-model.number="testimonialForm.sort_order" type="number" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
                </div>
              </div>
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold">نص رأي العميل</label>
              <textarea v-model="testimonialForm.quote" required rows="3" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
            </div>
          </template>

          <!-- Articles Form -->
          <template v-else>
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1 block text-xs font-semibold">عنوان المقال</label>
                <input v-model="articleForm.title" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold">الرابط المختصر</label>
                <input v-model="articleForm.slug" dir="ltr" placeholder="washing-machine-tips" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-left text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div>
                <label class="mb-1 block text-xs font-semibold">التصنيف</label>
                <input v-model="articleForm.category" required class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="mb-1 block text-xs font-semibold">مدة القراءة</label>
                  <input v-model="articleForm.read_time" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
                </div>
                <div>
                  <label class="mb-1 block text-xs font-semibold">تاريخ النشر</label>
                  <input v-model="articleForm.published_at" type="date" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
                </div>
              </div>
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold">ملخص المقال</label>
              <textarea v-model="articleForm.excerpt" required rows="2" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold">محتوى المقال (افصل بين كل فقرة بسطر فارغ)</label>
              <textarea v-model="articleForm.contentText" rows="5" class="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
            </div>
            <AdminImageUpload v-model="articleForm.image" label="صورة المقال" />
          </template>

          <div class="flex justify-end gap-3 pt-2">
            <button
              type="button"
              class="rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
              @click="showForm = false"
            >
              إلغاء
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="rounded-xl bg-[#e56b24] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#d15c18] disabled:opacity-60"
            >
              {{ saving ? 'جاري الحفظ...' : 'حفظ' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Items List -->
      <div class="mt-6">
        <div v-if="!sessionInfo.supabaseConfigured" class="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          يرجى ملء متغيرات سوبابيز في ملف البيئة وتشغيل ملف قاعدة البيانات في محرر سوبابيز أولاً، ثم أعد تحميل هذه الصفحة.
        </div>

        <div v-else-if="loadingData" class="py-16 text-center text-sm text-slate-500">
          جاري تحميل البيانات...
        </div>

        <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <!-- Services List -->
          <template v-if="activeTab === 'services'">
            <div
              v-for="item in services"
              :key="item.id"
              class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <img :src="item.image" :alt="item.title" class="aspect-[16/9] w-full rounded-xl object-cover" />
                <h3 class="mt-3 text-base font-bold text-slate-900 dark:text-white">{{ item.title }}</h3>
                <p class="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">{{ item.description }}</p>
              </div>
              <div class="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button type="button" class="flex-1 rounded-lg bg-slate-100 py-1.5 text-xs font-semibold hover:bg-slate-200 dark:bg-slate-800" @click="openEdit(item)">تعديل</button>
                <button type="button" class="rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/20" @click="deleteItem(item.id)">حذف</button>
              </div>
            </div>
          </template>

          <!-- Gallery List -->
          <template v-else-if="activeTab === 'gallery'">
            <div
              v-for="item in gallery"
              :key="item.id"
              class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <img :src="item.src" :alt="item.title" class="aspect-[4/3] w-full rounded-xl object-cover" />
                <span class="mt-2 inline-block rounded-full bg-[#e56b24]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#e56b24]">{{ item.category }}</span>
                <h3 class="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{{ item.title }}</h3>
              </div>
              <div class="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button type="button" class="flex-1 rounded-lg bg-slate-100 py-1.5 text-xs font-semibold hover:bg-slate-200 dark:bg-slate-800" @click="openEdit(item)">تعديل</button>
                <button type="button" class="rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/20" @click="deleteItem(item.id)">حذف</button>
              </div>
            </div>
          </template>

          <!-- Testimonials List -->
          <template v-else-if="activeTab === 'testimonials'">
            <div
              v-for="item in testimonials"
              :key="item.id"
              class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-slate-900 dark:text-white">{{ item.name }}</span>
                  <span class="text-[#e8c652]">★ {{ item.rating }}</span>
                </div>
                <div class="mt-0.5 text-[11px] text-slate-500">{{ item.area }} • {{ item.service }}</div>
                <p class="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">"{{ item.quote }}"</p>
              </div>
              <div class="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button type="button" class="flex-1 rounded-lg bg-slate-100 py-1.5 text-xs font-semibold hover:bg-slate-200 dark:bg-slate-800" @click="openEdit(item)">تعديل</button>
                <button type="button" class="rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/20" @click="deleteItem(item.id)">حذف</button>
              </div>
            </div>
          </template>

          <!-- Articles List -->
          <template v-else>
            <div
              v-for="item in articles"
              :key="item.id"
              class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <img :src="item.image" :alt="item.title" class="aspect-[16/9] w-full rounded-xl object-cover" />
                <div class="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                  <span class="font-semibold text-[#e56b24]">{{ item.category }}</span>
                  <span>{{ item.published_at }}</span>
                </div>
                <h3 class="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{{ item.title }}</h3>
                <p class="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">{{ item.excerpt }}</p>
              </div>
              <div class="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button type="button" class="flex-1 rounded-lg bg-slate-100 py-1.5 text-xs font-semibold hover:bg-slate-200 dark:bg-slate-800" @click="openEdit(item)">تعديل</button>
                <button type="button" class="rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/20" @click="deleteItem(item.id)">حذف</button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
