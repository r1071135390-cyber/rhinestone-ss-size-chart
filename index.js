'use strict';

/**
 * rhinestone-ss-size-chart
 * Zero-dependency SS rhinestone size chart and stone count estimator.
 */

/**
 * Real-world SS sizes (flatback / hotfix rhinestones) in millimetres.
 * @type {Readonly<Record<string, number>>}
 */
const SS_SIZES = Object.freeze({
  SS6: 2.0,
  SS10: 2.7,
  SS16: 3.8,
  SS20: 4.6,
  SS30: 6.3,
  SS34: 7.0,
});

/** Default fraction of the grid assumed to be filled. */
const DEFAULT_COVERAGE = 0.75;

/**
 * Parse an SS size given as a number (16) or string ("SS16", "ss16")
 * into the numeric SS size, or null when it cannot be parsed.
 * @param {number|string} ss
 * @returns {number|null}
 */
function parseSsNumber(ss) {
  if (typeof ss === 'number' && Number.isFinite(ss)) {
    return Math.round(ss);
  }
  if (typeof ss === 'string') {
    const match = ss.trim().match(/^ss\s*(\d+)$/i);
    if (match) {
      return parseInt(match[1], 10);
    }
  }
  return null;
}

/**
 * Convert an SS size to its stone diameter in millimetres.
 * @param {number|string} ss SS size, e.g. 16, "SS16" or "ss16".
 * @returns {number|null} Diameter in mm, or null for unknown sizes.
 */
function ssToMm(ss) {
  const num = parseSsNumber(ss);
  if (num === null) {
    return null;
  }
  const value = SS_SIZES['SS' + num];
  return value === undefined ? null : value;
}

/**
 * Find the closest SS size for a diameter in millimetres.
 * @param {number} mm Stone diameter in millimetres.
 * @returns {number|null} SS size number (e.g. 16), or null for invalid input.
 */
function mmToSs(mm) {
  if (typeof mm !== 'number' || !Number.isFinite(mm) || mm <= 0) {
    return null;
  }
  let best = null;
  let bestDiff = Infinity;
  for (const key of Object.keys(SS_SIZES)) {
    const diff = Math.abs(SS_SIZES[key] - mm);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = parseInt(key.slice(2), 10);
    }
  }
  return best;
}

/**
 * Estimate how many SS stones fit a rectangular area using a square grid
 * layout (stones placed edge to edge, no overlap).
 * @param {object} options
 * @param {number} options.widthMm Area width in millimetres.
 * @param {number} options.heightMm Area height in millimetres.
 * @param {number|string} options.ss SS stone size, e.g. 16 or "SS16".
 * @param {number} [options.coverage=0.75] Fraction of the grid actually filled (0-1).
 * @returns {number} Estimated stone count as an integer (0 for invalid input).
 */
function estimateStoneCount({ widthMm, heightMm, ss, coverage = DEFAULT_COVERAGE } = {}) {
  const diameter = ssToMm(ss);
  if (
    diameter === null ||
    typeof widthMm !== 'number' || !Number.isFinite(widthMm) || widthMm <= 0 ||
    typeof heightMm !== 'number' || !Number.isFinite(heightMm) || heightMm <= 0
  ) {
    return 0;
  }

  const cols = Math.floor(widthMm / diameter);
  const rows = Math.floor(heightMm / diameter);
  const fullGrid = cols * rows;

  const cov =
    typeof coverage === 'number' && Number.isFinite(coverage) && coverage >= 0 && coverage <= 1
      ? coverage
      : DEFAULT_COVERAGE;

  return Math.round(fullGrid * cov);
}

module.exports = {
  SS_SIZES,
  DEFAULT_COVERAGE,
  ssToMm,
  mmToSs,
  estimateStoneCount,
};
