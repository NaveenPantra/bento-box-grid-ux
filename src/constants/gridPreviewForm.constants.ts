import { initialGridConfigState } from "@bento-box/reducer/gridConfig.reducer";
import { initialGridItemsReducerState } from "@bento-box/reducer/gridItems.reducer";
import { GridPreviewFormState } from "@bento-box/types/gridPreviewForm.types";

export const GRID_PREVIEW_FORM_FIELD_NAMES = {
  FRAME_WIDTH: "frameWidth",
  FRAME_HEIGHT: "frameHeight",
  GRID_CONFIG_TEXT: "gridConfigText",
} as const;

export const MIN_FRAME_WIDTH = 100;
export const MIN_FRAME_HEIGHT = 0;

export const INITIAL_GRID_CONFIG_STATE = JSON.stringify(
  {
    grid: {
      gridConfig: initialGridConfigState,
      gridItems: initialGridItemsReducerState.gridItems,
    },
  },
  null,
  2,
);

export const INITIAL_GRID_PREVIEW_FORM_STATE: GridPreviewFormState = {
  frameWidth: 0,
  frameHeight: 0,
  gridConfigText: INITIAL_GRID_CONFIG_STATE,
  error: null,
};

export const GRID_PREVIEW_FORM_LOCAL_STORAGE_KEY =
  "bento_box_grid_preview_form_state";
