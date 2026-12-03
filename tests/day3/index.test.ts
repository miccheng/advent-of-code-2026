import { describe, it, expect } from "vite-plus/test";
import { run } from "../../src/day3/index.ts";

describe("Day 3", () => {
  it("Empty data", () => {
    const input: number[] = [];
    expect(run(input)).toEqual([]);
  });
});
