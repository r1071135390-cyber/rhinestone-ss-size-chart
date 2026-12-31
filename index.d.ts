/** Real-world SS sizes (flatback / hotfix rhinestones) in millimetres. */
export declare const SS_SIZES: Readonly<
  Record<'SS6' | 'SS10' | 'SS16' | 'SS20' | 'SS30' | 'SS34', number>
>;

/** Default fraction of the grid assumed to be filled (0.75). */
export declare const DEFAULT_COVERAGE: number;

/**
 * Convert an SS size to its stone diameter in millimetres.
 * @param ss SS size, e.g. 16, "SS16" or "ss16".
 * @returns Diameter in mm, or null for unknown sizes.
 */
export declare function ssToMm(ss: number | string): number | null;

/**
 * Find the closest SS size for a diameter in millimetres.
 * @param mm Stone diameter in millimetres.
 * @returns SS size number (e.g. 16), or null for invalid input.
 */
export declare function mmToSs(mm: number): number | null;

export interface EstimateStoneCountOptions {
  /** Area width in millimetres. */
  widthMm: number;
  /** Area height in millimetres. */
  heightMm: number;
  /** SS stone size, e.g. 16 or "SS16". */
  ss: number | string;
  /** Fraction of the grid actually filled (0-1). Default 0.75. */
  coverage?: number;
}

/**
 * Estimate how many SS stones fit a rectangular area using a square grid
 * layout. Returns an integer (0 for invalid input).
 */
export declare function estimateStoneCount(options: EstimateStoneCountOptions): number;
