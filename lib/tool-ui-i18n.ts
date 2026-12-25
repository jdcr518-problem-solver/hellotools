'use client';

import { usePathname } from 'next/navigation';
import {
  Locale,
  DEFAULT_LOCALE,
  detectLocaleFromPathname,
  getLocaleConfig,
} from '@/lib/i18n';
import { UI_TRANSLATIONS } from '@/lib/tool-ui-dict';

/**
 * Display-only currency symbols per locale.
 * Note: Changing the display symbol does NOT convert underlying numeric amounts;
 * all calculator inputs and formulas remain unit-agnostic in the user's entered currency.
 */
const CURRENCY_SYMBOLS: Record<Locale, string> = {
  en: '$',
  es: '$',
  de: '€',
  fr: '€',
  pt: 'R$',
  ja: '¥',
};

export function getUiText(locale: Locale, enText: string): string {
  if (locale === DEFAULT_LOCALE) return enText;
  return UI_TRANSLATIONS[enText]?.[locale as Exclude<Locale, 'en'>] ?? enText;
}

export function useToolUi(explicitLocale?: Locale) {
  const pathname = usePathname() || '/';
  const locale = explicitLocale ?? detectLocaleFromPathname(pathname);
  const config = getLocaleConfig(locale);
  const isEn = locale === DEFAULT_LOCALE;
  const currency = CURRENCY_SYMBOLS[locale] ?? '$';

  const tr = (enText: string): string => getUiText(locale, enText);

  const fmtNumber = (
    n: number,
    options?: Intl.NumberFormatOptions
  ): string => {
    if (!Number.isFinite(n)) return '0';
    return n.toLocaleString(config.intlCode, options);
  };

  const fmtCurrency = (
    n: number,
    decimals = 2
  ): string => {
    if (!Number.isFinite(n)) return `${currency}0`;
    const sign = n < 0 ? '-' : '';
    const abs = Math.abs(n).toLocaleString(config.intlCode, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return `${sign}${currency}${abs}`;
  };

  const fmtDate = (
    date: Date,
    options?: Intl.DateTimeFormatOptions
  ): string => {
    return date.toLocaleDateString(config.intlCode, options);
  };

  const fmtTime = (
    date: Date,
    options?: Intl.DateTimeFormatOptions
  ): string => {
    return date.toLocaleTimeString(config.intlCode, options);
  };

  return {
    locale,
    isEn,
    intlCode: config.intlCode,
    currency,
    tr,
    fmtNumber,
    fmtCurrency,
    fmtDate,
    fmtTime,
  };
}
