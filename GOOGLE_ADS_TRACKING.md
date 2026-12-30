# Google Ads contact tracking

The site loads Google tag `AW-18205001366` in the document head. Contact
clicks use the existing conversion labels in `app/utils/googleAds.ts`.

- A `tel:` link records a website call-button click.
- A WhatsApp link for a Talaby business number records a WhatsApp click.
- The contact form and service callback form record the existing combined
  WhatsApp/request-callback action when they open WhatsApp.

These are intent events. They do not confirm a completed call, a sent message,
or a booking. Record actual outcomes from the phone/WhatsApp inbox or connect
an appropriate CRM and import qualified leads separately.

## After deployment

1. Confirm both conversion labels in Google Ads match the labels in
   `app/utils/googleAds.ts`.
2. Open the deployed site with Google Tag Assistant and test the phone button,
   WhatsApp button, contact form, and service callback form. Each action should
   emit one conversion with its corresponding `send_to` value.
3. Check the conversion diagnostics in Google Ads after reporting has
   processed. Browser consent settings and blockers can affect delivery.

The Zaydex footer link is excluded from Talaby conversion tracking.
