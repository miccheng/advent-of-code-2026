export const findThreeMostCommonItems = (input: number[]) => {
  if (input.length < 4) return input;

  const itemCounter = new Map<number, number>();

  for (const num of input) {
    itemCounter.set(num, (itemCounter.get(num) ?? 0) + 1);
  }

  const buckets: number[][] = Array.from({ length: input.length + 1 }, () => []);
  for (const [num, freq] of itemCounter.entries()) {
    buckets[freq].push(num);
  }

  const result: number[] = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < 3; i--) {
    for (const num of buckets[i]) {
      result.push(num);
      if (result.length === 3) break;
    }
  }

  return result;
};

export const findThreeLeastCommonItems = (input: number[]) => {
  if (input.length < 4) return input;

  const itemCounter = new Map<number, number>();

  for (const num of input) {
    itemCounter.set(num, (itemCounter.get(num) ?? 0) + 1);
  }

  const buckets: number[][] = Array.from({ length: input.length + 1 }, () => []);
  for (const [num, freq] of itemCounter.entries()) {
    buckets[freq].push(num);
  }

  const result: number[] = [];
  for (let i = 1; i < buckets.length && result.length < 3; i++) {
    for (const num of buckets[i]) {
      result.push(num);
      if (result.length === 3) break;
    }
  }

  return result;
};
