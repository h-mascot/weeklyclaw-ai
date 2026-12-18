/**
 * Shared public-record policy for every public surface: the public library
 * builder, the page renderer, and the Herald Labs site manifest.
 *
 * The predicate is allowlist-only. A record is public when every present
 * status, publication, and visibility field says so; anything else — including
 * `not_public`, `draft`, `scheduled`, `pending`, or an explicit `false` / `0` /
 * `"false"` flag — is excluded. There is deliberately no parallel denylist to
 * drift out of sync with the allowlist.
 *
 * `data/public-episode-supplements.json` may additionally withhold specific
 * weeks from every public surface via `excludedWeeks`, an object keyed by week
 * number (e.g. `{ "41": { "reason": "unreleased" } }`).
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const SUPPLEMENT_RELATIVE_PATH = join('data', 'public-episode-supplements.json');

/** `status` values a public catalogue record may carry. */
export const PUBLIC_EPISODE_STATUSES = new Set(['published', 'archived']);

/** `publicationStatus` values a public catalogue record may carry. */
export const PUBLIC_PUBLICATION_STATUSES = new Set(['published', 'archived', 'public_verified', 'unknown']);

function normalizeToken(value) {
  return String(value).trim().toLowerCase();
}

/** Explicit negative in any encoding the catalogue sources use: `false`, `0`, `"false"`. */
export function isExplicitFalse(value) {
  return value === false || value === 0 || normalizeToken(value) === 'false';
}

/** Explicit affirmative in any encoding the catalogue sources use: `true`, `1`, `"true"`. */
export function isExplicitTrue(value) {
  return value === true || value === 1 || normalizeToken(value) === 'true';
}

function isAbsentOrAllowed(value, allowed) {
  return value === undefined || value === null || allowed.has(normalizeToken(value));
}

/**
 * The single public-record predicate. Pure and total: safe on any input.
 * Does not judge week-level exclusions; pair it with `excludedWeeksFromSupplement`.
 */
export function isPublicEpisodeRecord(record) {
  if (!record || typeof record !== 'object') return false;
  if ([record.public, record.isPublic, record.sourcePublic, record.publiclyAvailable].some(isExplicitFalse)) {
    return false;
  }
  if ([record.upcoming, record.draft].some(isExplicitTrue)) return false;
  if (!isAbsentOrAllowed(record.status, PUBLIC_EPISODE_STATUSES)) return false;
  if (!isAbsentOrAllowed(record.publicationStatus, PUBLIC_PUBLICATION_STATUSES)) return false;
  for (const visibility of [record.visibility, record.sourceVisibility, record.source_visibility]) {
    if (visibility !== undefined && visibility !== null && normalizeToken(visibility) !== 'public') {
      return false;
    }
  }
  return true;
}

/**
 * Weeks withheld from every public surface by the supplements file.
 * Accepts the documented object-keyed-by-week shape (or an array of weeks).
 */
export function excludedWeeksFromSupplement(supplement) {
  const raw = supplement?.excludedWeeks;
  const keys = Array.isArray(raw) ? raw : Object.keys(raw || {});
  return new Set(keys.map(Number));
}

/** Weeks withheld from every public surface, read from `rootDir/data/public-episode-supplements.json`. */
export function readExcludedWeeks(rootDir) {
  const supplementPath = join(rootDir, SUPPLEMENT_RELATIVE_PATH);
  if (!existsSync(supplementPath)) return new Set();
  return excludedWeeksFromSupplement(JSON.parse(readFileSync(supplementPath, 'utf8')));
}
