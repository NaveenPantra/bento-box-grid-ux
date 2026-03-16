"use client";

import React from "react";

import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";
import { useGridItemsContext } from "@bento-box/contexts/gridItems.context";
import { getGridItemPositions } from "@bento-box/utils/gridItems.utils";
import { GridItemFieldNames } from "@bento-box/reducer/gridItems.reducer";
import { useGridValidation } from "@bento-box/contexts/gridValidation.context";

export type GridRendererProps = {
  children?: React.ReactNode;
};
const GridRenderer: React.FC<GridRendererProps> = () => {
  const { gridConfig: gridState } = useGridConfigContext();
  const {
    gridItemsState: { gridItems: gridItemsState },
  } = useGridItemsContext();

  const gridConfig = useDebouncedValue(gridState, 500);
  const gridItems = useDebouncedValue(gridItemsState, 500);
  const gridValidationResult = useGridValidation();

  // not ideal but will do for now - POC
  const rowsAndCols = React.useMemo(() => {
    const rows = gridConfig.rows;
    const cols = gridConfig.cols;
    return Array.from({ length: rows }).map(() => {
      return Array.from({ length: cols }).map(() => ({
        id: crypto.randomUUID(),
      }));
    });
  }, [gridConfig]);

  return (
    // find out why only grid => mdn
    <fieldset className="grid p-5 flex-1 border border-gray-50 h-full w-full overflow-scroll">
      <legend className="px-1 bg-white text-background font-semibold">
        Grid
      </legend>

      <section className="overflow-scroll relative">
        {rowsAndCols.map((row, rowIndex) => {
          return (
            <div key={rowIndex} className="flex w-max">
              {row.map((col, colIndex) => {
                const hasError =
                  gridValidationResult.adjMatrix?.[rowIndex]?.[colIndex]?.items
                    ?.length <= 1;

                const inRegion =
                  gridValidationResult.adjMatrix?.[rowIndex]?.[colIndex]?.items
                    ?.length >= 1;

                return (
                  <div
                    key={col.id}
                    style={{
                      width: gridConfig.cellWidth,
                      height: gridConfig.cellHeight,
                      marginRight:
                        colIndex === row.length - 1 ? 0 : gridConfig.colGap,
                      marginBottom:
                        rowIndex === rowsAndCols.length - 1
                          ? 0
                          : gridConfig.rowGap,
                      backgroundColor: hasError ? "transparent" : "red",
                      animation: hasError ? "none" : "var(--animate-pulse)",
                      borderColor: inRegion ? "transparent" : "white",
                    }}
                    className="border border-white rounded-none flex items-center justify-center box-border"
                  >
                    <span className="truncate">
                      {rowIndex} - {colIndex}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}

        {gridItems.map((gridItem) => {
          const gridItemPositions = getGridItemPositions(gridItem, gridConfig);
          const hasError = gridValidationResult.conflictingCellIds.has(
            gridItem.id,
          );
          return (
            <div
              key={`renderedItem-${gridItem.id}`}
              className="absolute bg-white box-border"
              style={{
                width: gridItemPositions.width,
                height: gridItemPositions.height,
                left: gridItemPositions.left,
                top: gridItemPositions.top,
                backgroundColor: gridItem[GridItemFieldNames.Color],
                opacity: hasError ? 0.3 : 0.5,
              }}
            ></div>
          );
        })}
      </section>
    </fieldset>
  );
};

export default GridRenderer;
