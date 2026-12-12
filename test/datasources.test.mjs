// 2.0.22: the site credits its data (the brand list is CC BY-SA 4.0: credit and the licence are required).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../public/privacy.html', import.meta.url), 'utf8');

test('every language of the privacy page names the sources, the author and the licence', () => {
  for (const l of ['en', 'kn', 'hi']) {
    const a = page.indexOf(`<article data-l="${l}"`);
    const part = page.slice(a, page.indexOf('</article>', a));
    for (const must of ['kaggle.com/datasets/shudhanshusingh/az-medicine-dataset-of-india', 'Shudhanshu Singh', 'creativecommons.org/licenses/by-sa/4.0', 'github.com/darshanrajagoli/samesalt', 'janaushadhi.gov.in', 'nppa.gov.in', 'data.gov.in']) assert.ok(part.includes(must), `${l}: ${must}`);
  }
  assert.match(page, /<section class="card" id="sources">/, 'a link can point to it');
});
