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
};

export enum GridConfigActionsEnum {
  Update = "UPDATE",
}

export type UpdateGridConfigAction = {
  type: GridConfigActionsEnum.Update;
  payload: Partial<GridConfig>;
};

export const initialGridConfigState: GridConfig = {
  rows: 20,
  cols: 20,
  rowGap: 10,
  colGap: 10,
  cellHeight: 35,
  cellWidth: 70,

  cellHeightAsReference: false,
  cellWidthAsReference: false,

  frameWidth: 400,
  frameHeight: 900,
  cellWidthPercentage: 30,
  cellHeightPercentage: 20,
};

export type GridConfigActions = UpdateGridConfigAction;

const gridConfigReducer = (state: GridConfig, action: GridConfigActions) => {
  switch (action.type) {
    case GridConfigActionsEnum.Update:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

export const useGridConfigReducer = () => {
  return React.useReducer(gridConfigReducer, initialGridConfigState);
};
