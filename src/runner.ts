import { loadFile } from "./helpers/inputLoader.ts";
import { findThreeMostCommonItems, findThreeLeastCommonItems } from "./day1/index.ts";

console.log("Day 1:");
const day1_a_Data = loadFile("inputs/day1a.txt");
const day1_a_Data_Nums = day1_a_Data?.map((item) => Number(item));

const candidates1 = findThreeMostCommonItems(day1_a_Data_Nums!);
console.log("Answer 1A:", candidates1[0] * candidates1[1] * candidates1[2]);

const candidates2 = findThreeLeastCommonItems(day1_a_Data_Nums!);
console.log("Answer 1B:", candidates2[0] * candidates2[1] * candidates2[2]);
