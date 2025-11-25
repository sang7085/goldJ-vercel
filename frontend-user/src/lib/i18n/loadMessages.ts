import { AbstractIntlMessages } from 'next-intl';
import { locales, defaultLocale, namespaces, Locale, Namespace } from './settings';

type NamespacedMessages = Record<string, AbstractIntlMessages>;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function deepMerge(
  target: AbstractIntlMessages,
  source: AbstractIntlMessages
): AbstractIntlMessages {
  const result: Record<string, unknown> = { ...(target as Record<string, unknown>) };

  for (const key in source) {
    const cur = result[key];
    const src = (source as Record<string, unknown>)[key];

    if (!(key in result) || cur === '' || cur == null) {
      result[key] = src;
    } else if (isPlainObject(cur) && isPlainObject(src)) {
      result[key] = deepMerge(cur as AbstractIntlMessages, src as AbstractIntlMessages);
    }
    // 그 외(배열/Date/프리미티브 등)는 target 유지
  }

  return result as AbstractIntlMessages;
}

export async function loadMessages(locale: Locale): Promise<NamespacedMessages> {
  // 유효하지 않은 locale은 기본값으로 변경
  const safeLocale: Locale = (locales as readonly string[]).includes(locale)
    ? locale
    : defaultLocale;
  const needsFallback = safeLocale !== defaultLocale;

  const messages = {} as Partial<NamespacedMessages>;
  const defaultMessages = {} as Partial<NamespacedMessages>;

  // 기본 locale 메시지를 먼저 로드 (필요한 경우)
  if (needsFallback) {
    await Promise.all(
      (namespaces as readonly Namespace[]).map(async ns => {
        try {
          const mod = await import(`@/messages/${defaultLocale}/${ns}.json`);
          defaultMessages[ns] = (mod as { default: AbstractIntlMessages }).default ?? {};
        } catch {
          defaultMessages[ns] = {};
        }
      })
    );
  }

  // 현재 locale 메시지 로드 및 병합
  await Promise.all(
    (namespaces as readonly Namespace[]).map(async ns => {
      try {
        const mod = await import(`@/messages/${safeLocale}/${ns}.json`);
        const current = (mod as { default: AbstractIntlMessages }).default ?? {};
        messages[ns] = needsFallback ? deepMerge(current, defaultMessages[ns] || {}) : current;
      } catch {
        messages[ns] = defaultMessages[ns] || {};
      }
    })
  );

  return messages as NamespacedMessages;
}
