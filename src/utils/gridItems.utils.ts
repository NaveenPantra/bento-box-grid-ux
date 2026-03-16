import { GridItem } from "@bento-box/reducer/gridItems.reducer";
import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";

export const getDefaultGridItemState = (
  name: string,
  maxRow?: number,
  maxCol?: number,
): GridItem => {
  return {
    id: crypto.randomUUID(),
    name,
    row: 0,
    minRow: 0,
    maxRow: maxRow ?? Infinity,
    col: 0,
    minCol: 0,
    maxCol: maxCol ?? Infinity,
    rowSpan: 1,
    colSpan: 1,
    color: "#ffffffff",
  };
};

// Handle error? No, this will do for now.
export const getGridItemPositions = (
  gridItem: GridItem,
  gridConfig: GridConfig,
): { top: number; left: number; width: number; height: number } => {
  const row = Math.abs(Number(gridItem.row)) || 0;
  const rowSpan = Math.abs(Number(gridItem.rowSpan)) || 1;
  const rowGap = Math.abs(Number(gridConfig.rowGap)) || 0;
  const cellHeight = Math.abs(Number(gridConfig.cellHeight)) || 1;

  const gapsCoveredInHeight = rowSpan - 1;
  const height = rowSpan * cellHeight + gapsCoveredInHeight * rowGap;

  const gapsCoveredInTop = row;
  const top = row * cellHeight + gapsCoveredInTop * rowGap;

  const col = Math.abs(Number(gridItem.col)) || 0;
  const colSpan = Math.abs(Number(gridItem.colSpan)) || 1;
  const colGap = Math.abs(Number(gridConfig.colGap)) || 0;
  const cellWidth = Math.abs(Number(gridConfig.cellWidth)) || 1;

  const gapsCoveredInWidth = colSpan - 1;
  const width = colSpan * cellWidth + gapsCoveredInWidth * colGap;

  const gapsCoveredInLeft = col;
  const left = col * cellWidth + gapsCoveredInLeft * colGap;

  return {
    top,
    left,
    width,
    height,
  };
};

// export const getGridItemConfigForDimensions = () => {};

export const isGridItemOutOfBounds = (
  gridItem: GridItem,
  gridConfig: GridConfig,
): boolean => {
  return (
    gridItem.row < 0 ||
    gridItem.col < 0 ||
    gridItem.row + gridItem.rowSpan > gridConfig.rows ||
    gridItem.col + gridItem.colSpan > gridConfig.cols
  );
};
