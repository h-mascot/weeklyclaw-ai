import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CANONICAL_URL,
  YOUTUBE_CHANNEL_FEED_URL,
  buildHeraldSiteManifest,
  canonicalJson,
  isPublishedPublicEpisode,
  sha256Hex,
  writeHeraldSiteManifest,
} from './build-herald-manifest.mjs';
import { excludedWeeksFromSupplement } from './public-episode-policy.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MAX_HIGHLIGHTS = 6;

// Every brand asset computeVisualRevision requires, relative to the repo root.
const BRAND_ASSETS = [
  'favicon.svg',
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
];

/** Temporary site root with the real brand assets plus a synthetic catalogue. */
function createFixtureRoot({ episodes, podcast = { description: 'Fixture public show description.' }, supplement = null }) {
  const tempRoot = mkdtempSync(join(tmpdir(), 'weeklyclaw-herald-manifest-'));
  for (const rel of [...BRAND_ASSETS, 'assets/episode-art-v2']) {
    const dest = join(tempRoot, rel);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(join(REPO_ROOT, rel), dest, { recursive: true });
  }
  writeFileSync(join(tempRoot, 'episodes.json'), JSON.stringify({ podcast, episodes }, null, 2));
  if (supplement) {
    mkdirSync(join(tempRoot, 'data'), { recursive: true });
    writeFileSync(join(tempRoot, 'data', 'public-episode-supplements.json'), JSON.stringify(supplement, null, 2));
  }
  return tempRoot;
}

function youtubeEpisode(week, extra = {}) {
  const videoId = `vid${String(week).padStart(8, '0')}`.slice(0, 11);
  return {
    week,
    title: `Episode ${week} | Weekly Claw ${week}`,
    date: `2026-${String(((week - 1) % 12) + 1).padStart(2, '0')}-${String(((week - 1) % 28) + 1).padStart(2, '0')}`,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    videoId,
    status: 'published',
    visibility: 'public',
    ...extra,
  };
}

/**
 * The weeks a public surface may highlight, derived from the canonical catalogue
 * plus the supplements file rather than hardcoded. Returns week labels newest first.
 */
function deriveExpectedHighlightWeeks() {
  const catalogue = JSON.parse(readFileSync(join(REPO_ROOT, 'episodes.json'), 'utf8'));
  const supplement = JSON.parse(readFileSync(join(REPO_ROOT, 'data', 'public-episode-supplements.json'), 'utf8'));
  const excludedWeeks = excludedWeeksFromSupplement(supplement);
  const weeks = (Array.isArray(catalogue.episodes) ? catalogue.episodes : [])
    .filter((episode) => Number.isInteger(episode.week) && !excludedWeeks.has(episode.week) && isPublishedPublicEpisode(episode))
    .map((episode) => episode.week)
    .sort((a, b) => b - a);
  return {
    weeks: weeks.map((week) => `W${week}`),
    excludedWeeks: [...excludedWeeks].map((week) => `W${week}`),
  };
}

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
  assert.ok(Array.isArray(highlights) && highlights.length > 0 && highlights.length <= MAX_HIGHLIGHTS);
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
  // contentHash must cover every manifest field except itself and the derived timestamp.
  const { contentHash, updatedAt, ...hashedFields } = parsed;
  assert.equal(sha256Hex(canonicalJson(hashedFields)), contentHash);
  assert.match(parsed.updatedAt, /^\d{4}-\d{2}-\d{2}T00:00:00\.000Z$/);
  assert.match(parsed.visualRevision, /^[a-f0-9]{12}$/);

  assert.equal(parsed.feeds.json, 'https://weeklyclaw.ai/episodes.json');
  assert.equal(parsed.feeds.atom, YOUTUBE_CHANNEL_FEED_URL);
  assert.equal(parsed.feeds.rss, 'https://weeklyclaw.ai/feed.xml');
  assert.equal(parsed.feeds.llms, 'https://weeklyclaw.ai/llms.txt');
  assert.equal(parsed.feeds.sitemap, 'https://weeklyclaw.ai/sitemap.xml');

  // Highlights must follow episodes.json + public-episode-supplements.json, never a hardcoded week.
  const expected = deriveExpectedHighlightWeeks();
  assert.ok(expected.weeks.length > 0, 'episodes.json must contain at least one published public episode');
  assert.deepEqual(parsed.highlights.map((item) => item.week), expected.weeks.slice(0, MAX_HIGHLIGHTS));
  assert.equal(parsed.counts.archivedEpisodes, expected.weeks.length);
  for (const excludedWeek of expected.excludedWeeks) {
    assert.equal(
      parsed.highlights.some((item) => item.week === excludedWeek),
      false,
      `${excludedWeek} is withheld by excludedWeeks and must not be highlighted`
    );
  }

  assert.equal(parsed.counts.latestWeek, parsed.highlights[0].week);
  assert.equal(parsed.updatedAt, `${parsed.highlights[0].date}T00:00:00.000Z`);
  assert.ok(parsed.counts.archivedEpisodes >= parsed.highlights.length);
});

