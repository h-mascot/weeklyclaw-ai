import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CANONICAL_URL,
  YOUTUBE_CHANNEL_FEED_URL,
  buildHeraldSiteManifest,
  canonicalJson,
  sha256Hex,
  writeHeraldSiteManifest,
} from './build-herald-manifest.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Mirror of HeraldLab/herald-labs-site/scripts/sync-child-sites.mjs parseManifest contract
function parseHeraldManifestContract(rawText, site) {
  const parsed = JSON.parse(rawText);
  assert.equal(typeof parsed, 'object');
  assert.ok(parsed && !Array.isArray(parsed));
  const hasManifestKeys = [
    'schemaVersion',
    'name',
    'status',
    'tagline',
    'highlights',
    'latestHighlights',
    'visualRevision',
  ].some((k) => k in parsed);
  assert.equal(hasManifestKeys, true);

  const highlights = parsed.latestHighlights || parsed.highlights;
  assert.ok(Array.isArray(highlights) && highlights.length > 0 && highlights.length <= 6);
  for (const item of highlights) {
    assert.equal(typeof item.title, 'string');
    assert.ok(item.title.trim().length > 0);
    assert.equal(typeof item.url, 'string');
    const url = new URL(item.url);
    assert.ok(url.protocol === 'https:' || url.protocol === 'http:');
    assert.ok(!/github\.com/i.test(url.hostname));
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(item.type, 'Episode');
    assert.match(item.week, /^W\d+$/);
  }

  assert.equal(parsed.name, site.name);
  assert.equal(parsed.status, 'live');
  assert.equal(typeof parsed.tagline, 'string');
  assert.ok(parsed.tagline.length > 0);
  assert.match(String(parsed.visualRevision), /^[a-f0-9]{12}$/);
  assert.equal(typeof parsed.counts, 'object');
  assert.ok(!Array.isArray(parsed.counts));
  for (const value of Object.values(parsed.counts)) {
    assert.ok(
      value === null ||
        typeof value === 'number' ||
        typeof value === 'boolean' ||
        typeof value === 'string'
    );
  }
  return parsed;
}

test('buildHeraldSiteManifest is byte-for-byte deterministic across runs', () => {
  const first = buildHeraldSiteManifest(REPO_ROOT);
  const second = buildHeraldSiteManifest(REPO_ROOT);

  assert.deepEqual(first, second);
  const firstBytes = `${JSON.stringify(first, null, 2)}\n`;
  const secondBytes = `${JSON.stringify(second, null, 2)}\n`;
  assert.equal(firstBytes, secondBytes);
  assert.equal(sha256Hex(firstBytes), sha256Hex(secondBytes));
  assert.equal(first.contentHash, second.contentHash);
  assert.equal(first.visualRevision, second.visualRevision);
});

test('manifest satisfies Herald Labs schemaVersion 1.0 and parseManifest contract', () => {
  const manifest = buildHeraldSiteManifest(REPO_ROOT);
  const raw = `${JSON.stringify(manifest, null, 2)}\n`;

  const parsed = parseHeraldManifestContract(raw, {
    slug: 'weeklyclaw',
    name: 'Weekly Claw',
    canonicalUrl: CANONICAL_URL,
  });

  assert.equal(parsed.schemaVersion, '1.0');
  assert.equal(parsed.slug, 'weeklyclaw');
  assert.equal(parsed.name, 'Weekly Claw');
  assert.equal(parsed.canonicalUrl, CANONICAL_URL);
  assert.equal(parsed.status, 'live');
  assert.match(parsed.contentHash, /^[a-f0-9]{64}$/);
  assert.match(parsed.updatedAt, /^\d{4}-\d{2}-\d{2}T00:00:00\.000Z$/);
  assert.match(parsed.visualRevision, /^[a-f0-9]{12}$/);

  assert.equal(parsed.feeds.json, 'https://weeklyclaw.ai/episodes.json');
  assert.equal(parsed.feeds.atom, YOUTUBE_CHANNEL_FEED_URL);
  assert.equal(parsed.feeds.rss, 'https://weeklyclaw.ai/feed.xml');
  assert.equal(parsed.feeds.llms, 'https://weeklyclaw.ai/llms.txt');
  assert.equal(parsed.feeds.sitemap, 'https://weeklyclaw.ai/sitemap.xml');

  assert.equal(parsed.counts.latestWeek, parsed.highlights[0].week);
  assert.equal(parsed.updatedAt, `${parsed.highlights[0].date}T00:00:00.000Z`);
  assert.ok(parsed.counts.archivedEpisodes >= parsed.highlights.length);
  assert.equal(parsed.highlights.some((item) => item.week === 'W41'), false);
});

