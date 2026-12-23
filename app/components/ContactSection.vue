<script setup lang="ts">
import { businessInfo } from '~/data/business'

const form = reactive({
  name: '',
  phone: '',
  appliance: 'غسالة ملابس أوتوماتيك',
  brand: '',
  location: '',
  notes: '',
})

const applianceOptions = [
  'غسالة ملابس أوتوماتيك / فوق أوتوماتيك',
  'ثلاجة نوفروست / ديب فريزر',
  'تكييف سبليت / شباك / إنفرتر',
  'بوتاجاز / فرن / سخان',
  'غسالة أطباق / ميكروويف',
  'إصلاح بوردة / كارتة إلكترونية',
]

function submitToWhatsapp() {
  const lines = [
    `السلام عليكم، أريد حجز موعد صيانة من موقع ${businessInfo.fullName}:`,
    form.name ? `• الاسم: ${form.name}` : '',
    form.phone ? `• رقم الهاتف: ${form.phone}` : '',
    `• نوع الجهاز: ${form.appliance}`,
    form.brand ? `• الماركة: ${form.brand}` : '',
    form.location ? `• العنوان / المنطقة: ${form.location}` : '',
    form.notes ? `• وصف العطل: ${form.notes}` : '',
  ].filter(Boolean)

  const message = encodeURIComponent(lines.join('\n'))
  window.open(`${businessInfo.phones[1].whatsapp}?text=${message}`, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section
    id="contact"
    class="border-t border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-navy-900/40"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-[#e56b24]/10 px-4 py-1 text-sm font-semibold text-[#e56b24] dark:bg-[#e8c652]/15 dark:text-[#e8c652]"
        >
          تواصل وحجز فوري
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          سجل بلاغ الصيانة أو اتصل بنا الآن
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          فريق خدمة العملاء متاح يومياً لتلقي طلبات الصيانة وتوجيه أقرب فني لمنزلك.
        </p>
      </div>

      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <!-- Direct Contact Cards -->
        <div class="space-y-5 lg:col-span-5" data-aos="fade-up">
          <div
            v-for="phone in businessInfo.phones"
            :key="phone.display"
            class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div class="text-xs font-semibold text-[#e56b24] dark:text-[#e8c652]">
              {{ phone.label }}
            </div>
            <div
              dir="ltr"
              class="mt-1 text-right text-2xl font-bold tracking-wide text-slate-900 dark:text-white"
            >
              {{ phone.display }}
            </div>
            <div class="mt-4 flex flex-wrap gap-3">
              <a
                :href="phone.tel"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#e56b24] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#d15c18]"
              >
                اتصال مباشر
              </a>
              <a
                :href="phone.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-400"
              >
                واتساب
              </a>
            </div>
          </div>

          <!-- Facebook Pages Card -->
          <div
            class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm font-bold text-slate-900 dark:text-white">
                  صفحاتنا على فيسبوك
                </div>
                <div class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  تابع أحدث أعمال الصيانة والعروض اليومية
                </div>
              </div>
              <span
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0858a6]/10 text-[#0858a6] dark:text-sky-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                  />
                </svg>
              </span>
            </div>
            <div class="mt-4 flex flex-col gap-2">
              <a
                v-for="fb in businessInfo.facebookPages"
                :key="fb.url"
                :href="fb.url"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#0858a6]/40 hover:text-[#0858a6] dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:text-sky-400"
              >
                <span>{{ fb.label }}</span>
                <span>←</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Quick Quote Form -->
        <div
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">
            نموذج تسجيل بلاغ صيانة سريع
          </h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            املأ البيانات وسيتم توجيه رسالتك مباشرة إلى واتساب الدعم الفني لتأكيد الموعد.
          </p>

          <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="submitToWhatsapp">
            <div>
              <label for="customer-name" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                الاسم
              </label>
              <input
                id="customer-name"
                v-model="form.name"
                type="text"
                placeholder="مثال: أحمد محمد"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label for="customer-phone" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                رقم الهاتف
              </label>
              <input
                id="customer-phone"
                v-model="form.phone"
                type="tel"
                dir="ltr"
                placeholder="01xxxxxxxxx"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-right text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label for="appliance-type" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                نوع الجهاز
              </label>
              <select
                id="appliance-type"
                v-model="form.appliance"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option v-for="option in applianceOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <div>
              <label for="brand-name" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                الماركة (إن وجدت)
              </label>
              <input
                id="brand-name"
                v-model="form.brand"
                type="text"
                placeholder="مثال: إل جي، زانوسي، توشيبا..."
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="location" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                المنطقة / العنوان
              </label>
              <input
                id="location"
                v-model="form.location"
                type="text"
                placeholder="مثال: سموحة / سيدي بشر / ميامي / العجمي..."
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="notes" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                وصف العطل
              </label>
              <textarea
                id="notes"
                v-model="form.notes"
                rows="3"
                placeholder="اكتب وصفاً مختصراً للمشكلة أو كود العطل الظاهر على الشاشة..."
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#e56b24] focus:ring-2 focus:ring-[#e56b24]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#e56b24] px-6 py-3.5 text-base font-bold text-white shadow-md shadow-[#e56b24]/25 transition hover:bg-[#d15c18]"
              >
                <span>إرسال البلاغ عبر واتساب الآن</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
