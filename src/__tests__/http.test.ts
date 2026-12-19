// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { randomUUID } from 'node:crypto';
import process from 'node:process';
import { SITE_URL } from '../lib/seo';

const baseUrl = process.env.SMOKE_BASE_URL;
const expectedRevision = process.env.SMOKE_EXPECTED_REVISION;
const smokeRun = randomUUID();
const request = (path: string) => {
  const url = new URL(path, baseUrl);
  url.searchParams.set('release-check', smokeRun);
  return fetch(url, { signal: AbortSignal.timeout(15_000) });
};

describe.runIf(Boolean(baseUrl))('real HTTP serving contract', () => {
  it('serves current content and canonical metadata on every public route', async () => {
    for (const [path, text] of [
      ['/', 'Selected work'],
      ['/about', 'About me'],
      ['/blog', 'How I run this website'],
      ['/blog/how-i-run-this-website', 'Hetzner VPS'],
    ]) {
      const response = await request(path);
      expect(response.status, path).toBe(200);
      expect(response.headers.get('content-type'), path).toContain('text/html');
      const html = await response.text();
      expect(html, path).toContain(text);
      expect(html, path).toContain(`rel="canonical" href="${SITE_URL}${path}"`);
      expect(html, path).toContain(`content="${SITE_URL}/og-image.png"`);
      expect(html, path).not.toMatch(/href="[^"]*revision\.txt/);
      if (path === '/') {
        expect(html).toContain('BoringHannover');
        expect(html).toContain('FabrikTakt');
        expect(html).not.toContain('Enterprise data foundations');
      }
      if (path === '/about') {
        const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
        const schema = blocks.map(block => JSON.parse(block[1])).find(item => item['@type'] === 'ProfilePage');
        expect(schema?.mainEntity['@id']).toBe(`${SITE_URL}/#person`);
        expect(schema?.mainEntity.jobTitle).toBe('Cloud Architect');
      }
    }
  }, 20_000);

  it('returns real 404s for an unknown page and a missing asset', async () => {
    for (const path of [
      '/release-check-missing-page',
      '/release-check-missing-page/index.html',
      '/ABOUT',
      '/Blog/how-i-run-this-website',
      '/blog/release-check-missing-post',
      '/assets/release-check-missing.js',
    ]) {
      const response = await request(path);
      expect(response.status, path).toBe(404);
      expect(response.headers.get('cache-control'), path).toContain('no-store');
      const html = await response.text();
      expect(html, path).toContain('Nothing lives at this URL.');
      expect(html, path).toContain('<meta name="robots" content="noindex"');
    }
  }, 20_000);

  it('redirects prerendered index files to routes the browser can hydrate', async () => {
    for (const [file, route] of [
      ['/index.html', '/'],
      ['/index%2ehtml', '/'],
      ['/about/index.html', '/about'],
      ['/about/%69ndex.html', '/about'],
      ['/blog/how-i-run-this-website/index.html', '/blog/how-i-run-this-website'],
    ]) {
      const response = await fetch(new URL(`${file}?ref=test`, baseUrl), { redirect: 'manual' });
      expect(response.status, file).toBe(301);
      expect(response.headers.get('location'), file).toBe(`${route}?ref=test`);
      expect((await request(route)).status, route).toBe(200);
    }
    expect((await request('/about/')).status).toBe(200);
  }, 20_000);

  it('redirects normalized page paths before the browser hydrates', async () => {
    for (const [file, route] of [
      ['//about', '/about'],
      ['/blog//how-i-run-this-website', '/blog/how-i-run-this-website'],
      ['/blog%2Fhow-i-run-this-website', '/blog/how-i-run-this-website'],
      ['/about%2f', '/about/'],
    ]) {
      const url = new URL(baseUrl!);
      url.pathname = file;
      url.search = 'ref=test';
      const response = await fetch(url, { redirect: 'manual' });
      expect(response.status, file).toBe(301);
      expect(response.headers.get('location'), file).toBe(`${route}?ref=test`);
      expect((await fetch(new URL(route, baseUrl), { redirect: 'manual' })).status, route).toBe(200);
    }

    const missing = await request('/blog%2Funknown-post');
    expect(missing.status).toBe(404);
    expect(await missing.text()).toContain('Nothing lives at this URL.');
  }, 20_000);

  it('serves valid JavaScript from the first-party analytics proxy', async () => {
    const response = await request('/s/t.js');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toMatch(/javascript/);
    const script = await response.text();
    expect(script).not.toContain('<!doctype');
    expect(script.length).toBeGreaterThan(1000);
    expect(() => new Function(script)).not.toThrow();
    expect((await request('/s/api/send')).status).toBe(403);
  }, 20_000);

  it('serves security headers on documents, errors and the release endpoint', async () => {
    for (const route of ['/', '/release-check-missing-page', '/revision.txt']) {
      const { headers } = await request(route);
      expect(headers.get('content-security-policy'), route).toContain("script-src 'self'");
      expect(headers.get('content-security-policy'), route).toContain("frame-ancestors 'none'");
      expect(headers.get('strict-transport-security'), route).toBe('max-age=31536000');
      expect(headers.get('x-content-type-options'), route).toBe('nosniff');
      expect(headers.get('x-frame-options'), route).toBe('DENY');
      expect(headers.get('referrer-policy'), route).toBe('strict-origin-when-cross-origin');
      expect(headers.get('permissions-policy'), route).toContain('camera=()');
    }
    for (const route of ['/revision.txt', '/0003fb406392c14511a50a188de4d5e6.txt']) {
      const { headers } = await request(route);
      expect(headers.get('x-robots-tag'), route).toBe('noindex, nofollow');
    }
  }, 20_000);

  it('serves the social image, sitemap and cacheable fingerprinted assets', async () => {
    const image = await request('/og-image.png');
    expect(image.status).toBe(200);
    expect(image.headers.get('content-type')).toContain('image/png');
    const postCover = await request('/blog/how-i-run-this-website.webp');
    expect(postCover.status).toBe(200);
    expect(postCover.headers.get('content-type')).toContain('image/webp');
    const sitemap = await request('/sitemap.xml');
    expect(sitemap.status).toBe(200);
    const sitemapXml = await sitemap.text();
    expect(sitemapXml).toContain(`<loc>${SITE_URL}/about</loc>`);
    expect(sitemapXml).toContain(`<loc>${SITE_URL}/blog/how-i-run-this-website</loc>`);
    const homepage = await (await request('/')).text();
    const assetPath = homepage.match(/<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"/)?.[1];
    expect(assetPath).toBeDefined();
    const asset = await request(assetPath!);
    expect(asset.status).toBe(200);
    expect(asset.headers.get('cache-control')).toContain('immutable');
  }, 20_000);

  it.runIf(Boolean(expectedRevision))('serves the expected public revision', async () => {
    const revisionUrl = new URL('/revision.txt', baseUrl);

    // A public request can briefly return the previous revision after the deploy probe first sees the new one.
    await expect
      .poll(async () => {
        revisionUrl.searchParams.set('release', randomUUID());
        const revision = await fetch(revisionUrl, {
          headers: { 'Cache-Control': 'no-cache' },
          signal: AbortSignal.timeout(5_000),
        });
        expect(revision.status).toBe(200);
        expect(revision.headers.get('cache-control')).toContain('no-store');
        return (await revision.text()).trim();
      }, { interval: 1_000, timeout: 20_000 })
      .toBe(expectedRevision);
  }, 30_000);
});
