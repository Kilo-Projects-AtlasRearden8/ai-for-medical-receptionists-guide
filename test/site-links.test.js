const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { join, resolve, dirname } = require('node:path');

const SITE_DIR = resolve('site');

function htmlFiles() {
  return readdirSync(SITE_DIR).filter((f) => f.endsWith('.html')).sort();
}

function extractLinks(html) {
  const links = [];
  const attrRe = /(?:href|src)=["']([^"']+)["']/gi;
  let match;
  while ((match = attrRe.exec(html)) !== null) {
    links.push(match[1]);
  }
  return links;
}

function isInternalFileLink(url) {
  if (!url || url.startsWith('#')) return false;
  if (url.startsWith('http://') || url.startsWith('https://')) return false;
  if (url.startsWith('mailto:') || url.startsWith('tel:')) return false;
  const path = url.split('?')[0].split('#')[0];
  return path.length > 0;
}

function resolveLink(fromPage, url) {
  const fromDir = dirname(join(SITE_DIR, fromPage));
  return resolve(fromDir, url.split('?')[0].split('#')[0]);
}

describe('site internal links', () => {
  for (const page of htmlFiles()) {
    test(`${page}: every internal link resolves to an existing file`, () => {
      const html = readFileSync(join(SITE_DIR, page), 'utf8');
      const links = extractLinks(html).filter(isInternalFileLink);
      for (const url of links) {
        const target = resolveLink(page, url);
        assert.doesNotThrow(() => readFileSync(target, 'utf8'),
          `${page}: broken link "${url}" -> ${target}`);
      }
    });
  }
});

test('site navigation connects all pages', () => {
  const pages = htmlFiles();
  const byName = Object.fromEntries(pages.map((p) => [p, readFileSync(join(SITE_DIR, p), 'utf8')]));
  for (const page of pages) {
    const html = byName[page];
    for (const other of pages) {
      if (other === page) continue;
      assert.ok(
        html.includes(`href="${other}"`),
        `${page} should link to ${other}`
      );
    }
  }
});

test('site/style.css exists and is linked from every page', () => {
  assert.ok(readFileSync(join(SITE_DIR, 'style.css'), 'utf8').length > 0);
  for (const page of htmlFiles()) {
    const html = readFileSync(join(SITE_DIR, page), 'utf8');
    assert.ok(html.includes('href="style.css"'), `${page} links style.css`);
  }
});

test('every page shows the Asdale Dynamics credit', () => {
  for (const page of htmlFiles()) {
    const html = readFileSync(join(SITE_DIR, page), 'utf8');
    assert.ok(html.includes('Asdale Dynamics, LLC'), `${page} credits Asdale Dynamics, LLC`);
  }
});

test('docs exist and contain the privacy rule', () => {
  const docs = readdirSync('docs').filter((f) => f.endsWith('.md'));
  assert.ok(docs.length >= 3, 'expected at least 3 docs');
  for (const doc of docs) {
    const md = readFileSync(join('docs', doc), 'utf8');
    assert.ok(
      md.includes('never paste patient names') || md.includes('Never paste patient names'),
      `${doc} states the privacy rule`
    );
  }
});
