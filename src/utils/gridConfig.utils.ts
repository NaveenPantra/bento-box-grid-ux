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