test('excludes upcoming, draft, private, and unreleased episodes and reacts to visual asset edits', () => {
  const tempRoot = createFixtureRoot({
    episodes: [
      youtubeEpisode(42, { title: 'Upcoming Secret Show | Weekly Claw 42', status: 'upcoming' }),
      youtubeEpisode(41, { title: 'Draft Episode 41 | Weekly Claw 41', status: 'draft', visibility: 'private' }),
      youtubeEpisode(40, { title: 'Open Weights Are Back | Weekly Claw 40', videoId: 'lA-oKOI-odc', url: 'https://www.youtube.com/watch?v=lA-oKOI-odc', date: '2026-12-04' }),
      youtubeEpisode(39, { title: 'Private Recording | Weekly Claw 39', date: '2026-11-20', visibility: 'private' }),
      youtubeEpisode(38, { title: 'Legacy Public Episode', date: '2026-11-13', status: undefined, visibility: undefined }),
    ],
  });
  try {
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

test('honors excludedWeeks from public-episode-supplements.json and excludes unpublished or non-public records', () => {
  const supplement = {
    schemaVersion: 1,
    asOf: '2026-12-18',
    sourceSnapshot: { revision: 'fixture' },
    transcripts: {},
    limitations: [],
    archiveEpisodes: [],
    excludedWeeks: { 40: { reason: 'withheld from every public surface' } },
  };
  const episodes = [
    youtubeEpisode(45, { status: 'draft' }),
    youtubeEpisode(44, { visibility: 'not_public' }),
    youtubeEpisode(43, { publicationStatus: 'unpublished' }),
    youtubeEpisode(42, { publicationStatus: 'not_public' }),
    youtubeEpisode(41, { isPublic: 'false' }),
    youtubeEpisode(40),
    youtubeEpisode(39),
    youtubeEpisode(38, { upcoming: true }),
    youtubeEpisode(37, { public: 0 }),
    youtubeEpisode(36, { status: 'archived' }),
    youtubeEpisode(35, { status: undefined, visibility: undefined }),
  ];
  const tempRoot = createFixtureRoot({ episodes, supplement });
  try {
    const first = writeHeraldSiteManifest(tempRoot);
    assert.deepEqual(
      first.manifest.highlights.map((h) => h.week),
      ['W39', 'W36', 'W35'],
      'only published public weeks outside excludedWeeks may be highlighted'
    );
    assert.equal(first.manifest.counts.archivedEpisodes, 3);
    assert.equal(first.manifest.counts.latestWeek, 'W39');

    // Positive control: the supplements file is what withholds W40, nothing else.
    writeFileSync(join(tempRoot, 'data', 'public-episode-supplements.json'), JSON.stringify({ ...supplement, excludedWeeks: {} }));
    const second = writeHeraldSiteManifest(tempRoot);
    assert.deepEqual(
      second.manifest.highlights.map((h) => h.week),
      ['W40', 'W39', 'W36', 'W35']
    );
    assert.equal(second.manifest.counts.latestWeek, 'W40');
    assert.notEqual(second.manifest.contentHash, first.manifest.contentHash);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('excludedWeeksFromSupplement fails closed on a malformed excludedWeeks', () => {
  // Well-formed shapes: absent, null, empty, object-keyed, or an array of numbers / digit strings.
  assert.deepEqual(excludedWeeksFromSupplement({}), new Set());
  assert.deepEqual(excludedWeeksFromSupplement({ excludedWeeks: null }), new Set());
  assert.deepEqual(excludedWeeksFromSupplement({ excludedWeeks: {} }), new Set());
  assert.deepEqual(excludedWeeksFromSupplement({ excludedWeeks: [] }), new Set());
  assert.deepEqual(excludedWeeksFromSupplement({ excludedWeeks: { 41: { reason: 'unreleased' } } }), new Set([41]));
  assert.deepEqual(excludedWeeksFromSupplement({ excludedWeeks: { '41': null } }), new Set([41]));
  assert.deepEqual(excludedWeeksFromSupplement({ excludedWeeks: [41, '42', 41] }), new Set([41, 42]));

  // Wrong container: a bare `41` used to withhold nothing (fail open) and `"41"` used to withhold weeks 0 and 1.
  for (const excludedWeeks of [41, '41', true]) {
    assert.throws(
      () => excludedWeeksFromSupplement({ excludedWeeks }),
      /excludedWeeks must be an object keyed by week number or an array of week numbers/,
      `expected a bare ${JSON.stringify(excludedWeeks)} to throw`
    );
  }

  // Keys / entries that are not positive integer weeks must throw rather than coerce.
  const malformed = [
    { NaN: {} }, { abc: {} }, { '4.5': {} }, { '': {} }, { ' 41': {} }, { 0: {} }, { '-1': {} },
    [NaN], [0], [-1], [4.5], [Infinity], ['NaN'], ['0x29'], ['1e2'], [''], [true], [null], [undefined], [[41]], [{ week: 42 }],
  ];
  for (const excludedWeeks of malformed) {
    assert.throws(
      () => excludedWeeksFromSupplement({ excludedWeeks }),
      /must be a positive integer week number/,
      `expected malformed excludedWeeks ${JSON.stringify(excludedWeeks)} to throw`
    );
  }

  // End to end: a fail-open shape aborts the build before any manifest is written.
  const tempRoot = createFixtureRoot({
    episodes: [youtubeEpisode(40), youtubeEpisode(41)],
    supplement: { schemaVersion: 1, transcripts: {}, archiveEpisodes: [], excludedWeeks: 41 },
  });
  try {
    assert.throws(() => writeHeraldSiteManifest(tempRoot), /excludedWeeks must be an object/);
    assert.equal(existsSync(join(tempRoot, '.well-known', 'herald-site.json')), false);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});
