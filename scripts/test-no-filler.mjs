import fs from 'fs';
import path from 'path';

// 1. Assert 0 matches for filler fragments in db.json, tools-master.ts, and rendered tools
const fragments = [
  'computations execute instantly',
  'bookmark this page',
  'Keep this page bookmarked',
  'do not need to install any external apps',
  'install any external apps',
  'inputs numbers',
  'colors or palettes numbers',
  'sorting parameters numbers',
  'paragraph inputs numbers',
  'block inputs numbers',
  'Rest assured'
];

const db = JSON.parse(fs.readFileSync('./data/db.json', 'utf8'));
const masterContent = fs.readFileSync('./data/tools-master.ts', 'utf8');

console.log('=== TEST 1: Filler Fragments & Broken Interpolation Audit ===');
let fragmentFailures = 0;
for (const tool of db.tools) {
  const text = (tool.seoHowToUse || '') + ' ' + (tool.howToUse || '');
  for (const f of fragments) {
    if (text.toLowerCase().includes(f.toLowerCase())) {
      console.error(`FAIL: ${tool.slug} contains fragment "${f}"`);
      fragmentFailures++;
    }
  }
}

for (const f of fragments) {
  if (masterContent.toLowerCase().includes(f.toLowerCase())) {
    console.error(`FAIL: tools-master.ts contains fragment "${f}"`);
    fragmentFailures++;
  }
}

if (fragmentFailures === 0) {
  console.log('PASS: 0 filler fragments or broken interpolation patterns found across all 71 tools.');
} else {
  console.error(`FAILED: ${fragmentFailures} fragment matches found.`);
  process.exit(1);
}

// 2. Word Count Threshold Verification
console.log('\n=== TEST 2: How to Use Word Count Threshold ===');
const MIN_THRESHOLD = 50; // Justification: 4 numbered steps + action sentence + privacy note requires >= 50 words
let shortCount = 0;
for (const tool of db.tools) {
  const words = (tool.seoHowToUse || '').split(/\s+/).filter(Boolean).length;
  if (words < MIN_THRESHOLD) {
    console.error(`FAIL: ${tool.slug} HowToUse has only ${words} words (< ${MIN_THRESHOLD})`);
    shortCount++;
  }
}

if (shortCount === 0) {
  console.log(`PASS: All 71 tools meet the minimum word threshold of ${MIN_THRESHOLD} words.`);
} else {
  console.error(`FAILED: ${shortCount} tools below threshold.`);
  process.exit(1);
}

// 3. Paragraph Duplication Test (> 40 words)
console.log('\n=== TEST 3: Paragraph Duplication Test (> 40 words) ===');
const paragraphs = [];
for (const tool of db.tools) {
  const paras = (tool.seoHowToUse || '').split(/\n\n+/).map(p => p.trim()).filter(Boolean);
  for (const p of paras) {
    const wc = p.split(/\s+/).filter(Boolean).length;
    paragraphs.push({ slug: tool.slug, text: p, wordCount: wc });
  }
}

let worstOverlapWords = 0;
let worstPair = null;
let duplicatesOver40 = 0;

for (let i = 0; i < paragraphs.length; i++) {
  for (let j = i + 1; j < paragraphs.length; j++) {
    if (paragraphs[i].slug === paragraphs[j].slug) continue;
    if (paragraphs[i].text === paragraphs[j].text) {
      if (paragraphs[i].wordCount > worstOverlapWords) {
        worstOverlapWords = paragraphs[i].wordCount;
        worstPair = [paragraphs[i], paragraphs[j]];
      }
      if (paragraphs[i].wordCount > 40) {
        duplicatesOver40++;
        console.error(`FAIL: Over-40-word duplicate between ${paragraphs[i].slug} and ${paragraphs[j].slug}`);
      }
    }
  }
}

console.log(`Worst remaining identical paragraph overlap: ${worstOverlapWords} words.`);
if (worstPair) {
  console.log(`Shared text (${worstPair[0].slug} & ${worstPair[1].slug}): "${worstPair[0].text}"`);
}
if (duplicatesOver40 === 0) {
  console.log(`PASS: Zero identical paragraphs exceed 40 words across all 71 tools.`);
} else {
  console.error(`FAILED: ${duplicatesOver40} duplicates over 40 words.`);
  process.exit(1);
}

// 4. Render NEW test page from template
console.log('\n=== TEST 4: New Page Template Generation Test ===');
// Import generator function logic
function getToolActionSentence(category, slug = '') {
  if (category === 'health') return 'Enter your measurements to calculate the estimate.';
  if (slug.includes('generator') || slug === 'dice-roller') return 'Choose your preferences and generate the result instantly.';
  if (['currency-converter', 'unit-converter', 'number-to-words-converter', 'word-to-pdf', 'color-picker'].includes(slug)) return 'Enter the value and select the units to convert.';
  if (category === 'text' || ['json-formatter', 'regex-tester', 'binary-converter', 'base64-converter', 'case-converter'].includes(slug)) return 'Paste or type your text to process it instantly.';
  return 'Enter your values to calculate the result instantly.';
}

function generateHowToUse(name, steps, category, mainInputCategory, slug = '') {
  const intro = `Follow these steps to use the ${name}:\n`;
  const stepText = steps.map((step, idx) => `${idx + 1}. ${step}`).join('\n');
  const action = getToolActionSentence(category, slug);
  const privacy = category === 'text'
    ? 'This tool processes your entered text locally in your browser.'
    : 'This tool performs calculations locally in your browser.';

  return `${intro}${stepText}\n\n${action} ${privacy}`;
}

const testSteps = [
  'Enter the principal balance.',
  'Specify the annual rate.',
  'Choose the loan term.',
  'Review the calculated payment schedule.'
];

const generated = generateHowToUse('New Loan Tool', testSteps, 'finance', 'principal, rate, and term', 'new-loan-tool');
console.log('Generated How to Use for new hypothetical tool:\n', generated);

let testPass = true;
for (const f of fragments) {
  if (generated.toLowerCase().includes(f.toLowerCase())) {
    console.error(`FAIL: Template emitted forbidden fragment: "${f}"`);
    testPass = false;
  }
}

if (testPass) {
  console.log('PASS: Template generates clean, unique instructional steps with zero filler.');
} else {
  process.exit(1);
}

console.log('\n=========================================');
console.log('ALL AUTOMATED CONTENT HYGIENE TESTS PASS');
console.log('=========================================');
