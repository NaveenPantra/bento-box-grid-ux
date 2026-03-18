"use client";

import React from "react";
import {
  GridConfig,
  GridConfigActionsEnum,
} from "@bento-box/reducer/gridConfig.reducer";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";

// const crypto = {
//   randomUUID: () => Math.random().toString(),
// };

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
    name: "cols",
    label: "Grid Columns",
    type: "number",
    min: 1,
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
    name: "colGap",
    label: "Column Gap",
    type: "number",
    min: 1,
  },
  {
    id: crypto.randomUUID(),
    name: "cellHeight",
    label: "Cell Height",
    type: "number",
    min: 24,
  },
  {
    id: crypto.randomUUID(),
    name: "cellWidth",
    label: "Cell Width",
    type: "number",
    min: 24,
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
        type: GridConfigActionsEnum.Set,
        payload: { fieldName, value },
      });
    },
    [gridConfigActionDispatcher],
  );

  return (
    <form>
      <fieldset className="p-5 border border-gray-50 grid grid-cols-3 grid-rows-2 gap-2">
        <legend className="px-1 bg-white text-background font-semibold">
          Grid Properties
        </legend>
        {gridFormFieldsList.map((formField) => {
          return (
            <div key={formField.name} className="flex flex-col gap-0.5">
              <label className="block" htmlFor={formField.id}>
                <span className="text-sm font-medium text-white">
                  {formField.label}
                </span>
              </label>
              <input
                {...formField}
                value={gridConfig[formField.name]}
                onChange={handleOnGridConfigChange}
                className="text-inherit p-1 border border-gray-300 rounded-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          );
        })}
        {/*<input
            type="submit"
            value="Generate Grid"
            className="self-end py-1 px-2  bg-white text-background text-md font-medium rounded-xs cursor-pointer"
          />*/}
      </fieldset>
    </form>
  );
};

export default GridConfigForm;
