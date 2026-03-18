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
  rows: 18,
  cols: 15,
  rowGap: 10,
  colGap: 10,
  cellHeight: 37,
  cellWidth: 72,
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
