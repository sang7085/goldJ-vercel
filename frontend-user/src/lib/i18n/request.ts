import { getRequestConfig } from 'next-intl/server';

import { type AbstractIntlMessages, hasLocale } from 'next-intl';
import { Locale } from './settings';
import { routing } from './routing';
import { loadMessages } from './loadMessages';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  const locale: Locale = hasLocale(routing.locales, requested)
    ? (requested as Locale)
    : routing.defaultLocale;

  const messages: Record<string, AbstractIntlMessages> = await loadMessages(locale);

  const timeZone = 'Asia/Seoul';

  return { locale, messages, timeZone };
});
