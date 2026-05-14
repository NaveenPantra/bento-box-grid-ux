"use client";

import React from "react";
import "./gridConfigForm.styles.css";

import {
  GridConfig,
  GridConfigActionsEnum,
  UpdateGridConfigAction,
} from "@bento-box/reducer/gridConfig.reducer";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";
import { GRID_CONFIG_FORM_FIELDS_NAMES } from "@bento-box/constants/gridConfig.constants";
import { updateGridConfigPayloadForCellDimensionsByReference } from "@bento-box/utils/gridConfig.utils";

const crypto = {
  randomUUID: () => Math.random().toString(),
};

const gridFormFieldsList: ({
  label: string;
  name: keyof GridConfig;
} & React.InputHTMLAttributes<HTMLInputElement>)[] = [
  {
    id: crypto.randomUUID(),
    name: "rows",
    label: "Grid Rows",
    type: "number",
    min: 1,
  },
  {
    id: crypto.randomUUID(),
    name: "cellHeight",
    label: "Row Height",
    type: "number",
    min: 24,
  },
  {
    id: crypto.randomUUID(),
    name: "rowGap",
    label: "Row Gap",
    type: "number",
    min: 1,
  },
  {
    id: crypto.randomUUID(),
    name: "cols",
    label: "Grid Columns",
    type: "number",
    min: 1,
  },
  {
    id: crypto.randomUUID(),
    name: "cellWidth",
    label: "Column Width",
    type: "number",
    min: 24,
  },
  {
    id: crypto.randomUUID(),
    name: "colGap",
    label: "Column Gap",
    type: "number",
    min: 1,
  },
];

