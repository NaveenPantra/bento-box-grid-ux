import React from "react";

export type GridConfig = {
  rows: number;
  cols: number;
  rowGap: number;
  colGap: number;
  cellHeight: number;
  cellWidth: number;
};

export enum GridConfigActionsEnum {
  Set = "SET",
}

export type SetGridConfigAction = {
  type: GridConfigActionsEnum.Set;
  payload: {
    fieldName: keyof GridConfig;
    value: number;
  };
};

export const initialGridConfigState: GridConfig = {
  rows: 20,
  cols: 20,
  rowGap: 10,
  colGap: 10,
  cellHeight: 35,
  cellWidth: 70,
};

const gridConfigReducer = (state: GridConfig, action: SetGridConfigAction) => {
  switch (action.type) {
    case GridConfigActionsEnum.Set:
      return {
        ...state,
        [action.payload.fieldName]: action.payload.value,
      };
    default:
      return state;
  }
};

export const useGridConfigReducer = () => {
  return React.useReducer(gridConfigReducer, initialGridConfigState);
};
