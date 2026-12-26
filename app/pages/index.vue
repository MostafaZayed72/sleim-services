<script setup lang="ts">
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const canonicalUrl = `${siteOrigin}/`
const ogImageUrl = `${siteOrigin}/images/logo.jpg`

useSeoMeta({
  title: `${businessInfo.name} ${businessInfo.subtitle} | Talaby Services`,
  description: businessInfo.tagline,
  keywords:
    'صيانة اجهزة منزلية, طلبي لصيانة الاجهزة المنزلية, صيانة غسالات, صيانة ثلاجات, صيانة تكييفات, صيانة بوتاجازات, صيانة ميكروويف, مركز صيانة مستقل مصر',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogTitle: `${businessInfo.name} ${businessInfo.subtitle} | Talaby Services`,
  ogDescription: businessInfo.tagline,
  ogImage: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 1200,
  ogImageAlt: businessInfo.fullName,
  twitterCard: 'summary_large_image',
  twitterTitle: `${businessInfo.name} ${businessInfo.subtitle} | Talaby Services`,
  twitterDescription: businessInfo.tagline,
  twitterImage: ogImageUrl,
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: businessInfo.fullName,
        description: businessInfo.tagline,
        url: canonicalUrl,
        logo: ogImageUrl,
        image: ogImageUrl,
        telephone: ['+201279760008', '+201033797576'],
        areaServed: {
          '@type': 'Country',
          name: 'مصر',
        },
        openingHours: 'Mo-Su 00:00-23:59',
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSection />
    <GallerySection />
    <WhyUsSection />
    <ProcessSection />
    <TestimonialsSection />
    <ArticlesSection />
    <ContactSection />
  </div>
</template>
