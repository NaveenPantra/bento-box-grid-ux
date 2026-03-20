import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";

export const GRID_CONFIG_FORM_FIELDS_NAMES: {
  [key: string]: keyof GridConfig;
} = {
  ROWS: "rows",
  COLS: "cols",
  ROW_GAP: "rowGap",
  COL_GAP: "colGap",
  CELL_HEIGHT: "cellHeight",
  CELL_WIDTH: "cellWidth",

  CELL_HEIGHT_AS_REFERENCE: "cellHeightAsReference",
  CELL_WIDTH_AS_REFERENCE: "cellWidthAsReference",

  FRAME_WIDTH: "frameWidth",
  FRAME_HEIGHT: "frameHeight",
  CELL_WIDTH_PERCENTAGE: "cellWidthPercentage",
  CELL_HEIGHT_PERCENTAGE: "cellHeightPercentage",
};
