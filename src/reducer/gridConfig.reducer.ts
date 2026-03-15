import React from "react";

export type GridConfigState = {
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
    fieldName: keyof GridConfigState;
    value: number;
  };
};

export const initialGridConfigState: GridConfigState = {
  rows: 15,
  cols: 15,
  rowGap: 10,
  colGap: 10,
  cellHeight: 37,
  cellWidth: 72,
};

const gridConfigReducer = (
  state: GridConfigState,
  action: SetGridConfigAction,
) => {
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
