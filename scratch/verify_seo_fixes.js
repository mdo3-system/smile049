async function verify() {
  // 1. 特集ページ saishin-dual-life-guide.html
  const resGuide = await fetch('https://smile049.jp/saishin-dual-life-guide.html');
  const textGuide = await resGuide.text();
  console.log('=== saishin-dual-life-guide.html ===');
  console.log('Status:', resGuide.status);
  console.log('Title:', textGuide.match(/<title>([^<]+)<\/title>/)?.[1]);
  console.log('Description:', textGuide.match(/<meta name="description" content="([^"]+)"/)?.[1]?.slice(0, 50) + '...');
  console.log('Canonical:', textGuide.match(/<link rel="canonical" href="([^"]+)"/)?.[1]);
  console.log('OG:Title:', textGuide.match(/<meta property="og:title" content="([^"]+)"/)?.[1]);
  console.log('Has JSON-LD:', textGuide.includes('application/ld+json'));

  // 2. トップページ
  const resTop = await fetch('https://smile049.jp/');
  const textTop = await resTop.text();
  console.log('\n=== Top Page (smile049.jp) ===');
  console.log('Status:', resTop.status);
  console.log('priceRange:', textTop.match(/"priceRange":\s*"([^"]+)"/)?.[1]);
  const faqQuestions = [...textTop.matchAll(/"@type":\s*"Question"/g)].length;
  console.log('FAQ Questions in JSON-LD:', faqQuestions);
  const imgCountTop = [...textTop.matchAll(/<img\s+/g)].length;
  const linkCountTop = [...textTop.matchAll(/<a\s+[^>]*href=/g)].length;
  console.log('Image count in HTML:', imgCountTop);
  console.log('Internal/External Link count in HTML:', linkCountTop);
  console.log('HTML Length:', textTop.length);

  // 3. 施工事例ページ cases
  const resCases = await fetch('https://smile049.jp/cases/');
  const textCases = await resCases.text();
  console.log('\n=== Cases Page (smile049.jp/cases/) ===');
  console.log('Status:', resCases.status);
  const imgCountCases = [...textCases.matchAll(/<img\s+/g)].length;
  const linkCountCases = [...textCases.matchAll(/<a\s+[^>]*href=/g)].length;
  console.log('Image count in HTML:', imgCountCases);
  console.log('Link count in HTML:', linkCountCases);
  console.log('HTML Length:', textCases.length);
}

verify();
