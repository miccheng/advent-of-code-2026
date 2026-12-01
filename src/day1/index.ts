export const findThreeMostCommonItems = (input: number[]) => {
  if (input.length < 4) return input;

  const itemCounter = new Map<number, number>();

  for (let i = 0; i < input.length; i++) {
    const item = input[i];

    let newCount;

    if (itemCounter.get(item)) {
      newCount = itemCounter.get(item)! + 1;
      itemCounter.set(item, newCount);
    } else {
      newCount = 1;
      itemCounter.set(item, newCount);
    }
  }

  return [...itemCounter]
    .sort((a, b) => b[1] - a[1])
    .map((item) => item[0])
    .slice(0, 3);
};

export const findThreeLeastCommonItems = (input: number[]) => {
  if (input.length < 4) return input;

  const itemCounter = new Map<number, number>();

  for (let i = 0; i < input.length; i++) {
    const item = input[i];

    let newCount;

    if (itemCounter.get(item)) {
      newCount = itemCounter.get(item)! + 1;
      itemCounter.set(item, newCount);
    } else {
      newCount = 1;
      itemCounter.set(item, newCount);
    }
  }

  return [...itemCounter]
    .sort((a, b) => a[1] - b[1])
    .map((item) => item[0])
    .slice(0, 3);
};