test('excludes upcoming, draft, private, and unreleased episodes and reacts to visual asset edits', () => {
  const tempRoot = mkdtempSync(join(tmpdir(), 'weeklyclaw-herald-manifest-'));
  try {
    for (const rel of [
      'favicon.svg',
      'feed.xml',
      'llms.txt',
      'sitemap.xml',
      'assets/og-image.jpg',
      'assets/weeklyclaw-hosts-source.png',
      'assets/andy-cutout-20261101.png',
      'assets/henry-cutout-20261101.png',
      'assets/host-avatars/andy.png',
      'assets/host-avatars/henry.png',
      'assets/agents/ada-avatar.jpg',
      'assets/agents/max-avatar.png',
      'assets/sponsors/herald.jpg',
      'assets/sponsors/heritage-logo.png',
      'assets/sponsors/openclaw.svg',
      'assets/episode-art-v2',
    ]) {
      const dest = join(tempRoot, rel);
      mkdirSync(dirname(dest), { recursive: true });
      cpSync(join(REPO_ROOT, rel), dest, { recursive: true });
    }

    const fixtureEpisodes = {
      podcast: {
        name: 'The Weekly Claw',
        site: 'https://weeklyclaw.ai',
        description: 'Fixture public show description.',
      },
      episodes: [
        {
          week: 42,
          title: 'Upcoming Secret Show | Weekly Claw 42',
          date: '2026-12-18',
          url: 'https://www.youtube.com/watch?v=AAAAAAAAAAA',
          videoId: 'AAAAAAAAAAA',
          status: 'upcoming',
          visibility: 'public',
        },
        {
          week: 41,
          title: 'Draft Episode 41 | Weekly Claw 41',
          date: '2026-12-11',
          url: 'https://www.youtube.com/watch?v=BBBBBBBBBBB',
          videoId: 'BBBBBBBBBBB',
          status: 'draft',
          visibility: 'private',
        },
        {
          week: 40,
          title: 'Open Weights Are Back | Weekly Claw 40',
          date: '2026-12-04',
          url: 'https://www.youtube.com/watch?v=lA-oKOI-odc',
          videoId: 'lA-oKOI-odc',
          status: 'published',
          visibility: 'public',
        },
        {
          week: 39,
          title: 'Private Recording | Weekly Claw 39',
          date: '2026-11-20',
          url: 'https://www.youtube.com/watch?v=CCCCCCCCCCC',
          videoId: 'CCCCCCCCCCC',
          status: 'published',
          visibility: 'private',
        },
        {
          week: 38,
          title: 'Legacy Public Episode',
          date: '2026-11-13',
          url: 'https://www.youtube.com/watch?v=DDDDDDDDDDD',
          videoId: 'DDDDDDDDDDD',
        },
      ],
    };
    writeFileSync(join(tempRoot, 'episodes.json'), JSON.stringify(fixtureEpisodes, null, 2));

    const first = writeHeraldSiteManifest(tempRoot);
    assert.equal(first.manifest.counts.archivedEpisodes, 2);
    assert.equal(first.manifest.counts.latestWeek, 'W40');
    assert.equal(first.manifest.updatedAt, '2026-12-04T00:00:00.000Z');
    assert.deepEqual(
      first.manifest.highlights.map((h) => ({ week: h.week, title: h.title })),
      [
        { week: 'W40', title: 'Open Weights Are Back' },
        { week: 'W38', title: 'Legacy Public Episode' },
      ]
    );

    const diskContent = readFileSync(join(tempRoot, '.well-known/herald-site.json'), 'utf8');
    assert.equal(diskContent, first.serialized);

    // Mutate a brand visual asset and verify visualRevision and contentHash change deterministically
    writeFileSync(join(tempRoot, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg"></svg>\n');
    const second = writeHeraldSiteManifest(tempRoot);
    assert.notEqual(second.manifest.visualRevision, first.manifest.visualRevision);
    assert.notEqual(second.manifest.contentHash, first.manifest.contentHash);
    assert.equal(second.manifest.updatedAt, first.manifest.updatedAt);

    // Verify canonicalJson key sorting invariance
    assert.equal(canonicalJson({ b: 1, a: { d: 2, c: 3 } }), '{"a":{"c":3,"d":2},"b":1}');
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});
