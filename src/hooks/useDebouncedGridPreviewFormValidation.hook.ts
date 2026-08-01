import React from "react";
import { useGridPreviewFormContext } from "@bento-box/contexts/gridPreviewForm.context";
import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue.hook";
import { validateGridPreviewForm } from "@bento-box/utils/gridPreviewForm.utils";
import { GridPreviewFormActionTypesEnum } from "@bento-box/reducer/gridPreviewForm.reducer";

export const useDebouncedGridPreviewFormValidation = (delay = 300) => {
  const { gridPreviewFormState, gridPreviewFormActionDispatcher } =
    useGridPreviewFormContext();

  const debouncedState = useDebouncedValue(gridPreviewFormState, delay);

  React.useEffect(() => {
    const error = validateGridPreviewForm(
      debouncedState.frameWidth,
      debouncedState.frameHeight,
      debouncedState.gridConfigText,
    );

    gridPreviewFormActionDispatcher({
      type: GridPreviewFormActionTypesEnum.SetState,
      payload: { error },
    });
  }, [
    debouncedState.frameWidth,
    debouncedState.frameHeight,
    debouncedState.gridConfigText,
    gridPreviewFormActionDispatcher,
  ]);
};