export type GridConfigFormProps = {
  children?: React.ReactNode;
};
const GridConfigForm: React.FC<GridConfigFormProps> = () => {
  const { gridConfig, gridConfigActionDispatcher } = useGridConfigContext();

  const handleOnGridConfigChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const fieldName = event.target.name as keyof GridConfig;
      const value =
        Number(event.target.value) ||
        (0 as unknown as GridConfig[keyof GridConfig]);
      gridConfigActionDispatcher({
        type: GridConfigActionsEnum.Update,
        payload: { [fieldName]: value },
      } as UpdateGridConfigAction);
    },
    [gridConfigActionDispatcher],
  );

  const handleOnReferenceToggle = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      let payload: GridConfig = {
        ...gridConfig,
        [event.target.name]: event.target.checked,
      };
      payload = updateGridConfigPayloadForCellDimensionsByReference(payload);
      gridConfigActionDispatcher({
        type: GridConfigActionsEnum.Update,
        payload,
      } as UpdateGridConfigAction);
    },
    [gridConfigActionDispatcher, gridConfig],
  );

  const handleFrameDimensionsChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      let payload: GridConfig = {
        ...gridConfig,
        [event.target.name]: Number(event.target.value) || 0,
      };

      payload = updateGridConfigPayloadForCellDimensionsByReference(payload);

      gridConfigActionDispatcher({
        type: GridConfigActionsEnum.Update,
        payload,
      } as UpdateGridConfigAction);
    },
    [gridConfigActionDispatcher, gridConfig],
  );

  return (
    <form>
      <fieldset className="p-5 border border-gray-50 grid grid-cols-3 grid-rows-2 gap-2">
        <legend className="px-1 bg-white text-background font-semibold">
          Grid Properties
        </legend>
        {gridFormFieldsList.map((formField) => {
          return (
            <fieldset
              key={formField.name}
              className="p-1.5 border border-gray-400"
            >
              <legend className="px-1 text-xs">
                <label className="contents" htmlFor={formField.id}>
                  {formField.label}
                </label>
              </legend>
              <input
                {...formField}
                // @ts-expect-error - Type mismatch due to dynamic field names, but it's safe in this context
                value={gridConfig[formField.name]}
                onChange={handleOnGridConfigChange}
                className="outline-0 text-inherit w-full"
                disabled={
                  (formField.name === "cellHeight" &&
                    (gridConfig.cellHeightAsReference ||
                      gridConfig.cellHeightPercentageWithFrameAndRows)) ||
                  (formField.name === "cellWidth" &&
                    (gridConfig.cellWidthAsReference ||
                      gridConfig.cellWidthPercentageWithFrameAndCols))
                }
              />
            </fieldset>
          );
        })}
        <details className="col-span-full p-1.5">
          <summary className="cursor-pointer">Grid Frame & References</summary>
          <fieldset className="p-1.5 border border-gray-400 flex flex-col gap-2 items-center mt-1">
            <legend className="px-1 text-xs flex items-center gap-1">
              <input
                type="checkbox"
                id={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_AS_REFERENCE}
                name={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_AS_REFERENCE}
                checked={gridConfig.cellWidthAsReference}
                onChange={handleOnReferenceToggle}
              />
              <label
                className="contents"
                htmlFor={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_AS_REFERENCE}
              >
                Enable Frame Width As Reference
              </label>
            </legend>

            <div className="flex items-center gap-2">
              <fieldset className="p-1.5 border border-gray-400 ">
                <legend className="px-1 text-xs">
                  <label htmlFor={GRID_CONFIG_FORM_FIELDS_NAMES.FRAME_WIDTH}>
                    Frame Width
                  </label>
                </legend>
                <input
                  id={GRID_CONFIG_FORM_FIELDS_NAMES.FRAME_WIDTH}
                  name={GRID_CONFIG_FORM_FIELDS_NAMES.FRAME_WIDTH}
                  type="number"
                  className="outline-0 text-inherit w-full"
                  value={gridConfig.frameWidth}
                  disabled={!gridConfig.cellWidthAsReference}
                  onChange={handleFrameDimensionsChange}
                />
              </fieldset>

              <fieldset className="p-1.5 border border-gray-400 ">
                <legend className="px-1 text-xs">
                  <label
                    htmlFor={
                      GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_PERCENTAGE
                    }
                  >
                    Cell width %
                  </label>
                </legend>
                <input
                  id={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_PERCENTAGE}
                  name={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_PERCENTAGE}
                  type="number"
                  className="outline-0 text-inherit w-full"
                  value={gridConfig.cellWidthPercentage}
                  disabled={
                    !gridConfig.cellWidthAsReference ||
                    gridConfig.cellWidthPercentageWithFrameAndCols
                  }
                  onChange={handleFrameDimensionsChange}
                />
              </fieldset>
            </div>

            <div className="text-xs self-start flex items-center">
              <input
                type="checkbox"
                id={
                  GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_PERCENTAGE_WITH_FRAME_AND_COLS
                }
                name={
                  GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_PERCENTAGE_WITH_FRAME_AND_COLS
                }
                checked={gridConfig.cellWidthPercentageWithFrameAndCols}
                onChange={handleOnReferenceToggle}
                className="mr-1"
                disabled={!gridConfig.cellWidthAsReference}
              />
              <label
                className="contents"
                htmlFor={
                  GRID_CONFIG_FORM_FIELDS_NAMES.CELL_WIDTH_PERCENTAGE_WITH_FRAME_AND_COLS
                }
              >
                Calculate Cell Width % with Frame and Columns
              </label>
            </div>
          </fieldset>

          <fieldset className="p-1.5 border border-gray-400 flex flex-col gap-2 items-center mt-2">
            <legend className="px-1 text-xs flex items-center gap-1">
              <input
                type="checkbox"
                id={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_AS_REFERENCE}
                name={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_AS_REFERENCE}
                checked={gridConfig.cellHeightAsReference}
                onChange={handleOnReferenceToggle}
              />
              <label
                className="contents"
                htmlFor={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_AS_REFERENCE}
              >
                Enable Frame Height As Reference
              </label>
            </legend>
            <div className="flex items-center gap-2">
              <fieldset className="p-1.5 border border-gray-400 ">
                <legend className="px-1 text-xs">
                  <label htmlFor={GRID_CONFIG_FORM_FIELDS_NAMES.FRAME_HEIGHT}>
                    Frame Height
                  </label>
                </legend>
                <input
                  id={GRID_CONFIG_FORM_FIELDS_NAMES.FRAME_HEIGHT}
                  name={GRID_CONFIG_FORM_FIELDS_NAMES.FRAME_HEIGHT}
                  type="number"
                  className="outline-0 text-inherit w-full"
                  value={gridConfig.frameHeight}
                  disabled={!gridConfig.cellHeightAsReference}
                  onChange={handleFrameDimensionsChange}
                />
              </fieldset>

              <fieldset className="p-1.5 border border-gray-400 ">
                <legend className="px-1 text-xs">
                  <label
                    htmlFor={
                      GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_PERCENTAGE
                    }
                  >
                    Cell height %
                  </label>
                </legend>
                <input
                  id={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_PERCENTAGE}
                  name={GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_PERCENTAGE}
                  type="number"
                  className="outline-0 text-inherit w-full"
                  value={gridConfig.cellHeightPercentage}
                  disabled={
                    !gridConfig.cellHeightAsReference ||
                    gridConfig.cellHeightPercentageWithFrameAndRows
                  }
                  onChange={handleFrameDimensionsChange}
                />
              </fieldset>
            </div>

            <div className="text-xs self-start flex items-center">
              <input
                type="checkbox"
                id={
                  GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_PERCENTAGE_WITH_FRAME_AND_ROWS
                }
                name={
                  GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_PERCENTAGE_WITH_FRAME_AND_ROWS
                }
                checked={gridConfig.cellHeightPercentageWithFrameAndRows}
                onChange={handleOnReferenceToggle}
                className="mr-1"
                disabled={!gridConfig.cellHeightAsReference}
              />
              <label
                className="contents"
                htmlFor={
                  GRID_CONFIG_FORM_FIELDS_NAMES.CELL_HEIGHT_PERCENTAGE_WITH_FRAME_AND_ROWS
                }
              >
                Calculate Cell Height % with Frame and Rows
              </label>
            </div>
          </fieldset>
        </details>
      </fieldset>
    </form>
  );
};

export default GridConfigForm;
