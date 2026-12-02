import { loadFile } from "../helpers/inputLoader.ts";
import { WaypointColor } from "./types.ts";

export const loadInput = (filePath: string): WaypointColor[] | undefined => {
  const rawData = loadFile(filePath);

  return rawData?.split("") as WaypointColor[];
};
