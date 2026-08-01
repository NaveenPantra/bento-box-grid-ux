import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";

export const updateGridConfigPayloadForCellDimensionsByReference = (
  gridConfig: GridConfig,
): GridConfig => {
  const updatedGridConfig = { ...gridConfig };

  if (gridConfig.cellWidthAsReference) {
    updatedGridConfig.cellWidth = Math.round(
      (updatedGridConfig.frameWidth * updatedGridConfig.cellWidthPercentage) /
        100,
    );
  }

  if (gridConfig.cellHeightAsReference) {
    updatedGridConfig.cellHeight = Math.round(
      (updatedGridConfig.frameHeight * updatedGridConfig.cellHeightPercentage) /
        100,
    );
  }

  return updatedGridConfig;
};

export const updateGridConfigPayloadForCellDimensionsByFrameAndColsAndRows = (
  gridConfig: GridConfig,
) => {
  const updatedGridConfig = { ...gridConfig };

  if (updatedGridConfig.cellWidthAsReference) {
    updatedGridConfig.cellWidth = Math.round(
      (updatedGridConfig.frameWidth * updatedGridConfig.cellWidthPercentage) /
        100,
    );
  } else {
    updatedGridConfig.cellWidthPercentageWithFrameAndCols = false;
  }

  if (updatedGridConfig.cellHeightAsReference) {
    updatedGridConfig.cellHeight = Math.round(
      (updatedGridConfig.frameHeight * updatedGridConfig.cellHeightPercentage) /
        100,
    );
  } else {
    updatedGridConfig.cellHeightPercentageWithFrameAndRows = false;
  }

  if (updatedGridConfig.cellWidthPercentageWithFrameAndCols) {
    updatedGridConfig.cellWidth = Math.round(
      (updatedGridConfig.frameWidth -
        updatedGridConfig.colGap * (updatedGridConfig.cols - 1)) /
        updatedGridConfig.cols,
    );

    updatedGridConfig.cellWidthPercentage = Number(
      (
        (updatedGridConfig.cellWidth / updatedGridConfig.frameWidth) *
        100
      ).toFixed(2),
    );
  }

  if (gridConfig.cellHeightPercentageWithFrameAndRows) {
    updatedGridConfig.cellHeight = Math.round(
      (updatedGridConfig.frameHeight -
        updatedGridConfig.rowGap * (updatedGridConfig.rows - 1)) /
        updatedGridConfig.rows,
    );
    updatedGridConfig.cellHeightPercentage = Number(
      (
        (updatedGridConfig.cellHeight / updatedGridConfig.frameHeight) *
        100
      ).toFixed(2),
    );
  }

  return updatedGridConfig;
};

export type CellDimensions = {
  colWidth: number;
  rowHeight: number;
};

export const calculateCellDimensions = (
  gridConfig: GridConfig | null | undefined,
  frameWidth: number,
  frameHeight: number,
): CellDimensions => {
  if (!gridConfig) {
    return { colWidth: 0, rowHeight: 0 };
  }

  const effectiveFrameWidth = frameWidth || gridConfig.frameWidth || 0;
  const effectiveFrameHeight = frameHeight || gridConfig.frameHeight || 0;

  let colWidth = gridConfig.cellWidth || 0;
  let rowHeight = gridConfig.cellHeight || 0;

  if (
    gridConfig.cellWidthAsReference &&
    gridConfig.cellWidthPercentageWithFrameAndCols
  ) {
    colWidth = (
      (effectiveFrameWidth -
        (gridConfig.colGap || 0) * ((gridConfig.cols || 1) - 1)) /
        (gridConfig.cols || 1)
    );
  } else if (gridConfig.cellWidthAsReference) {
    colWidth = (
      (effectiveFrameWidth * (gridConfig.cellWidthPercentage || 0)) / 100
    );
  } else {
    colWidth = gridConfig.cellWidth || 0;
  }

  if (
    gridConfig.cellHeightAsReference &&
    gridConfig.cellHeightPercentageWithFrameAndRows
  ) {
    rowHeight = (
      (effectiveFrameHeight -
        (gridConfig.rowGap || 0) * ((gridConfig.rows || 1) - 1)) /
        (gridConfig.rows || 1)
    );
  } else if (gridConfig.cellHeightAsReference) {
    rowHeight = (
      (effectiveFrameHeight * (gridConfig.cellHeightPercentage || 0)) / 100
    );
  } else {
    rowHeight = gridConfig.cellHeight || 0;
  }

  return { colWidth, rowHeight };
};
