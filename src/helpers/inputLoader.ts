import fs from "node:fs";
import path from "node:path";

export const loadFile = (filePath: string) => {
  try {
    const data = fs.readFileSync(path.resolve(filePath), "utf8");

    return data.split("\n");
  } catch (err) {
    console.error(err);
  }
};
