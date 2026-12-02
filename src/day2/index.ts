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
