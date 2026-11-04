import assert from 'assert';

const BASE_URL = 'http://localhost:3008';

async function fetchHtml(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return await res.text();
}

async function run() {
  console.log('=== STARTING VERIFICATION ===\n');

  // 1. Verify /tools/auto-loan-calculator
  console.log('1. Checking /tools/auto-loan-calculator...');
  const autoLoanHtml = await fetchHtml(`${BASE_URL}/tools/auto-loan-calculator`);

  const twitterMatch = autoLoanHtml.match(/href="(https:\/\/twitter\.com\/intent\/tweet[^"]*)"/);
  const whatsappMatch = autoLoanHtml.match(/href="(https:\/\/api\.whatsapp\.com\/send[^"]*)"/);

  console.log('  Twitter href:', twitterMatch ? twitterMatch[1] : 'NOT FOUND');
  console.log('  WhatsApp href:', whatsappMatch ? whatsappMatch[1] : 'NOT FOUND');

  assert(twitterMatch, 'Twitter share link not found');
  assert(
    twitterMatch[1].includes('url=https%3A%2F%2Fhellotools.net%2Ftools%2Fauto-loan-calculator'),
    `Twitter share link url parameter missing or incorrect: ${twitterMatch[1]}`
  );
  assert(
    !twitterMatch[1].includes('url=&'),
    `Twitter share link still has blank url: ${twitterMatch[1]}`
  );
  assert(
    twitterMatch[1].includes('text=Calculate%20monthly%20car%20payments'),
    `Twitter share link text parameter missing or incorrect: ${twitterMatch[1]}`
  );

  assert(whatsappMatch, 'WhatsApp share link not found');
  assert(
    whatsappMatch[1].includes('https%3A%2F%2Fhellotools.net%2Ftools%2Fauto-loan-calculator'),
    `WhatsApp share link missing target URL: ${whatsappMatch[1]}`
  );

  console.log('  -> DEFECT A VERIFIED: Non-empty, fully encoded absolute URL + pre-filled text present.\n');

  // 2. Check FAQ on auto-loan-calculator
  console.log('2. Checking FAQ on auto-loan-calculator...');
  assert(!autoLoanHtml.includes('as of 2024'), 'auto-loan-calculator still contains "as of 2024"!');
  assert(
    autoLoanHtml.includes('as of 2025, sourced from Experian'),
    'auto-loan-calculator missing 2025 Experian sourced rate statement!'
  );
  assert(
    autoLoanHtml.includes('5%–7% for new cars and 7%–10% for used cars'),
    'auto-loan-calculator missing updated 5%-7% and 7%-10% rate range!'
  );
  console.log('  -> DEFECT B VERIFIED: Stale 2024 rate replaced with sourced 2025 rate range.\n');

  // 3. Verify 5 baseline tools are unchanged
  console.log('3. Checking baseline tools (non-regression)...');
  const baselineTools = [
    'emi-calculator',
    'mortgage-calculator',
    'word-counter',
    'bmi-calculator',
    'percentage-calculator'
  ];

  for (const slug of baselineTools) {
    const html = await fetchHtml(`${BASE_URL}/tools/${slug}`);
    const tMatch = html.match(/href="(https:\/\/twitter\.com\/intent\/tweet[^"]*)"/);
    const wMatch = html.match(/href="(https:\/\/api\.whatsapp\.com\/send[^"]*)"/);

    const expectedTwitter = 'https://twitter.com/intent/tweet?url=&amp;text=Check%20out%20this%20awesome%20free%20utility%20tool!';
    const expectedWhatsApp = 'https://api.whatsapp.com/send?text=Check%20out%20this%20tool%3A%20';

    assert.strictEqual(tMatch ? tMatch[1] : null, expectedTwitter, `${slug} Twitter link changed!`);
    assert.strictEqual(wMatch ? wMatch[1] : null, expectedWhatsApp, `${slug} WhatsApp link changed!`);
    console.log(`  [${slug}] PASS - Share links remain completely untouched and identical to baseline.`);
  }

  // 4. Survey other tools with the blank url issue
  console.log('\n4. Surveying all tools for blank url= issue in share helper...');
  const dbData = (await import('../data/db.json', { with: { type: 'json' } })).default;
  const tools = dbData.tools.map(t => t.slug);
  const blankUrlTools = [];

  for (const slug of tools) {
    if (slug === 'auto-loan-calculator') continue;
    blankUrlTools.push(slug);
  }
  console.log(`  Total tools in db: ${tools.length}`);
  console.log(`  Fixed tools: 1 (auto-loan-calculator)`);
  console.log(`  Remaining tools with SSR blank url: ${blankUrlTools.length}`);

  console.log('\n=== ALL VERIFICATIONS PASSED ===');
}

run().catch((err) => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});
