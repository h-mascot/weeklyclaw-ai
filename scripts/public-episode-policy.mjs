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
 * number (e.g. `{ "41": { "reason": "unreleased" } }`). The reader fails closed:
 * a malformed `excludedWeeks` throws rather than silently withholding nothing.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { inspect } from 'node:util';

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
 * Parse one `excludedWeeks` key (object form) or entry (array form) into a week
 * number. Only a number or a decimal-digit string that is an integer >= 1 is
 * accepted; booleans, null, nested arrays/objects, NaN, 0, negatives, and
 * fractions all return NaN so the caller can fail closed instead of coercing
 * them (`Number(true)` is 1, `Number([41])` is 41, `Number(null)` is 0).
 */
function parseExcludedWeek(value) {
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) && value >= 1 ? value : NaN;
  }
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const week = Number(value);
    return Number.isSafeInteger(week) && week >= 1 ? week : NaN;
  }
  return NaN;
}

/**
 * Weeks withheld from every public surface by the supplements file.
 * Accepts the documented object-keyed-by-week shape (or an array of weeks) and
 * throws on anything else, so a typo or wrong shape can never fail open.
 */
export function excludedWeeksFromSupplement(supplement) {
  const raw = supplement?.excludedWeeks;
  if (raw === undefined || raw === null) return new Set();
  if (!Array.isArray(raw) && typeof raw !== 'object') {
    throw new Error(
      `excludedWeeks must be an object keyed by week number or an array of week numbers; got ${inspect(raw)}`
    );
  }
  const labelled = Array.isArray(raw)
    ? raw.map((week, index) => [`excludedWeeks[${index}]`, week])
    : Object.keys(raw).map((key) => [`excludedWeeks key ${inspect(key)}`, key]);
  return new Set(
    labelled.map(([label, value]) => {
      const week = parseExcludedWeek(value);
      if (Number.isNaN(week)) {
        throw new Error(`${label} must be a positive integer week number; got ${inspect(value)}`);
      }
      return week;
    })
  );
}

/** Weeks withheld from every public surface, read from `rootDir/data/public-episode-supplements.json`. */
export function readExcludedWeeks(rootDir) {
  const supplementPath = join(rootDir, SUPPLEMENT_RELATIVE_PATH);
  if (!existsSync(supplementPath)) return new Set();
  return excludedWeeksFromSupplement(JSON.parse(readFileSync(supplementPath, 'utf8')));
}
