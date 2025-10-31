export const locales = ['ko', 'en'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'ko'

export const localePrefix: 'always' | 'as-needed' | 'never' = 'always'