import { updateGridConfigPayloadForCellDimensionsByFrameAndColsAndRows } from "@bento-box/utils/gridConfig.utils";
import React from "react";

export type GridConfig = {
  rows: number;
  cols: number;
  rowGap: number;
  colGap: number;
  cellHeight: number;
  cellWidth: number;

  cellHeightAsReference: boolean;
  cellWidthAsReference: boolean;

  frameWidth: number;
  frameHeight: number;
  cellWidthPercentage: number;
  cellHeightPercentage: number;

  cellWidthPercentageWithFrameAndCols: boolean;
  cellHeightPercentageWithFrameAndRows: boolean;
};

export enum GridConfigActionsEnum {
  Update = "UPDATE",
}

export type UpdateGridConfigAction = {
  type: GridConfigActionsEnum.Update;
  payload: Partial<GridConfig>;
};

export const initialGridConfigState: GridConfig = {
  rows: 25,
  cols: 23,
  rowGap: 10,
  colGap: 10,
  cellHeight: 35,
  cellWidth: 64,

  cellHeightAsReference: false,
  cellWidthAsReference: true,

  frameWidth: 400,
  frameHeight: 900,
  cellWidthPercentage: 16,
  cellHeightPercentage: 20,

  cellWidthPercentageWithFrameAndCols: false,
  cellHeightPercentageWithFrameAndRows: false,
};

export type GridConfigActions = UpdateGridConfigAction;

const gridConfigReducer = (state: GridConfig, action: GridConfigActions) => {
  switch (action.type) {
    case GridConfigActionsEnum.Update:
      const updatedGridConfig =
        updateGridConfigPayloadForCellDimensionsByFrameAndColsAndRows({
          ...state,
          ...action.payload,
        });
      return {
        ...state,
        ...updatedGridConfig,
      };
    default:
      return state;
  }
};

export const useGridConfigReducer = () => {
  return React.useReducer(gridConfigReducer, initialGridConfigState);
};
