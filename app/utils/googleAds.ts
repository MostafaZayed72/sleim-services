import { businessInfo } from '../data/business'

// These labels correspond to the existing Google Ads conversion actions.
// Keep them in sync with the actions in the Google Ads account.
export const GADS_CONVERSIONS = {
  callClick: 'AW-18205001366/pV_DCI3mzNUdEJaN6ehD',
  whatsappOrLead: 'AW-18205001366/vY9RCLqHzdUdEJaN6ehD',
} as const

type GoogleTag = (...args: unknown[]) => void

declare global {
  interface Window {
    gtag?: GoogleTag
    dataLayer?: unknown[]
  }
}

export function trackGoogleAdsConversion(sendTo: string) {
  if (!import.meta.client || typeof window.gtag !== 'function') return
  window.gtag('event', 'conversion', {
    send_to: sendTo,
    transport_type: 'beacon',
  })
}

// Only count contact links for this business. Other WhatsApp links in the
// footer, for example, belong to a different business.
export function contactConversion(href: string): string | undefined {
  if (/^tel:/i.test(href)) return GADS_CONVERSIONS.callClick

  try {
    const url = new URL(href)
    const host = url.hostname.toLowerCase()
    let phone = ''
    if (host === 'wa.me') phone = url.pathname.split('/')[1] || ''
    else if ((host === 'api.whatsapp.com' || host === 'www.whatsapp.com') && url.pathname === '/send') {
      phone = url.searchParams.get('phone') || ''
    }
    const digits = phone.replace(/\D/g, '')
    const isBusinessPhone = digits && businessInfo.phones.some(
      (entry) => new URL(entry.whatsapp).pathname.slice(1) === digits
    )
    if (isBusinessPhone) return GADS_CONVERSIONS.whatsappOrLead
  } catch {
    // Non-URL links do not represent a WhatsApp contact.
  }
}
