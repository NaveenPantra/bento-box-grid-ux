"use client";

import React from "react";
import { useGridPreviewFormContext } from "@bento-box/contexts/gridPreviewForm.context";
import { GridPreviewFormActionTypesEnum } from "@bento-box/reducer/gridPreviewForm.reducer";
import {
  GRID_PREVIEW_FORM_FIELD_NAMES,
  MIN_FRAME_HEIGHT,
  MIN_FRAME_WIDTH,
} from "@bento-box/constants/gridPreviewForm.constants";
import { GridPreviewFormState } from "@bento-box/types/gridPreviewForm.types";
import { useDebouncedGridPreviewFormValidation } from "@bento-box/hooks/useDebouncedGridPreviewFormValidation.hook";

const GridPreviewForm: React.FC = () => {
  const { gridPreviewFormState, gridPreviewFormActionDispatcher } =
    useGridPreviewFormContext();

  useDebouncedGridPreviewFormValidation(300);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = event.target;
    const field = name as keyof Omit<GridPreviewFormState, "error">;

    gridPreviewFormActionDispatcher({
      type: GridPreviewFormActionTypesEnum.UpdateField,
      payload: {
        field,
        value: type === "number" ? Number(value) || 0 : value,
      },
    });
  };

  return (
    <form className="h-full min-h-0 overflow-hidden">
      <fieldset className="p-5 border border-gray-50 flex flex-col gap-3 h-full min-h-0 overflow-auto">
        <legend className="px-1 bg-white text-background font-semibold">
          Grid preview form
        </legend>
        <div className="flex flex-row gap-3">
          <fieldset className="p-1.5 border border-gray-400 flex-1">
            <legend className="px-1 text-xs">
              <label className="contents" htmlFor={"frame-width"}>
                Frame width
              </label>
            </legend>
            <input
              id={"frame-width"}
              type="number"
              name={GRID_PREVIEW_FORM_FIELD_NAMES.FRAME_WIDTH}
              value={gridPreviewFormState.frameWidth || ""}
              onChange={handleInputChange}
              className="outline-0 text-inherit w-full"
              min={MIN_FRAME_WIDTH}
            />
          </fieldset>
          <fieldset className="p-1.5 border border-gray-400 flex-1">
            <legend className="px-1 text-xs">
              <label className="contents" htmlFor={"frame-height"}>
                Frame height
              </label>
            </legend>
            <input
              id={"frame-height"}
              type="number"
              name={GRID_PREVIEW_FORM_FIELD_NAMES.FRAME_HEIGHT}
              value={gridPreviewFormState.frameHeight || ""}
              onChange={handleInputChange}
              className="outline-0 text-inherit w-full"
              min={MIN_FRAME_HEIGHT}
            />
          </fieldset>
        </div>
        <fieldset className="p-1.5 border border-gray-400 flex-1 min-h-0 flex flex-col">
          <legend className="px-1 text-xs">
            <label className="contents" htmlFor={"grid-config"}>
              Grid config (JSON)
            </label>
          </legend>
          <textarea
            id={"grid-config"}
            name={GRID_PREVIEW_FORM_FIELD_NAMES.GRID_CONFIG_TEXT}
            value={gridPreviewFormState.gridConfigText}
            onChange={handleInputChange}
            className="outline-0 text-inherit w-full h-full font-mono text-xs p-1 resize-none"
          />
        </fieldset>
        {gridPreviewFormState.error && (
          <div className="p-2 bg-red-500/10 border border-red-500 text-red-400 text-xs rounded">
            {gridPreviewFormState.error}
          </div>
        )}
      </fieldset>
    </form>
  );
};

export default GridPreviewForm;
