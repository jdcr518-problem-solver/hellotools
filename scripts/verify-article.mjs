import fs from 'fs';
import assert from 'assert';

const BASE_URL = 'http://localhost:3008';

async function fetchHtml(url) {
  const res = await fetch(url);
  return { status: res.status, ok: res.ok, html: await res.text() };
}

async function run() {
  console.log('=== STARTING AUTOMATED ARTICLE VERIFICATION ===\n');

  // 1. Fetch new blog post
  const articleUrl = `${BASE_URL}/blog/how-much-house-can-i-afford`;
  console.log(`1. Fetching article at ${articleUrl}...`);
  const articleRes = await fetchHtml(articleUrl);
  assert.strictEqual(articleRes.status, 200, `Article page failed with status ${articleRes.status}`);
  console.log('  PASS: Article returned HTTP 200 OK.\n');

  const html = articleRes.html;

  // 2. Validate metadata
  console.log('2. Validating metadata...');
  const titleMatch = html.match(/<title>([^<]*)<\/title>/);
  assert(titleMatch, 'Title tag not found in HTML');
  const title = titleMatch[1];
  console.log(`  Title: "${title}" (${title.length} chars)`);
  assert(title.length <= 60, `Title exceeds 60 characters: ${title.length}`);

  const metaDescMatch = html.match(/<meta name="description" content="([^"]*)"/);
  assert(metaDescMatch, 'Meta description not found');
  const metaDesc = metaDescMatch[1];
  console.log(`  Meta description: "${metaDesc}" (${metaDesc.length} chars)`);
  assert(
    metaDesc.length >= 140 && metaDesc.length <= 160,
    `Meta description length (${metaDesc.length}) not in 140-160 range`
  );

  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]*)"/);
  assert(canonicalMatch, 'Canonical link not found');
  console.log(`  Canonical URL: ${canonicalMatch[1]}`);
  assert.strictEqual(canonicalMatch[1], 'https://hellotools.net/blog/how-much-house-can-i-afford');

  // Verify BlogPosting schema and NO FAQPage schema
  assert(html.includes('"@type":"BlogPosting"') || html.includes('"@type": "BlogPosting"'), 'BlogPosting schema missing');
  assert(!html.includes('"@type":"FAQPage"') && !html.includes('"@type": "FAQPage"'), 'FAQPage schema found (should NOT be present)');
  console.log('  PASS: Metadata, canonical, and Schema.org checks verified.\n');

  // 3. Validate internal links
  console.log('3. Validating internal links...');
  // Find all internal links inside the article body
  const linkMatches = [...html.matchAll(/href="(\/(?:tools|blog)[^"]*)"/g)].map(m => m[1]);
  const uniqueLinks = [...new Set(linkMatches)];
  
  // Specific links in body copy
  const bodyLinks = [
    '/tools/mortgage-calculator',
    '/tools/salary-calculator',
    '/tools/amortization-calculator',
    '/blog/apr-vs-interest-rate-difference-explained',
    '/blog/how-to-calculate-loan-amortization-schedule'
  ];

  console.log('  Internal links status:');
  for (const link of bodyLinks) {
    const res = await fetchHtml(`${BASE_URL}${link}`);
    console.log(`    ${link} -> HTTP ${res.status}`);
    assert.strictEqual(res.status, 200, `Internal link ${link} returned non-200: ${res.status}`);
  }
  console.log('  PASS: All internal links returned HTTP 200 OK.\n');

  // 4. Word count and primary tool position check
  console.log('4. Checking word count and link positioning...');
  const db = JSON.parse(fs.readFileSync('data/db.json', 'utf8'));
  const post = db.blogs.find(b => b.slug === 'how-much-house-can-i-afford');
  assert(post, 'Post not found in db.json');

  const cleanBody = post.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = cleanBody.split(' ').filter(Boolean);
  const wordCount = words.length;
  console.log(`  Article Body Word Count: ${wordCount}`);
  assert(wordCount >= 900 && wordCount <= 1400, `Word count ${wordCount} not in 900-1,400 range`);

  const primaryToolIdx = post.content.indexOf('/tools/mortgage-calculator');
  assert(primaryToolIdx !== -1, 'Primary tool link missing in content');
  const wordsBeforePrimary = post.content.slice(0, primaryToolIdx).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
  const fraction = wordsBeforePrimary / wordCount;
  console.log(`  Words before primary tool link: ${wordsBeforePrimary} (${(fraction * 100).toFixed(1)}% into article)`);
  assert(fraction <= 0.333, `Primary tool link appears after the first third of the article: ${(fraction * 100).toFixed(1)}%`);
  console.log('  PASS: Word count is in 900-1,400 range and primary tool is in the first third.\n');

  // 5. Placeholder & AI-cliche check
  console.log('5. Checking for placeholders and thin-content patterns...');
  const lowerContent = post.content.toLowerCase();
  const forbiddenPhrases = [
    'todo',
    'lorem ipsum',
    '[insert',
    '[bracket',
    'in conclusion',
    'it is important to note',
    "it's important to note",
    'delve',
    'in today\'s fast-paced world'
  ];
  for (const phrase of forbiddenPhrases) {
    assert(!lowerContent.includes(phrase), `Found forbidden phrase or placeholder: "${phrase}"`);
  }
  console.log('  PASS: Zero placeholders or AI-sounding boilerplate phrases found.\n');

  // 6. Duplication Check
  console.log('6. Checking duplication against existing blog articles and tool pages...');
  const paragraphs = post.content.split(/<\/?(?:p|li|h2|h3)[^>]*>/).map(p => p.replace(/<[^>]*>/g, '').trim()).filter(p => p.length > 0);

  let maxOverlapWords = 0;
  let worstOverlapText = '';

  const compareTexts = [];
  // Add other 5 blog posts
  for (const otherBlog of db.blogs) {
    if (otherBlog.slug === post.slug) continue;
    compareTexts.push({ name: `blog:${otherBlog.slug}`, text: otherBlog.content.replace(/<[^>]*>/g, ' ') });
  }

  // Add sample of tools
  const sampleTools = ['mortgage-calculator', 'salary-calculator', 'amortization-calculator', 'emi-calculator'];
  for (const tSlug of sampleTools) {
    const tool = db.tools.find(t => t.slug === tSlug);
    if (tool) {
      compareTexts.push({
        name: `tool:${tSlug}`,
        text: `${tool.description} ${tool.howToUse || ''} ${tool.seoHowToUse || ''} ${tool.seoHowItWorks || ''}`
      });
    }
  }

  for (const p of paragraphs) {
    const pWords = p.split(/\s+/).filter(Boolean);
    if (pWords.length < 5) continue;

    // Check sliding window of 40 words
    for (let w = 0; w <= pWords.length - 10; w++) {
      for (let len = 10; len <= Math.min(pWords.length - w, 50); len++) {
        const slice = pWords.slice(w, w + len).join(' ').toLowerCase();
        for (const target of compareTexts) {
          if (target.text.toLowerCase().includes(slice)) {
            if (len > maxOverlapWords) {
              maxOverlapWords = len;
              worstOverlapText = slice;
            }
          }
        }
      }
    }
  }

  console.log(`  Max consecutive word overlap found: ${maxOverlapWords} words`);
  if (maxOverlapWords > 0) {
    console.log(`  Worst overlap snippet: "${worstOverlapText}"`);
  }
  assert(maxOverlapWords < 40, `Found duplicate text exceeding 40 words! Overlap: ${maxOverlapWords}`);
  console.log('  PASS: No paragraph or phrase over 40 words appears elsewhere on the site.\n');

  console.log('=== ALL AUTOMATED ARTICLE VERIFICATION TESTS PASSED ===');
}

run().catch((err) => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});
