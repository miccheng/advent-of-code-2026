import { describe, it, expect } from "vite-plus/test";
import { findThreeMostCommonItems, findThreeLeastCommonItems } from "../../src/day1/index.ts";

describe("Day 1", () => {
  it("Empty array", () => {
    const input: number[] = [];
    expect(findThreeMostCommonItems(input)).toEqual([]);
  });

  it("Single Item", () => {
    const input: number[] = [1, 2, 3];
    expect(findThreeMostCommonItems(input)).toEqual([1, 2, 3]);
  });

  it("Sample Input", () => {
    const input: number[] = [
      57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76,
    ];
    expect(findThreeMostCommonItems(input)).toEqual([57, 43, 76]);
    expect(findThreeLeastCommonItems(input)).toEqual([55, 45, 78]);
  });
});
