import React from "react";
import { GridPreviewFormState } from "@bento-box/types/gridPreviewForm.types";
import { INITIAL_GRID_PREVIEW_FORM_STATE } from "@bento-box/constants/gridPreviewForm.constants";
import { validateGridPreviewForm } from "@bento-box/utils/gridPreviewForm.utils";

export enum GridPreviewFormActionTypesEnum {
  UpdateField = "UPDATE_FIELD",
  ValidateForm = "VALIDATE_FORM",
  SetState = "SET_STATE",
  Reset = "RESET",
}

export type UpdateFieldAction = {
  type: GridPreviewFormActionTypesEnum.UpdateField;
  payload: {
    field: keyof Omit<GridPreviewFormState, "error">;
    value: unknown;
  };
};

export type ValidateFormAction = {
  type: GridPreviewFormActionTypesEnum.ValidateForm;
};

export type SetStateAction = {
  type: GridPreviewFormActionTypesEnum.SetState;
  payload: Partial<GridPreviewFormState>;
};

export type ResetAction = {
  type: GridPreviewFormActionTypesEnum.Reset;
};

export type GridPreviewFormActions =
  | UpdateFieldAction
  | ValidateFormAction
  | SetStateAction
  | ResetAction;

const gridPreviewFormReducer = (
  state: GridPreviewFormState = INITIAL_GRID_PREVIEW_FORM_STATE,
  action: GridPreviewFormActions,
): GridPreviewFormState => {
  switch (action.type) {
    case GridPreviewFormActionTypesEnum.UpdateField: {
      const { field, value } = action.payload;
      return {
        ...state,
        [field]: value,
        error: null,
      };
    }
    case GridPreviewFormActionTypesEnum.ValidateForm: {
      const error = validateGridPreviewForm(
        state.frameWidth,
        state.frameHeight,
        state.gridConfigText,
      );
      return {
        ...state,
        error,
      };
    }
    case GridPreviewFormActionTypesEnum.SetState: {
      return {
        ...state,
        ...action.payload,
      };
    }
    case GridPreviewFormActionTypesEnum.Reset: {
      return structuredClone(INITIAL_GRID_PREVIEW_FORM_STATE);
    }
    default:
      return state;
  }
};

export const useGridPreviewFormReducer = (
  initialState: GridPreviewFormState = INITIAL_GRID_PREVIEW_FORM_STATE,
) => {
  return React.useReducer(gridPreviewFormReducer, initialState);
};
