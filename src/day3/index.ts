import { Landscape } from "./types.ts";

type SquareGroup = {
  key: string;
  topLeft: [number, number];
  bottomRight: [number, number];
};

const sweepGrid = (
  startingPoint: { row: number; col: number },
  grid: Landscape[][],
): SquareGroup[] => {
  for (let i = startingPoint.row; i < grid.length; i++) {
    for (let j = i + 1; j < grid.length; j++) {
      // let m = startingPoint.col;
      // let n = startingPoint.col + 1;
      // if (
      //   grid[i][m], grid[i][n],
      //   grid[j][m], grid[j][n],
      // )
    }
  }

  return [];
};

export const findSquares = (grid: Landscape[][]): number => {
  if (grid.length < 1) return 0;

  const visited = new Map<string, SquareGroup>();

  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    for (let c = 0; c < row.length; c++) {
      if (grid[r][c] === Landscape.Tree) {
        const foundSquares = sweepGrid({ row: r, col: c }, grid);
        foundSquares.map((sq) => visited.set(sq.key, sq));
      }
    }
  }

  return visited.keys.length;
};
