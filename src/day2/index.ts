import { WaypointColor } from "./types.ts";
import { WayPoint } from "./waypoint.ts";

const setupCircuit = (): WayPoint => {
  const red = new WayPoint(WaypointColor.Red);
  const orange = new WayPoint(WaypointColor.Orange);
  const yellow = new WayPoint(WaypointColor.Yellow);
  const green = new WayPoint(WaypointColor.Green);
  const blue = new WayPoint(WaypointColor.Blue);
  const violet = new WayPoint(WaypointColor.Violet);

  red.setNextWaypoint(orange);
  orange.setNextWaypoint(yellow);
  yellow.setNextWaypoint(green);
  green.setNextWaypoint(blue);
  blue.setNextWaypoint(violet);
  violet.setNextWaypoint(red);

  return red;
};

/* 
obbbvb

roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv

*/

export const runRobot = (program: WaypointColor[]): number => {
  let waypoint: WayPoint = setupCircuit();

  let distance = 0;
  for (const color of program) {
    do {
      waypoint = waypoint.next();
      distance++;
    } while (waypoint.color !== color);
  }

  return distance;
};

export const maximiumDistanceProgramFor = (originalProgram: WaypointColor[]): WaypointColor[] => {
  // Sequence: r-o-y-g-b-v
  // Distance based order: r-v-b-g-y-o

  const orderedColors: Record<WaypointColor, number> = {
    [WaypointColor.Red]: 0,
    [WaypointColor.Violet]: 0,
    [WaypointColor.Blue]: 0,
    [WaypointColor.Green]: 0,
    [WaypointColor.Yellow]: 0,
    [WaypointColor.Orange]: 0,
  };

  for (const color of originalProgram) {
    orderedColors[color] = orderedColors[color] + 1;
  }

  const newProgram: WaypointColor[] = [];
  for (const [color, count] of Object.entries(orderedColors)) {
    for (let i = 0; i < count; i++) {
      newProgram.push(color as WaypointColor);
    }
  }

  return newProgram;
};
