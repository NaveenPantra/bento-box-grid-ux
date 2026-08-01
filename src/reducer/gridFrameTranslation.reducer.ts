import React from "react";

export type GridFrameTranslation = {
  left: number;
  top: number;
  height: string | number;
  width: string | number;
};

export const initialGridTranslation: GridFrameTranslation = {
  left: 0,
  top: 0,
  height: "100%",
  width: "100%",
};

export enum GridFrameTranslationActionsEnum {
  Set = "SET",
}

export type GridFrameTranslationSetAction = {
  type: GridFrameTranslationActionsEnum.Set;
  payload: Partial<GridFrameTranslation>;
};

export type GridFrameTranslationActions = GridFrameTranslationSetAction;

const gridTranslationReducer = (
  state: GridFrameTranslation = initialGridTranslation,
  action: GridFrameTranslationActions,
) => {
  switch (action.type) {
    case GridFrameTranslationActionsEnum.Set:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

export const useGridTranslationReducer = (
  initialTranslationState: GridFrameTranslation = initialGridTranslation,
) => {
  return React.useReducer(gridTranslationReducer, initialTranslationState);
};
