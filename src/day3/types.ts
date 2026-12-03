export enum Landscape {
  Tree = "#",
  Ground = ".",
}

export type Coord = {
  row: number;
  col: number;
};

export type SquareGroup = {
  key: string;
  topLeft: Coord;
  bottomRight: Coord;
};
