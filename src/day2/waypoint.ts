import { WaypointColor } from "./types.ts";

export class WayPoint {
  public color: WaypointColor;
  private nextWaypoint: WayPoint | undefined;

  constructor(color: WaypointColor) {
    this.color = color;
  }

  setNextWaypoint(p: WayPoint) {
    this.nextWaypoint = p;
  }

  next(): WayPoint {
    return this.nextWaypoint!;
  }
}
