import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const CANONICAL_URL = 'https://weeklyclaw.ai';
export const DEFAULT_TAGLINE =
  'A weekly live show about AI, agents, builders, and what is actually shipping.';
export const YOUTUBE_CHANNEL_FEED_URL =
  'https://www.youtube.com/feeds/videos.xml?channel_id=UCa0Mxn9vyx6NnU-aBgRcRvg';
export const MAX_HIGHLIGHTS = 6;

const PUBLIC_EPISODE_STATUSES = new Set(['published', 'archived']);
const PUBLIC_PUBLICATION_STATUSES = new Set(['published', 'archived', 'public_verified', 'unknown']);
const PRIVATE_OR_UNRELEASED_STATES = new Set([
  'private',
  'draft',
  'planned',
  'unpublished',
  'unreleased',
  'upcoming',
  'scheduled',
  'preview',
  'local_review_only',
  'ready',
]);

const BRAND_VISUAL_ASSETS = [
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

const VISUAL_ASSET_DIRS = ['assets/episode-art-v2'];

const FORBIDDEN_PATTERNS = [
  /github\.com\//i,
  /\/Users\/[^\s"']+/i,
  /\/home\/[^\s"']+/i,
  /\/private\/var\//i,
  /\/var\/folders\//i,
  /"sourcePath"/i,
  /"downloadUrl"/i,
  /"password"/i,
  /"cookie"/i,
];

/** Serialize JSON deterministically by sorting object keys recursively. */
export function canonicalJson(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => (item === undefined ? 'null' : canonicalJson(item))).join(',')}]`;
  }
  const keys = Object.keys(value)
    .filter((key) => value[key] !== undefined)
    .sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(',')}}`;
}

/** Return lowercase SHA-256 hex digest for UTF-8 string or Buffer input. */
export function sha256Hex(input) {
  return createHash('sha256').update(input).digest('hex');
}

