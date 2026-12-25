<script setup lang="ts">
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl

useSeoMeta({
  title: 'سياسة الخصوصية وشروط الخدمة | شركة سليم لصيانة الأجهزة المنزلية',
  description:
    'تعرف على سياسة الخصوصية وحماية البيانات وشروط تقديم خدمات الصيانة المستقلة لدى شركة سليم لصيانة الأجهزة المنزلية في الإسكندرية وجميع المحافظات.',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: `${siteOrigin}/privacy`,
})

useHead({
  link: [{ rel: 'canonical', href: `${siteOrigin}/privacy` }],
})
</script>

<template>
  <div class="py-12 sm:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <nav
        class="mb-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        aria-label="مسار التنقل"
      >
        <NuxtLink to="/" class="transition hover:text-[#e56b24] dark:hover:text-[#e8c652]">
          الرئيسية
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-slate-900 dark:text-white">سياسة الخصوصية</span>
      </nav>

      <div
        class="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900/80"
      >
        <h1 class="text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          سياسة الخصوصية وشروط الخدمة
        </h1>
        <p class="mt-3 text-sm text-slate-500 dark:text-slate-400">
          {{ businessInfo.fullName }} — {{ businessInfo.area }}
        </p>

        <div class="mt-8 space-y-7 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              1. هوية المركز وطبيعة الخدمة
            </h2>
            <p class="mt-2">
              {{ businessInfo.disclaimer }}
            </p>
          </section>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              2. البيانات التي نجمعها وكيفية استخدامها
            </h2>
            <p class="mt-2">
              عند تواصلك معنا عبر الهاتف أو تطبيق واتساب لحجز زيارة صيانة، نستخدم بيانات الاتصال الخاصة بك (مثل الاسم، رقم الهاتف، العنوان، ونوع الجهاز) فقط لغرض تنسيق موعد الزيارة، تنفيذ أعمال الصيانة المطلوبة، وتقديم خدمة ما بعد الصيانة والضمان.
            </p>
          </section>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              3. حماية البيانات وعدم مشاركتها
            </h2>
            <p class="mt-2">
              نلتزم بالحفاظ على سرية بيانات العملاء وعدم بيعها أو تأجيرها أو مشاركتها مع أي أطراف خارجية غير مرتبطة بتنفيذ خدمة الصيانة المطلوبة.
            </p>
          </section>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              4. ملفات تعريف الارتباط (Cookies) والتحليلات
            </h2>
            <p class="mt-2">
              قد يستخدم الموقع ملفات تعريف الارتباط الأساسية وأدوات قياس الأداء لتحسين تجربة التصفح وقياس جودة الحملات الإعلانية دون جمع أي معلومات مالية أو شخصية حساسة.
            </p>
          </section>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              5. الضمان وشفافية الأسعار
            </h2>
            <p class="mt-2">
              يتم إبلاغ العميل بتكلفة الفحص والإصلاح وقطع الغيار بوضوح قبل البدء في العمل، وتُسلّم شهادة ضمان مكتوبة من شركة سليم لمدة 6 شهور على أعمال الصيانة وقطع الغيار المستبدلة.
            </p>
          </section>

          <section>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">
              6. التواصل معنا
            </h2>
            <p class="mt-2">
              لأي استفسار بخصوص سياسة الخصوصية أو خدمات الصيانة في {{ businessInfo.area }}، يمكنك التواصل معنا مباشرة:
            </p>
            <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
              العنوان: {{ businessInfo.address }} | سجل تجاري: <span dir="ltr">{{ businessInfo.commercialRegister }}</span> | رقم التسجيل الضريبي: <span dir="ltr">{{ businessInfo.taxNumber }}</span> | البريد الإلكتروني: <span dir="ltr">{{ businessInfo.email }}</span> | ساعات العمل: {{ businessInfo.workingHours }}
            </p>
            <div class="mt-3 flex flex-wrap gap-3">
              <a
                :href="businessInfo.phones[0].tel"
                dir="ltr"
                class="rounded-xl bg-[#e56b24] px-4 py-2 text-xs font-bold text-white"
              >
                {{ businessInfo.phones[0].display }}
              </a>
              <a
                :href="businessInfo.phones[1].whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                class="rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white"
              >
                {{ businessInfo.phones[1].display }} (واتساب)
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
