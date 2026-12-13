export function computeAverage(values: readonly number[]): number {
  let sum = 0;
  for (const value of values) {
    sum += value;
  }
  return sum / values.length;
}

export function firstSample(values: readonly number[]): number {
  return values[0]!;
}