function cleanPublicText(value) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanEpisodeTitle(title) {
  return cleanPublicText(title).replace(/\s*\|\s*Weekly ?Claw\s*#?\d*\s*$/i, '').trim();
}

function isSafePublicUrl(url) {
  try {
    const parsed = new URL(String(url));
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    if (/github\.com/i.test(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

function videoIdFromUrl(value) {
  try {
    const parsed = new URL(String(value));
    if (parsed.hostname === 'youtu.be') return parsed.pathname.slice(1);
    if (parsed.hostname === 'youtube.com' || parsed.hostname === 'www.youtube.com') {
      return parsed.searchParams.get('v');
    }
  } catch {
    return null;
  }
  return null;
}

export function isPublishedPublicEpisode(episode) {
  if (!episode || typeof episode !== 'object') return false;
  if (episode.public === false || episode.isPublic === false) return false;
  if (episode.sourcePublic === false || episode.publiclyAvailable === false) return false;
  if (episode.upcoming === true || episode.draft === true) return false;

  if (episode.status !== undefined && episode.status !== null) {
    const status = String(episode.status).trim().toLowerCase();
    if (!PUBLIC_EPISODE_STATUSES.has(status) || PRIVATE_OR_UNRELEASED_STATES.has(status)) {
      return false;
    }
  }

  if (episode.publicationStatus !== undefined && episode.publicationStatus !== null) {
    const pubStatus = String(episode.publicationStatus).trim().toLowerCase();
    if (!PUBLIC_PUBLICATION_STATUSES.has(pubStatus) || PRIVATE_OR_UNRELEASED_STATES.has(pubStatus)) {
      return false;
    }
  }

  for (const vis of [episode.visibility, episode.sourceVisibility, episode.source_visibility]) {
    if (vis !== undefined && vis !== null && String(vis).trim().toLowerCase() !== 'public') {
      return false;
    }
  }

  if (!Number.isInteger(episode.week) || episode.week < 1) return false;
  if (typeof episode.title !== 'string' || !cleanEpisodeTitle(episode.title)) return false;
  if (typeof episode.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(episode.date.trim())) {
    return false;
  }
  if (typeof episode.videoId !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(episode.videoId.trim())) {
    return false;
  }
  if (typeof episode.url !== 'string' || !isSafePublicUrl(episode.url.trim())) {
    return false;
  }
  if (videoIdFromUrl(episode.url.trim()) !== episode.videoId.trim()) {
    return false;
  }

  return true;
}

/**
 * Derive a deterministic 12-hex visual revision hash from key brand assets,
 * editorial artwork, and published episode thumbnails.
 */
export function computeVisualRevision(rootDir, publishedEpisodes = []) {
  const assetPaths = new Set();

  for (const relPath of BRAND_VISUAL_ASSETS) {
    const fullPath = join(rootDir, relPath);
    if (!existsSync(fullPath)) {
      throw new Error(`Missing required brand visual asset for visualRevision: ${relPath}`);
    }
    assetPaths.add(relPath);
  }

  for (const dirRelPath of VISUAL_ASSET_DIRS) {
    const dirFullPath = join(rootDir, dirRelPath);
    if (!existsSync(dirFullPath)) continue;
    const entries = readdirSync(dirFullPath, { withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
      .map((entry) => `${dirRelPath}/${entry.name}`)
      .sort((a, b) => a.localeCompare(b));
    for (const relPath of entries) {
      assetPaths.add(relPath);
    }
  }

  for (const episode of publishedEpisodes) {
    if (typeof episode.thumbnailUrl !== 'string') continue;
    const normalized = episode.thumbnailUrl.replace(/^\/+/, '');
    if (!/^assets\/youtube-thumbnails\/[A-Za-z0-9._-]+$/.test(normalized)) continue;
    const fullPath = join(rootDir, normalized);
    if (existsSync(fullPath)) {
      assetPaths.add(normalized);
    }
  }

  const sortedAssets = [...assetPaths].sort((a, b) => a.localeCompare(b));
  const fingerprints = sortedAssets.map((relPath) => ({
    path: relPath,
    sha256: sha256Hex(readFileSync(join(rootDir, relPath))),
  }));

  return sha256Hex(canonicalJson(fingerprints)).slice(0, 12);
}

export function assertPublicManifest(manifest) {
  const serialized = JSON.stringify(manifest);
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(serialized)) {
      throw new Error(`Manifest contains forbidden private or internal content matching ${pattern}`);
    }
  }
}

export function buildHeraldSiteManifest(rootDir) {
  const episodesPath = join(rootDir, 'episodes.json');
  if (!existsSync(episodesPath)) {
    throw new Error(`Missing episodes.json at ${episodesPath}`);
  }
  const episodesData = JSON.parse(readFileSync(episodesPath, 'utf8'));

  const publishedEpisodes = (Array.isArray(episodesData.episodes) ? episodesData.episodes : [])
    .filter(isPublishedPublicEpisode)
    .sort((a, b) => {
      if (b.week !== a.week) return b.week - a.week;
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return a.videoId.localeCompare(b.videoId);
    });

  if (!publishedEpisodes.length) {
    throw new Error('No published public episodes found in episodes.json');
  }

  const publicEpisodesPath = join(rootDir, 'public-episodes.json');
  let publicCatalogueEpisodes = null;
  let publishedTranscripts = null;
  if (existsSync(publicEpisodesPath)) {
    const publicLib = JSON.parse(readFileSync(publicEpisodesPath, 'utf8'));
    if (Number.isInteger(publicLib?.coverage?.episodeCount)) {
      publicCatalogueEpisodes = publicLib.coverage.episodeCount;
    }
    if (Array.isArray(publicLib?.coverage?.transcriptPublished)) {
      publishedTranscripts = publicLib.coverage.transcriptPublished.length;
    }
  }

  const latestEpisode = publishedEpisodes[0];
  const latestWeek = `W${latestEpisode.week}`;
  const tagline = cleanPublicText(episodesData?.podcast?.description) || DEFAULT_TAGLINE;

  const counts = {
    archivedEpisodes: publishedEpisodes.length,
    latestArchivedVideoId: latestEpisode.videoId.trim(),
    latestWeek,
    ...(publicCatalogueEpisodes !== null ? { publicCatalogueEpisodes } : {}),
    ...(publishedTranscripts !== null ? { publishedTranscripts } : {}),
  };

  const feeds = {
    json: `${CANONICAL_URL}/episodes.json`,
    atom: YOUTUBE_CHANNEL_FEED_URL,
    ...(existsSync(join(rootDir, 'feed.xml')) ? { rss: `${CANONICAL_URL}/feed.xml` } : {}),
    ...(existsSync(join(rootDir, 'llms.txt')) ? { llms: `${CANONICAL_URL}/llms.txt` } : {}),
    ...(existsSync(join(rootDir, 'sitemap.xml')) ? { sitemap: `${CANONICAL_URL}/sitemap.xml` } : {}),
  };

  const highlights = publishedEpisodes.slice(0, MAX_HIGHLIGHTS).map((episode) => {
    const episodePageExists = existsSync(join(rootDir, 'episodes', String(episode.week), 'index.html'));
    return {
      title: cleanEpisodeTitle(episode.title),
      url: `https://www.youtube.com/watch?v=${episode.videoId.trim()}`,
      ...(episodePageExists ? { episodeUrl: `${CANONICAL_URL}/episodes/${episode.week}/` } : {}),
      date: episode.date.trim().slice(0, 10),
      type: 'Episode',
      week: `W${episode.week}`,
    };
  });

  const visualRevision = computeVisualRevision(rootDir, publishedEpisodes);

  const semanticPayload = {
    schemaVersion: '1.0',
    slug: 'weeklyclaw',
    name: 'Weekly Claw',
    canonicalUrl: CANONICAL_URL,
    status: 'live',
    tagline,
    visualRevision,
    counts,
    feeds,
    highlights,
  };

  const contentHash = sha256Hex(canonicalJson(semanticPayload));
  const maxDate = publishedEpisodes
    .map((episode) => episode.date.trim().slice(0, 10))
    .sort((a, b) => b.localeCompare(a))[0];
  const updatedAt = `${maxDate}T00:00:00.000Z`;

  const manifest = {
    schemaVersion: '1.0',
    slug: 'weeklyclaw',
    name: 'Weekly Claw',
    canonicalUrl: CANONICAL_URL,
    status: 'live',
    tagline,
    contentHash,
    updatedAt,
    visualRevision,
    counts,
    feeds,
    highlights,
  };

  assertPublicManifest(manifest);
  return manifest;
}

export function writeHeraldSiteManifest(rootDir) {
  const manifest = buildHeraldSiteManifest(rootDir);
  const outDir = join(rootDir, '.well-known');
  const outPath = join(outDir, 'herald-site.json');
  mkdirSync(outDir, { recursive: true });
  const serialized = `${JSON.stringify(manifest, null, 2)}\n`;
  writeFileSync(outPath, serialized, 'utf8');
  return { manifest, outPath, serialized };
}

const isDirectExecution =
  process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));

if (isDirectExecution) {
  const rootDir = resolve(
    process.env.HERALD_MANIFEST_ROOT || resolve(dirname(fileURLToPath(import.meta.url)), '..')
  );
  const { manifest, outPath, serialized } = writeHeraldSiteManifest(rootDir);
  const fileSha = sha256Hex(serialized);
  console.log(
    `Built ${outPath} (${Buffer.byteLength(serialized, 'utf8')} bytes, latest=${manifest.counts.latestWeek}, archived=${manifest.counts.archivedEpisodes}, visualRevision=${manifest.visualRevision}, sha256=${fileSha.slice(0, 12)})`
  );
}
