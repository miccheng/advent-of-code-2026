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

  it("Small square", () => {
    const input = parseInput(`##
##`);
    expect(findSquares(input)).toEqual(1);
  });

  it.each([
    [
      1,
      `#...#
.....
.....
.....
#...#`,
      1,
    ],
    [
      2,
      `.#..#
.....
.....
.#..#
.....`,
      1,
    ],
    [
      3,
      `.....
.....
.##..
.##..
.....`,
      1,
    ],
    [
      4,
      `#.###
.##.#
##.##
.#.#.
.##.#`,
      1,
    ],
    [
      5,
      `#..#
.##.
.##.
#..#`,
      2,
    ],
    [
      6,
      `#...#
.....
..#.#
.....
#.#.#`,
      2,
    ],
    [
      7,
      `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
      2,
    ],
    [
      8,
      `.##..
.##.#
.....
#.##.
..##.`,
      2,
    ],
    [
      9,
      `#.#.#
.....
#.#.#
.....
#.#.#`,
      5,
    ],
    [
      10,
      `#####
#####
#####
#####
#####`,
      30,
    ],
  ])("Examples $0 = $2 squares", (_, example, count) => {
    const input = parseInput(example);
    expect(findSquares(input)).toEqual(count);
  });
});
