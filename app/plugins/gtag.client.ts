import { contactConversion, trackGoogleAdsConversion } from '~/utils/googleAds'

export default defineNuxtPlugin(() => {
  const onContactClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return
    const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
    if (!anchor) return
    const conversion = contactConversion(anchor.getAttribute('href') || '')
    if (conversion) trackGoogleAdsConversion(conversion)
  }

  // Delegation also covers links rendered after navigation and mobile CTAs.
  document.addEventListener('click', onContactClick, { capture: true, passive: true })
  if (import.meta.hot) {
    import.meta.hot.dispose(() => document.removeEventListener('click', onContactClick, true))
  }
})
