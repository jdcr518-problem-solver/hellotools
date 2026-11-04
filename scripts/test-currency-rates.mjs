/**
 * Automated test runner for Currency Converter calculation and rate-fetching logic.
 */
import {
  convertCurrency,
  fetchExchangeRates,
  STATIC_RATES,
  RATE_SOURCE_FALLBACK,
  RATE_SOURCE_API,
  CACHE_STORAGE_KEY,
  CACHE_TTL_MS,
} from '../lib/currency-rates.ts';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  PASS: ${message}`);
    passed++;
  } else {
    console.error(`  FAIL: ${message}`);
    failed++;
  }
}

async function runTests() {
  console.log('=== TEST SUITE: Currency Conversion & Rate Caching ===\n');

  // Test 1: USD -> EUR with mocked rate returns expected value
  console.log('1. Mocked Rate Conversion (USD -> EUR):');
  const mockRates = { USD: 1.0, EUR: 0.90 };
  const res1 = convertCurrency(100, 'USD', 'EUR', mockRates);
  assert(res1 === 90, `100 USD @ 0.90 EUR/USD = ${res1} EUR (expected 90)`);

  // Test 2: EUR -> USD is the correct inverse
  console.log('\n2. Inverse Conversion (EUR -> USD):');
  const res2 = convertCurrency(90, 'EUR', 'USD', mockRates);
  assert(res2 === 100, `90 EUR @ 0.90 EUR/USD = ${res2} USD (expected 100)`);

  // Test 3: Same-currency conversion (USD -> USD) returns input unchanged
  console.log('\n3. Same-Currency Conversion:');
  const res3 = convertCurrency(123.45, 'USD', 'USD', mockRates);
  assert(res3 === 123.45, `123.45 USD -> USD = ${res3} (expected 123.45)`);
  const res3b = convertCurrency(50, 'EUR', 'EUR', mockRates);
  assert(res3b === 50, `50 EUR -> EUR = ${res3b} (expected 50)`);

  // Test 4: Zero amount returns 0
  console.log('\n4. Zero Amount:');
  const res4 = convertCurrency(0, 'USD', 'EUR', mockRates);
  assert(res4 === 0, `0 USD -> EUR = ${res4} (expected 0)`);

  // Test 5: Negative amount handling
  console.log('\n5. Negative Amount:');
  // Handled per existing behavior: linear scaling preserving sign (matching FinanceTools.tsx)
  const res5 = convertCurrency(-100, 'USD', 'EUR', { USD: 1.0, EUR: 0.92 });
  assert(res5 === -92, `-100 USD -> EUR = ${res5} (expected -92)`);

  // Test 6: Unsupported/unknown currency code fails gracefully
  console.log('\n6. Unsupported/Unknown Currency Code:');
  const res6a = convertCurrency(100, 'UNKNOWN', 'USD', mockRates);
  assert(res6a === 0, `Unknown fromCurrency returns ${res6a} without throwing`);
  const res6b = convertCurrency(100, 'USD', 'UNKNOWN', mockRates);
  assert(res6b === 0, `Unknown toCurrency returns ${res6b} without throwing`);

  // Mock localStorage for Node.js environment
  const storage = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
      clear: () => storage.clear(),
    },
  };

  // Test 7: Live/Mock Network Fetch
  console.log('\n7. Real Network Rate Fetching:');
  const liveResult = await fetchExchangeRates();
  assert(liveResult.rates && typeof liveResult.rates.EUR === 'number', `Fetched rates contain EUR: ${liveResult.rates?.EUR}`);
  assert(liveResult.rates && typeof liveResult.rates.INR === 'number', `Fetched rates contain INR: ${liveResult.rates?.INR}`);
  assert(liveResult.isStale === false, `Result is not stale: ${liveResult.isStale}`);
  assert(liveResult.source === RATE_SOURCE_API, `Source is ${liveResult.source}`);
  assert(Boolean(liveResult.lastUpdated), `lastUpdated is populated: ${liveResult.lastUpdated}`);

  // Test 8: Cache within TTL does NOT hit network
  console.log('\n8. Cache Hit (Within TTL):');
  let networkHits = 0;
  const trackingFetch = async () => {
    networkHits++;
    return new Response(JSON.stringify({ rates: { EUR: 0.88 }, time_last_update_utc: 'Wed, 04 Nov 2026' }));
  };
  const cachedResult = await fetchExchangeRates({ fetchFn: trackingFetch });
  assert(networkHits === 0, `Network hit count is ${networkHits} (0 hits = served from cache)`);
  assert(cachedResult.isStale === false, `Cached result is not stale`);

  // Test 9: Cache call after TTL expiry refetches
  console.log('\n9. Cache Expiry (Past TTL):');
  // Set cache timestamp to 25 hours ago
  const oldCache = JSON.parse(storage.get(CACHE_STORAGE_KEY));
  oldCache.timestamp = Date.now() - (CACHE_TTL_MS + 3600000);
  storage.set(CACHE_STORAGE_KEY, JSON.stringify(oldCache));

  let refetchHits = 0;
  const mockRefetch = async () => {
    refetchHits++;
    return new Response(JSON.stringify({ rates: { EUR: 0.85, USD: 1.0 }, time_last_update_utc: 'Expired test UTC' }), { status: 200 });
  };
  const expiredResult = await fetchExchangeRates({ fetchFn: mockRefetch });
  assert(refetchHits === 1, `Network was called on expired cache (hits: ${refetchHits})`);
  assert(expiredResult.rates.EUR === 0.85, `Received newly fetched rate: ${expiredResult.rates.EUR}`);

  // Test 10: API 500 error falls back to cached/stale rate or bundled rate
  console.log('\n10. API 500 Server Error Fallback:');
  // Set cache to stale
  const staleCache = JSON.parse(storage.get(CACHE_STORAGE_KEY));
  staleCache.timestamp = Date.now() - (CACHE_TTL_MS + 7200000);
  storage.set(CACHE_STORAGE_KEY, JSON.stringify(staleCache));

  const failingFetch500 = async () => {
    return new Response('Internal Server Error', { status: 500 });
  };
  const fallback500 = await fetchExchangeRates({ fetchFn: failingFetch500 });
  assert(fallback500.isStale === true, `Stale notice set on 500 error: isStale = ${fallback500.isStale}`);
  assert(typeof fallback500.rates.EUR === 'number', `Rates still available on 500: EUR = ${fallback500.rates.EUR}`);

  // Test 11: Timeout and Complete Offline with NO cache
  console.log('\n11. Complete Network Failure with No Cache:');
  storage.clear();
  const failingOffline = async () => {
    throw new Error('Failed to fetch (offline)');
  };
  const offlineResult = await fetchExchangeRates({ fetchFn: failingOffline });
  assert(offlineResult.isStale === true, `Offline result isStale = true`);
  assert(offlineResult.source === RATE_SOURCE_FALLBACK, `Source is bundled fallback: ${offlineResult.source}`);
  assert(offlineResult.rates.EUR === STATIC_RATES.EUR, `Fallback EUR matches static baseline: ${offlineResult.rates.EUR}`);

  // Test 12: Malformed JSON
  console.log('\n12. Malformed JSON Response:');
  storage.clear();
  const malformedFetch = async () => {
    return new Response('<!DOCTYPE html><html><body>Error</body></html>', { status: 200 });
  };
  const malformedResult = await fetchExchangeRates({ fetchFn: malformedFetch });
  assert(malformedResult.isStale === true, `Malformed response falls back gracefully without throwing`);
  assert(malformedResult.rates.USD === 1.0, `Fallback rates are populated`);

  console.log(`\n==================================================`);
  console.log(`RESULTS: ${passed} PASSED, ${failed} FAILED`);
  if (failed > 0) process.exit(1);
}

runTests();
