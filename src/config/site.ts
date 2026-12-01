export const site = {
  name: 'TaskFrame',
  tagline: 'Job site photo reports and professional PDFs—on your device.',
  description:
    'Offline-first mobile app for contractors, inspectors, and field technicians. Capture organized job photos, annotate, and export branded PDF reports—no cloud account required.',
  /** Keep in sync with `src/config/env.ts` → storeListingUrl */
  androidStoreUrl:
    'https://play.google.com/store/apps/details?id=com.jobphotoreport',
  iosStoreUrl: 'https://apps.apple.com/app/id0000000000',
  /** Public support request form — set before deploy. */
  contactFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSchY3e6O0RzEksQy8OMDaqYvwpIfKJRCTakWp-yzKjXtcHLIg/viewform',
  currentYear: new Date().getFullYear(),
} as const;
