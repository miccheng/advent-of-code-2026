import { describe, it, expect } from "vite-plus/test";
import { runRobot, maximiumDistanceProgramFor } from "../../src/day2/index.ts";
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

  it("Maximize Distance", () => {
    // rybryb
    const input: WaypointColor[] = [
      WaypointColor.Red,
      WaypointColor.Yellow,
      WaypointColor.Blue,
      WaypointColor.Red,
      WaypointColor.Yellow,
      WaypointColor.Blue,
    ];
    const expected: WaypointColor[] = [
      WaypointColor.Red,
      WaypointColor.Red,
      WaypointColor.Blue,
      WaypointColor.Blue,
      WaypointColor.Yellow,
      WaypointColor.Yellow,
    ];

    const newProgram = maximiumDistanceProgramFor(input);
    expect(newProgram).toEqual(expected);

    const newDistance = runRobot(newProgram);
    expect(newDistance).toEqual(32);
  });

  it("Maximize Distance example 2", () => {
    // vrvbvg
    const input: WaypointColor[] = [
      WaypointColor.Violet,
      WaypointColor.Red,
      WaypointColor.Violet,
      WaypointColor.Blue,
      WaypointColor.Violet,
      WaypointColor.Green,
    ];
    const expected: WaypointColor[] = [
      WaypointColor.Red,
      WaypointColor.Violet,
      WaypointColor.Violet,
      WaypointColor.Violet,
      WaypointColor.Blue,
      WaypointColor.Green,
    ];

    const newProgram = maximiumDistanceProgramFor(input);
    expect(newProgram).toEqual(expected);

    const newDistance = runRobot(newProgram);
    expect(newDistance).toEqual(33);
  });

  it("Maximize Distance example 3", () => {
    // groovyyoyo
    const input: WaypointColor[] = [
      WaypointColor.Green,
      WaypointColor.Red,
      WaypointColor.Orange,
      WaypointColor.Orange,
      WaypointColor.Violet,
      WaypointColor.Yellow,
      WaypointColor.Yellow,
      WaypointColor.Orange,
      WaypointColor.Yellow,
      WaypointColor.Orange,
    ];

    const newProgram = maximiumDistanceProgramFor(input);

    const newDistance = runRobot(newProgram);
    expect(newDistance).toEqual(55);
  });

  it("Maximize Distance example 4", () => {
    // roygbvroygbvroygbv
    const input: WaypointColor[] = [
      WaypointColor.Red,
      WaypointColor.Orange,
      WaypointColor.Yellow,
      WaypointColor.Green,
      WaypointColor.Blue,
      WaypointColor.Violet,
      WaypointColor.Red,
      WaypointColor.Orange,
      WaypointColor.Yellow,
      WaypointColor.Green,
      WaypointColor.Blue,
      WaypointColor.Violet,
      WaypointColor.Red,
      WaypointColor.Orange,
      WaypointColor.Yellow,
      WaypointColor.Green,
      WaypointColor.Blue,
      WaypointColor.Violet,
    ];

    const newProgram = maximiumDistanceProgramFor(input);

    const newDistance = runRobot(newProgram);
    expect(newDistance).toEqual(103);
  });
});
