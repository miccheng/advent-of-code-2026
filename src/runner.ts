import { loadInput as day1Loader } from "./day1/loader.ts";
import { findThreeMostCommonItems, findThreeLeastCommonItems } from "./day1/index.ts";

console.log("Day 1:");
const day1_Data = day1Loader("inputs/day1.txt");

const candidates1 = findThreeMostCommonItems(day1_Data!);
console.log("Answer 1A:", candidates1[0] * candidates1[1] * candidates1[2]);

const candidates2 = findThreeLeastCommonItems(day1_Data!);
console.log("Answer 1B:", candidates2[0] * candidates2[1] * candidates2[2]);

import { loadInput as day2Loader } from "./day2/loader.ts";
import { runRobot, maximiumDistanceProgramFor } from "./day2/index.ts";

console.log("Day 2:");
const program = day2Loader("inputs/day2.txt");
console.log("Answer 2A:", runRobot(program!));

const newProgram = maximiumDistanceProgramFor(program!);
console.log("Answer 2B:", runRobot(newProgram!));

import { loadInput as day3Loader } from "./day3/loader.ts";
import { findSquares as runDay3 } from "./day3/index.ts";

console.log("Day 3:");
const day3_Data = day3Loader("inputs/day3.txt");
console.log("Answer 3A:", runDay3(day3_Data!));

// console.log("Answer 3B:", runDay3(program!));
