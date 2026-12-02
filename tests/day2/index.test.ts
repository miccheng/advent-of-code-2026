import { describe, it, expect } from "vite-plus/test";
import { runRobot } from "../../src/day2/index.ts";
import { WaypointColor } from "../../src/day2/types.ts";

describe("Day 2", () => {
  it("Empty program", () => {
    const input: WaypointColor[] = [];
    expect(runRobot(input)).toEqual(0);
  });

  it("Sample program", () => {
    const input: WaypointColor[] = [
      WaypointColor.Orange,
      WaypointColor.Blue,
      WaypointColor.Blue,
      WaypointColor.Violet,
      WaypointColor.Blue,
    ];
    expect(runRobot(input)).toEqual(16);
  });

  it("Sample program with repeated B", () => {
    const input: WaypointColor[] = [
      WaypointColor.Orange,
      WaypointColor.Blue,
      WaypointColor.Blue,
      WaypointColor.Blue,
      WaypointColor.Violet,
      WaypointColor.Blue,
    ];
    expect(runRobot(input)).toEqual(22);
  });
});
