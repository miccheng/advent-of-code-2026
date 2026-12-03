import { describe, it, expect } from "vite-plus/test";
import { parseInput } from "../../src/day3/loader.ts";
import { findSquares } from "../../src/day3/index.ts";

describe("Day 3", () => {
  it("Empty data", () => {
    const input1 = parseInput(``);
    expect(findSquares(input1)).toEqual(0);

    const input2 = parseInput(`..
..`);
    expect(findSquares(input2)).toEqual(0);
  });

  it.skip("Small square", () => {
    const input = parseInput(`##
##`);
    expect(findSquares(input)).toEqual(1);
  });
});
