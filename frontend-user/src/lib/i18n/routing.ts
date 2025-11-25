import { defineRouting } from 'next-intl/routing';
import { defaultLocale, localePrefix, locales } from './settings';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix,
  localeCookie: {
    maxAge: 60 * 60 * 24 * 365,
  },
});
