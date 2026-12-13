import { normalizeRate } from '../metrics/normalize';
import { computeAverage, firstSample, type Sample } from '../metrics/stats';

export interface MetricsDigest {
  readonly first: number;
  readonly average: number;
  readonly perWindow: number;
}

export function buildMetricsDigest(
  samples: readonly Sample[],
  windowCount: number,
): MetricsDigest {
  const first = firstSample(samples);
  const average = computeAverage(samples);
  const perWindow = normalizeRate(average, windowCount);
  return { first, average, perWindow };
}

export function renderDigestReport(samples: readonly Sample[], windowCount: number): string {
  const digest = buildMetricsDigest(samples, windowCount);
  return `first=${digest.first} avg=${digest.average.toFixed(2)} perWindow=${digest.perWindow.toFixed(2)}`;
}
