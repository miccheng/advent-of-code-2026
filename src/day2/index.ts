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
 ^  ^     ^     ^^    ^

 1,3,6,6,1,5
 */

export const runRobot = (program: WaypointColor[]): number => {
  let waypoint: WayPoint = setupCircuit();

  let distance = 0;
  let currIndex = 0;
  let lastFoundIndex = -1;
  for (const color of program) {
    // console.log("Current Waypoint:", waypoint.color.valueOf(), "looking for", color.valueOf());

    // Last found and the current is the same
    if (waypoint.color === color && lastFoundIndex === currIndex) {
      // console.log("Current Waypoint is the same color, skipping.");
      waypoint = waypoint.next();
      distance++;
      currIndex++;
    }

    while (waypoint.color !== color) {
      // console.log(
      //   waypoint.color.valueOf(),
      //   "!==",
      //   color.valueOf(),
      //   "moving to the next waypoint...",
      // );
      waypoint = waypoint.next();
      distance++;
      currIndex++;
    }

    // console.log("Found", color.valueOf());
    lastFoundIndex = currIndex;
  }

  return distance;
};
