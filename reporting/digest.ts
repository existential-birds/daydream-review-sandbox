import { normalizeRate } from '../metrics/normalize.ts';
import { computeAverage, firstSample } from '../metrics/stats.ts';

export interface MetricsDigest {
  readonly first: number;
  readonly average: number;
  readonly perWindow: number;
}

export function buildMetricsDigest(
  samples: readonly number[],
  windowCount: number,
): MetricsDigest {
  const first = firstSample(samples);
  const average = computeAverage(samples);
  const perWindow = normalizeRate(average, windowCount);
  return { first, average, perWindow };
}
