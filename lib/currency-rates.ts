/**
 * Currency rates fetching, caching, and conversion module for /tools/currency-converter.
 * Uses keyless public daily exchange rates from open.er-api.com with 24-hour localStorage caching
 * and safe offline fallback to bundled baseline rates.
 */

export const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'INR'] as const;
export type SupportedCurrency = typeof SUPPORTED_CURRENCIES[number];

// Bundled baseline reference rates relative to 1 USD
export const STATIC_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 156.40,
  CAD: 1.37,
  AUD: 1.51,
  INR: 83.50,
};

export const RATE_SOURCE_FALLBACK = 'Bundled reference rates';
export const RATE_SOURCE_API = 'open.er-api.com';
export const CACHE_STORAGE_KEY = 'hellotools_currency_rates_usd_v1';
export const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export interface CurrencyRatesResult {
  rates: Record<string, number>;
  lastUpdated: string;
  source: string;
  isStale: boolean;
  error?: string;
}

/**
 * Pure conversion function. Preserves exact formula:
 * Amount in Target = (Amount / Source Rate) * Target Rate (relative to USD base),
 * rounded to 2 decimal places.
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  rates: Record<string, number> = STATIC_RATES
): number {
  if (isNaN(amount) || amount === 0) return 0;
  const fromRate = rates[fromCurrency];
  const toRate = rates[toCurrency];
  if (!fromRate || !toRate || fromRate <= 0 || toRate <= 0) {
    return 0;
  }
  const usdEquivalent = amount / fromRate;
  const targetValue = usdEquivalent * toRate;
  return Math.round(targetValue * 100) / 100;
}

/**
 * Reads cached rates from localStorage if available.
 */
export function getCachedRates(): CurrencyRatesResult | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.rates || !parsed.timestamp) {
      return null;
    }
    const age = Date.now() - Number(parsed.timestamp);
    const isStale = isNaN(age) || age > CACHE_TTL_MS;
    return {
      rates: { ...STATIC_RATES, ...parsed.rates },
      lastUpdated: parsed.lastUpdated || new Date(parsed.timestamp).toLocaleDateString(),
      source: parsed.source || RATE_SOURCE_API,
      isStale,
    };
  } catch {
    return null;
  }
}

/**
 * Saves fetched rates into localStorage.
 */
export function saveCachedRates(data: {
  rates: Record<string, number>;
  lastUpdated: string;
  source: string;
}): void {
  if (typeof window === 'undefined') return;
  try {
    const payload = {
      timestamp: Date.now(),
      lastUpdated: data.lastUpdated,
      source: data.source,
      rates: data.rates,
    };
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors or private window restrictions
  }
}

/**
 * Fetches latest exchange rates with cache-first strategy.
 * If cached data is younger than 24h, returns cache without network call.
 * If network fails or times out, falls back to stale cache or STATIC_RATES.
 */
export async function fetchExchangeRates(options?: {
  fetchFn?: typeof fetch;
  endpoint?: string;
}): Promise<CurrencyRatesResult> {
  const fetcher = options?.fetchFn || (typeof fetch !== 'undefined' ? fetch : undefined);
  if (!fetcher) {
    return {
      rates: STATIC_RATES,
      lastUpdated: 'Bundled baseline',
      source: RATE_SOURCE_FALLBACK,
      isStale: true,
    };
  }

  // 1. Check fresh cache first
  const cached = getCachedRates();
  if (cached && !cached.isStale) {
    return cached;
  }

  // 2. Fetch fresh rates from public API
  const endpoint = options?.endpoint || 'https://open.er-api.com/v6/latest/USD';
  try {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

    const res = await fetcher(endpoint, {
      signal: controller ? controller.signal : undefined,
      cache: 'no-store',
    });

    if (timeoutId) clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    if (!data || typeof data !== 'object' || !data.rates || typeof data.rates !== 'object') {
      throw new Error('Malformed response format');
    }

    // Merge returned rates with baseline so all supported currencies are populated
    const newRates: Record<string, number> = { ...STATIC_RATES };
    for (const cur of SUPPORTED_CURRENCIES) {
      if (typeof data.rates[cur] === 'number' && data.rates[cur] > 0) {
        newRates[cur] = data.rates[cur];
      }
    }

    let lastUpdated = '';
    if (typeof data.time_last_update_utc === 'string') {
      lastUpdated = data.time_last_update_utc.replace(/ \+0000$/, ' UTC');
    } else if (typeof data.date === 'string') {
      lastUpdated = data.date;
    } else {
      lastUpdated = new Date().toISOString().split('T')[0];
    }

    const result: CurrencyRatesResult = {
      rates: newRates,
      lastUpdated,
      source: RATE_SOURCE_API,
      isStale: false,
    };

    saveCachedRates(result);
    return result;
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Network unavailable';
    // 3. Fallback on network or parsing error
    if (cached) {
      return {
        ...cached,
        isStale: true,
        error: errorMsg,
      };
    }
    return {
      rates: STATIC_RATES,
      lastUpdated: 'Bundled baseline',
      source: RATE_SOURCE_FALLBACK,
      isStale: true,
      error: errorMsg,
    };
  }
}
