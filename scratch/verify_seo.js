async function test() {
  const urls = [
    'https://smile049.jp/',
    'https://smile049.jp/simulator/',
    'https://smile049.jp/cases/',
    'https://smile049.jp/stories/',
    'https://smile049.jp/company/',
    'https://smile049.jp/contact/',
    'https://smile049.jp/plan-hobby/',
    'https://smile049.jp/column/adjust-area-garage/',
    'https://smile049.jp/llms.txt',
    'https://smile049.jp/non-existing-404-test'
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      const text = await res.text();
      const titleMatch = text.match(/<title>([^<]+)<\/title>/);
      const canonicalMatch = text.match(/<link rel="canonical" href="([^"]+)"/);
      console.log(`[${res.status}] ${url}`);
      if (titleMatch) console.log(`  Title: ${titleMatch[1]}`);
      if (canonicalMatch) console.log(`  Canonical: ${canonicalMatch[1]}`);
      console.log(`  Length: ${text.length} chars`);
    } catch (e) {
      console.error(`Error fetching ${url}:`, e.message);
    }
  }
}
test();

