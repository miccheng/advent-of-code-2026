import { Landscape, type Coord, type SquareGroup } from "./types.ts";

const findCandidatePlots = (r: number, c: number, modifier: number): Coord[] => {
  return [
    { row: r, col: c },
    { row: r, col: c + modifier },
    { row: r + modifier, col: c },
    { row: r + modifier, col: c + modifier },
  ];
};

const existInGrid = (candidates: Coord[], grid: Landscape[][]) => {
  if (candidates.length !== 4) return false;

  // console.log("candidates", candidates);

  if (grid[candidates[0].row] === undefined) return false;
  // console.log("checked first row:", grid[candidates[0].row]);

  if (grid[candidates[3].row] === undefined) return false;
  // console.log("checked last row:", grid[candidates[3].row]);

  if (grid[candidates[0].row][candidates[0].col] === undefined) return false;
  // console.log("Top Left:", grid[candidates[0].row][candidates[0].col]);

  if (grid[candidates[3].row][candidates[3].col] === undefined) return false;
  // console.log("Bottom Right:", grid[candidates[3].row][candidates[3].col]);

  return true;

  // return (
  //   grid[candidates[0].row] !== undefined && // First Row
  //   grid[candidates[3].row] !== undefined && // Last Row
  //   grid[candidates[0].row][candidates[0].col] &&
  //   grid[candidates[3].row][candidates[3].col]
  // );
};

const isSquareInGrid = (candidates: Coord[], grid: Landscape[][]) => {
  if (candidates.length !== 4) return false;

  // console.log("candidates", candidates);

  return (
    grid[candidates[0]?.row][candidates[0]?.col] === Landscape.Tree &&
    grid[candidates[1]?.row][candidates[1]?.col] === Landscape.Tree &&
    grid[candidates[2]?.row][candidates[2]?.col] === Landscape.Tree &&
    grid[candidates[3]?.row][candidates[3]?.col] === Landscape.Tree
  );
};

/* 
   r123
c  #..#
1  ....
2  ....
3  #..#
*/
const sweepGrid = (
  startingPoint: { row: number; col: number },
  grid: Landscape[][],
): SquareGroup[] => {
  const result: SquareGroup[] = [];
  let r = startingPoint.row;
  let c = startingPoint.col;

  let modifier = 1;
  let candidatePlots = findCandidatePlots(r, c, modifier);

  while (existInGrid(candidatePlots, grid)) {
    candidatePlots = findCandidatePlots(r, c, modifier);
    if (!existInGrid(candidatePlots, grid)) break;

    if (isSquareInGrid(candidatePlots, grid)) {
      // console.log("Found a Square plot");
      result.push({
        key: `${candidatePlots[0].col}_${candidatePlots[0].row}|${candidatePlots[3].col}_${candidatePlots[3].row}`,
        topLeft: candidatePlots[0],
        bottomRight: candidatePlots[3],
      });
    }
    modifier++;
  }

  return result;
};

export const findSquares = (grid: Landscape[][]): number => {
  if (grid.length < 1) return 0;

  const visited = new Map<string, SquareGroup>();

  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    for (let c = 0; c < row.length; c++) {
      if (grid[r][c] === Landscape.Tree) {
        // console.log("Found a tree:", "row:", r, "col:", c);
        const foundSquares = sweepGrid({ row: r, col: c }, grid);
        // console.log("Number of Square:", foundSquares.length);
        for (const sq of foundSquares) {
          visited.set(sq.key, sq);
        }
      }
    }
  }

  // console.log("Visited", visited);

  return visited.size;
};

export const findRotatedSquares = (grid: Landscape[][]): number => {
  return 0;
};
