import { loadFile } from "../helpers/inputLoader.ts";

export const loadInput = (filePath: string) => {
  const rawData = loadFile(filePath);
  return rawData?.split("\n").map((item) => Number(item));
};
