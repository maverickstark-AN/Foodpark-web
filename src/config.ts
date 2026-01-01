const env = import.meta.env

export const APP_CONFIG = {
  playStoreUrl:
    env.VITE_FOODPARK_PLAYSTORE_URL,
  supportEmail: env.VITE_FOODPARK_SUPPORT_EMAIL,
  contactPhone1: env.VITE_FOODPARK_CONTACT_PHONE1 || '+91-XXXXXXXXXX',
  contactPhone2: env.VITE_FOODPARK_CONTACT_PHONE2 || '+91-XXXXXXXXXX',
  googleAnalyticsId: env.VITE_GA_MEASUREMENT_ID,
  instagramUrl: env.VITE_FOODPARK_INSTAGRAM_URL || '',
  facebookUrl: env.VITE_FOODPARK_FACEBOOK_URL || '',
}

export type AppConfig = typeof APP_CONFIG


