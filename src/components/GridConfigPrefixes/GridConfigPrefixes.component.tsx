"use client";

import React from "react";
import {
  gridPrefixesLayouts,
  gridPrefixesOptions,
} from "../../constants/gridLayoutPrefixes.constants";
import { GridPrefixes } from "@bento-box/types/gridPrefixes.types";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";
import { useGridItemsContext } from "@bento-box/contexts/gridItems.context";
import { GridConfigActionsEnum } from "@bento-box/reducer/gridConfig.reducer";
import { GridItemActionTypesEnum } from "@bento-box/reducer/gridItems.reducer";

export type GridConfigPrefixesProps = {};
const GridConfigPrefixes: React.FC<GridConfigPrefixesProps> = () => {
  const { gridConfigActionDispatcher } = useGridConfigContext();
  const { gridItemsActionDispatcher } = useGridItemsContext();
  const [selectedLayout, setSelectedLayout] = React.useState("");
  const handleOnLayoutOptionSelected = React.useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const selectedValue = event.target.value as GridPrefixes;
      if (!selectedValue) return;
      setSelectedLayout(selectedValue);
      gridConfigActionDispatcher({
        type: GridConfigActionsEnum.Set,
        payload: gridPrefixesLayouts[selectedValue].gridConfig,
      });
      gridItemsActionDispatcher({
        type: GridItemActionTypesEnum.Set,
        payload: gridPrefixesLayouts[selectedValue].gridItems,
      });
    },
    [gridConfigActionDispatcher, gridItemsActionDispatcher],
  );
  return (
    <div className="h-full flex items-center">
      <select
        className="text-inherit font-semibold  h-full"
        value={selectedLayout}
        onChange={handleOnLayoutOptionSelected}
      >
        <option value="" disabled>
          Select a layout to start (kitchen sink)
        </option>
        {gridPrefixesOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default GridConfigPrefixes;
