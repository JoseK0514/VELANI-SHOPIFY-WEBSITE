import test from 'node:test';
import assert from 'node:assert/strict';
import { routes, company, langOf } from '../src/content.mjs';
import { ES_PATHS } from '../src/content.es.mjs';
import { renderPage, escapeHtml } from '../src/render.mjs';

test('both business paths and every required company/legal destination exist', () => {
  for (const path of ['/', '/pages/nevora', '/pages/about', '/pages/contact', '/pages/help', '/pages/plans', '/pages/legal', '/pages/privacy', '/pages/cookies', '/pages/website-terms', '/pages/accessibility', '/pages/security']) assert.ok(routes[path], path);
  assert.equal(company.name, 'Velani');
  assert.equal(company.operator, 'VELANI LLC');
  assert.equal(company.email, 'support@thevelani.com');
});
test('unknown routes have a real missing-resource result', () => {
  assert.equal(renderPage('/missing-private-page', { target: 'preview' }).status, 404);
  assert.equal(renderPage('/pages/contact', { target: 'preview' }).status, 200);
});
test('all public routes have a document title, one main, one h1 and working legal navigation', () => {
  for (const path of Object.keys(routes)) {
    const { html, status } = renderPage(path, { target: 'preview' });
    assert.equal(status, 200, path);
    assert.match(html, /<title>[^<]+<\/title>/, path);
    assert.equal((html.match(/<main\b/g) || []).length, 1, path);
    // One visible h1: the contact page also carries the sent confirmation, hidden until a message is sent (its heading replaces the hero's)
    assert.equal((html.replace(/<div class="sent" id="inquiry-sent" tabindex="-1" hidden>[\s\S]*?<\/div>/, '').match(/<h1\b/g) || []).length, 1, path);
    for (const key of ['privacy', 'cookies', 'website-terms', 'accessibility']) {
      const href = '/pages/' + key;
      assert.ok(html.includes('href="' + (langOf(path) === 'es' ? ES_PATHS[href] || href : href) + '"'), path + ':' + key);
    }
    assert.doesNotMatch(html, /Fuel Coffee Drive|Coffee Bags|Sample Product|CONFIRM_|\[LEGAL_COMPANY_NAME\]/, path);
  }
});
test('product pages state availability without a checkout claim', () => {
  for (const path of ['/', '/pages/nevora']) {
    const { html } = renderPage(path, { target: 'preview' });
    assert.match(html, /available now/i);
    assert.doesNotMatch(html, /href=["'][^"']*(?:\/cart|\/checkout|\/account\/register)/);
  }
});
test('preview inquiry cannot point at the real contact transport', () => {
  const { html } = renderPage('/pages/contact', { target: 'preview' });
  assert.match(html, /preview/i);
  assert.match(html, /data-inquiry-mode="preview"/);
  assert.doesNotMatch(html, /action=["']\/contact(?:["'#?])/);
  assert.match(html, /disabled/);
  assert.doesNotMatch(html, /type=["']file["']/);
});
test('untrusted strings are encoded as text, including attribute-breaking input', () => {
  assert.equal(escapeHtml('<img src=x onerror="alert(1)"> & \'text\''), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; &#39;text&#39;');
});
test('local previews do not advertise themselves as public indexed pages', () => {
  const { html } = renderPage('/', { target: 'preview' });
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(html, /application\/ld\+json[^]*AggregateRating/);
});
const APP_DRAFT_LABELS = ['<i data-k="draft"></i>Draft</span>', '<span data-when="draft">Draft</span>', 'Coverage · Draft only', 'Review draft changes',
  'This assignment is added as drafts.', 'want to save them as drafts.', 'Save 1 draft assignment'];
test('NEVORA policy pages are public and published pages carry no preview wording', () => {
  for (const path of ['/pages/nevora-support', '/pages/nevora-privacy', '/pages/nevora-terms', '/pages/nevora-account-deletion']) assert.ok(routes[path], path);
  for (const path of Object.keys(routes)) {
    // The contact form and the Support client form show a preview form off the main theme (Shopify's form on the main theme)
    if (path === '/pages/contact' || path === '/pages/help') continue;
    const { html } = renderPage(path, { target: 'preview' });
    // The drawn NEVORA screens use the product's own word for a schedule change that is saved but not published.
    // Only these exact product labels are let through; any other use of the word on a page still fails.
    const text = APP_DRAFT_LABELS.reduce((out, label) => out.split(label).join(' '), html).replace(/<script[^]*?<\/script>|<[^>]+>/g, ' ');
    assert.doesNotMatch(text, /\bpreview\b|\bdraft\b|unpublished|must (?:be )?verif/i, path);
    assert.doesNotMatch(html, /Prototype|proto-toast/, path);
  }
});
test('NEVORA payroll is described as calculation, never payment or tax filing', () => {
  const { html } = renderPage('/pages/nevora', { target: 'preview' });
  assert.match(html, /calculates (?:payroll|pay)\b/);
  assert.match(html, /doesn(?:'|’)t pay employees or file payroll taxes/);
  assert.doesNotMatch(html, /NEVORA (?:pays|runs payroll|files)/);
});
test('custom work is gone from the source: no custom-software or project-terms routes, and no page links to them', () => {
  for (const path of ['/pages/custom-development', '/pages/es-a-la-medida', '/pages/software-project-terms']) assert.equal(routes[path], undefined, path);
  for (const path of Object.keys(routes)) assert.doesNotMatch(renderPage(path).html, /href="[^"]*(custom-development|es-a-la-medida|software-project-terms)/, path);
});
test('llms.txt and robots.txt name only pages that exist and no custom work', async () => {
  const { readFileSync } = await import('node:fs');
  for (const name of ['llms.txt.liquid', 'robots.txt.liquid']) {
    const text = readFileSync(new URL('../src/seo/' + name, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /custom-development|es-a-la-medida|software-project-terms|custom-software/, name);
    for (const [, path] of text.matchAll(/https:\/\/www\.thevelani\.com(\/pages\/[\w-]+)/g)) assert.ok(routes[path], name + ' links ' + path);
  }
  const llms = readFileSync(new URL('../src/seo/llms.txt.liquid', import.meta.url), 'utf8');
  for (const path of ['/pages/rondo', '/pages/relay', '/pages/es-rondo', '/pages/es-relay', '/pages/products']) assert.match(llms, new RegExp(path.replace(/\//g, '\\/') + '\\)'), 'llms.txt lists ' + path);
  assert.doesNotMatch(llms, /websites, booking apps|Coming later|nevora#(rondo|relay)/);
});
