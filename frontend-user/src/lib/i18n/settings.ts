export const locales = ['ko', 'en', 'ja', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale = 'ko' as const satisfies Locale; // defaultLocale은 locales 중 하나임을 보장

export const localePrefix = 'always' as const;

export const namespaces = ['common', 'home'] as const;
export type Namespace = (typeof namespaces)[number];
