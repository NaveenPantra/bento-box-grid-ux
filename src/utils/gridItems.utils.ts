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

export type GridItemPositions = {
  top: number;
  left: number;
  width: number;
  height: number;
};

// Handle error? No, this will do for now.
export const getGridItemPositions = (
  gridItem: GridItem,
  gridConfig: GridConfig,
): GridItemPositions => {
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

export const getGridItemConfigForDimensions = () => {};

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

export type GridShadowPositionsAndDimensions = {
  left: number;
  top: number;
  width: number;
  height: number;
  row: number;
  col: number;
  rowSpan: number;
  colSpan: number;
};
export const getGridItemBoxGridPositionsWithDimensions = (
  gridContainerDomRect: DOMRect,
  gridContainerScrollLeft: number,
  gridContainerScrollTop: number,
  gridItemBoxDomRect: DOMRect,
  gridConfig: GridConfig,
) => {
  const gridItemBoxLeftPos =
    gridItemBoxDomRect.left +
    gridContainerScrollLeft -
    gridContainerDomRect.left;
  const col = Math.round(
    gridItemBoxLeftPos / (gridConfig.cellWidth + gridConfig.colGap),
  );
  const colSpan = Math.round(
    gridItemBoxDomRect.width / (gridConfig.cellWidth + gridConfig.colGap),
  );
  const left = col * (gridConfig.cellWidth + gridConfig.colGap);
  const width =
    colSpan * (gridConfig.cellWidth + gridConfig.colGap) - gridConfig.colGap;

  const gridItemBoxTopPos =
    gridItemBoxDomRect.top + gridContainerScrollTop - gridContainerDomRect.top;
  const row = Math.round(
    gridItemBoxTopPos / (gridConfig.cellHeight + gridConfig.rowGap),
  );
  const rowSpan = Math.round(
    gridItemBoxDomRect.height / (gridConfig.cellHeight + gridConfig.rowGap),
  );
  const top = row * (gridConfig.cellHeight + gridConfig.rowGap);
  const height =
    rowSpan * (gridConfig.cellHeight + gridConfig.rowGap) - gridConfig.rowGap;

  return {
    left,
    top,
    width: Math.max(width, gridConfig.cellWidth),
    height: Math.max(height, gridConfig.cellHeight),

    row,
    col,
    rowSpan,
    colSpan,
  };
};

export type MinMaxGridItemBoxDimensions = {
  maxHeight: number;
  maxWidth: number;
  minWidth: number;
  minHeight: number;
};
export const getMinMaxDimensionsForGridItemBox = (
  gridItem: GridItem,
  gridConfig: GridConfig,
) => {
  const colsOnRight = Math.abs(gridConfig.cols - gridItem.col);
  const maxWidth =
    colsOnRight * gridConfig.cellWidth + (colsOnRight - 1) * gridConfig.colGap;

  const rownOnBottom = Math.abs(gridConfig.rows - gridItem.row);
  const maxHeight =
    rownOnBottom * gridConfig.cellHeight +
    (rownOnBottom - 1) * gridConfig.rowGap;

  return {
    maxHeight,
    maxWidth,
    minWidth: gridConfig.cellWidth,
    minHeight: gridConfig.cellHeight,
  };
};
