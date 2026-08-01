import React from "react";
import { GridPreviewFormState } from "@bento-box/types/gridPreviewForm.types";
import { GRID_PREVIEW_FORM_LOCAL_STORAGE_KEY } from "@bento-box/constants/gridPreviewForm.constants";
import {
  GridPreviewFormActions,
  GridPreviewFormActionTypesEnum,
} from "@bento-box/reducer/gridPreviewForm.reducer";

export const useGridPreviewFormLocalStorageSync = (
  gridPreviewFormState: GridPreviewFormState,
  gridPreviewFormActionDispatcher: React.ActionDispatch<
    [action: GridPreviewFormActions]
  >,
) => {
  const initialLoadDoneRef = React.useRef(false);

  React.useEffect(() => {
    if (!initialLoadDoneRef.current) {
      initialLoadDoneRef.current = true;
      try {
        const savedState = localStorage.getItem(
          GRID_PREVIEW_FORM_LOCAL_STORAGE_KEY,
        );
        if (savedState) {
          const parsedState = JSON.parse(savedState);
          gridPreviewFormActionDispatcher({
            type: GridPreviewFormActionTypesEnum.SetState,
            payload: parsedState,
          });
        }
      } catch (e) {
        console.error(
          "Failed to load grid preview form state from localStorage",
          e,
        );
      }
      return;
    }

    try {
      localStorage.setItem(
        GRID_PREVIEW_FORM_LOCAL_STORAGE_KEY,
        JSON.stringify(gridPreviewFormState),
      );
    } catch (e) {
      console.error(
        "Failed to sync grid preview form state to localStorage",
        e,
      );
    }
  }, [gridPreviewFormState, gridPreviewFormActionDispatcher]);
};
