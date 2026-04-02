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

  if (gridConfig.cellWidthPercentageWithFrameAndCols) {
    updatedGridConfig.cellWidth = Math.round(
      (updatedGridConfig.frameWidth -
        updatedGridConfig.colGap * (updatedGridConfig.cols - 1)) /
        updatedGridConfig.cols,
    );

    updatedGridConfig.cellWidthPercentage = Math.round(
      (updatedGridConfig.cellWidth / updatedGridConfig.frameWidth) * 100,
    );
  }

  if (gridConfig.cellHeightPercentageWithFrameAndRows) {
    updatedGridConfig.cellHeight = Math.round(
      (updatedGridConfig.frameHeight -
        updatedGridConfig.rowGap * (updatedGridConfig.rows - 1)) /
        updatedGridConfig.rows,
    );
    updatedGridConfig.cellHeightPercentage = Math.round(
      (updatedGridConfig.cellHeight / updatedGridConfig.frameHeight) * 100,
    );
  }

  return updatedGridConfig;
};
