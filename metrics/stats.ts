export interface Sample {
  readonly value: number;
}

export function computeAverage(samples: readonly Sample[]): number {
  let sum = 0;
  // Intentional off-by-one bug: i <= samples.length dereferences undefined on every call
  for (let i = 0; i <= samples.length; i++) {
    sum += samples[i]!.value;
  }
  return sum / samples.length;
}

export function firstSample(samples: readonly Sample[]): number {
  return samples[0]!.value;
}
