import { loadFile } from "../helpers/inputLoader.ts";
import { Landscape } from "./types.ts";

export const loadInput = (filePath: string) => {
  const rawData = loadFile(filePath);
  return parseInput(rawData!);
};

/*
Example:
#...#
.....
.....
.....
#...#
*/
export const parseInput = (data: string): Landscape[][] => {
  return data.split("\n").map((rowLine) => rowLine.split("")) as Landscape[][];
};
