export const GADS_CONVERSIONS = {
  callClick: 'AW-18205001366/pV_DCI3mzNUdEJaN6ehD',
  whatsappOrLead: 'AW-18205001366/vY9RCLqHzdUdEJaN6ehD',
} as const

export function trackGoogleAdsConversion(sendTo: string) {
  if (import.meta.client && typeof (window as any).gtag === 'function') {
    ;(window as any).gtag('event', 'conversion', {
      send_to: sendTo,
      value: 1.0,
      currency: 'USD',
    })
  }
}

export default defineNuxtPlugin(() => {
  if (!import.meta.client) return

  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href') || ''
      if (href.startsWith('tel:')) {
        trackGoogleAdsConversion(GADS_CONVERSIONS.callClick)
      } else if (
        href.includes('wa.me/201033797576') ||
        href.includes('wa.me/201279760008')
      ) {
        trackGoogleAdsConversion(GADS_CONVERSIONS.whatsappOrLead)
      }
    },
    { passive: true }
  )
})
