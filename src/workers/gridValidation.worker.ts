import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { GridItem } from "@bento-box/reducer/gridItems.reducer";
import {
  GridValidationWorkerAction,
  GridValidationWorkerResultAction,
  GridValidationWorkerValidateAction,
  GridValidationWorkerActionTypesEnum,
  GridValidationWorkerResult,
  GridValidationAdjMatrix,
} from "@bento-box/types/gridValidationWorker.types";

const dirs = [
  [-1, 0],
  [-1, +1],
  [0, +1],
  [+1, +1],
  [+1, 0],
  [+1, -1],
  [0, -1],
  [-1, -1],
];

// const crypto = {
//   randomUUID: () => Math.random().toString(),
// };

self.onmessage = (event: MessageEvent<GridValidationWorkerAction>) => {
  switch (event.data.type) {
    case GridValidationWorkerActionTypesEnum.Validate:
      const {
        payload: { gridItems, gridConfig },
      } = event.data as GridValidationWorkerValidateAction;
      validateGrid(gridConfig, gridItems);
      break;
  }
};

function validateGrid(gridConfig: GridConfig, gridItems: GridItem[]) {
  const adjMatrix: GridValidationAdjMatrix = buildAdjMatrix(
    gridConfig,
    gridItems,
  );

  const {
    conflictingCells,
    conflictingCellIds,
    conflictingRegionsStartingCell,
  } = getConflictingRegions(adjMatrix);

  self.postMessage({
    type: GridValidationWorkerActionTypesEnum.ValidationResult,
    payload: {
      adjMatrix,
      conflictingCells,
      conflictingCellIds,
      conflictingRegionsStartingCell,
    },
  } as GridValidationWorkerResultAction);
}

function buildAdjMatrix(
  gridConfig: GridConfig,
  gridItems: GridItem[],
): GridValidationAdjMatrix {
  const { rows, cols } = gridConfig;
  const adjMatrix: GridValidationAdjMatrix = new Array(rows)
    .fill(null)
    .map(() => {
      return new Array(cols)
        .fill(null)
        .map(() => ({ id: crypto.randomUUID(), items: new Array(0) }));
    });

  for (const gridItem of gridItems) {
    const { row, col, rowSpan, colSpan } = gridItem;
    for (let i = row; i < row + rowSpan; i++) {
      for (let j = col; j < col + colSpan; j++) {
        try {
          adjMatrix[i][j].items.push(gridItem.id);
        } catch (err) {
          console.error(err, { i, j, id: gridItem.id });
        }
      }
    }
  }

  return adjMatrix;
}

function getConflictingRegions(
  adjMatrix: GridValidationAdjMatrix,
): Omit<GridValidationWorkerResult, "adjMatrix"> {
  const visited: boolean[][] = new Array(adjMatrix.length)
    .fill(null)
    .map(() => {
      return new Array(adjMatrix[0].length).fill(false);
    });

  const conflictingCellIds = new Set<string>();
  const conflictingCells: [number, number][] = [];
  const conflictingRegionsStartingCell: [number, number][] = [];

  for (let i = 0; i < adjMatrix.length; i++) {
    for (let j = 0; j < adjMatrix[i].length; j++) {
      if (visited[i][j]) continue;
      const allClaims = adjMatrix[i][j].items;
      if (allClaims.length <= 1) continue;
      conflictingRegionsStartingCell.push([i, j]);

      let queue = [[i, j]];
      while (queue.length) {
        const nextQueue = [];
        for (let k = 0; k < queue.length; k++) {
          const [row, col] = queue[k];
          conflictingCells.push([row, col]);
          for (let l = 0; l < adjMatrix[row][col].items.length; l++) {
            conflictingCellIds.add(adjMatrix[row][col].items[l]);
          }
          for (let l = 0; l < dirs.length; l++) {
            const [rowAdd, colAdd] = dirs[l];
            const nextRow = row + rowAdd;
            const nextCol = col + colAdd;
            if (!isValidToVisit(adjMatrix, nextRow, nextCol, visited)) continue;
            visited[nextRow][nextCol] = true;
            nextQueue.push([nextRow, nextCol]);
          }
        }
        queue = nextQueue;
      }
    }
  }

  return {
    conflictingCells,
    conflictingCellIds,
    conflictingRegionsStartingCell,
  };
}

function isValidToVisit(
  adjMatrix: GridValidationAdjMatrix,
  row: number,
  col: number,
  visited: boolean[][],
): boolean {
  if (row < 0 || row >= adjMatrix.length) return false;
  if (col < 0 || col >= adjMatrix[0].length) return false;
  if (adjMatrix[row][col].items.length <= 1) return false;
  if (visited[row][col]) return false;
  return true;
}
