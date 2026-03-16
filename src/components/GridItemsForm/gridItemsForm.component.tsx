"use client";
import React from "react";

import {
  isGridItemOutOfBounds,
  getDefaultGridItemState,
} from "@bento-box/utils/gridItems.utils";
import {
  GridItemFieldNames,
  GridItemActionTypesEnum,
} from "@bento-box/reducer/gridItems.reducer";
import { useGridItemsContext } from "@bento-box/contexts/gridItems.context";
import { useDebouncedGridConfigContext } from "@bento-box/hooks/useDebouncedGridConfigContext.hook";
import { useDebouncedGridValidationContext } from "@bento-box/hooks/useDebouncedGridValidationContext.hook";

export type GridItemsProps = {
  children?: React.ReactNode;
};
const GridItems: React.FC<GridItemsProps> = ({}) => {
  const {
    gridItemsState: { gridItems },
    gridItemsActionDispatcher,
  } = useGridItemsContext();

  const gridValidationResult = useDebouncedGridValidationContext();
  const { gridConfig } = useDebouncedGridConfigContext();

  const handleOnAddGridItem = React.useCallback(() => {
    const newGridItem = getDefaultGridItemState(`Item ${gridItems.length}`);
    gridItemsActionDispatcher({
      type: GridItemActionTypesEnum.Insert,
      payload: {
        data: newGridItem,
      },
    });
    setTimeout(() => {
      const lastGridItemDomEle = document.getElementById(newGridItem.id);
      if (!lastGridItemDomEle) return;
      lastGridItemDomEle.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    }, 5);
  }, [gridItemsActionDispatcher, gridItems]);

  const handleOnInputChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const name = event.target.name as GridItemFieldNames;
      const value = event.target.value;
      const id = event.target.closest("[data-grid-item]")?.id;
      if (!id) return;

      console.log({ value });

      gridItemsActionDispatcher({
        type: GridItemActionTypesEnum.Update,
        payload: {
          id,
          data: {
            [name]:
              name === GridItemFieldNames.Name ||
              name === GridItemFieldNames.Color
                ? value
                : Math.abs(Number(value)) || 0,
          },
        },
      });
    },
    [gridItemsActionDispatcher],
  );

  const handleDeleteGridItem = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const id = event?.currentTarget?.closest("[data-grid-item]")?.id;
      if (!id) return;
      gridItemsActionDispatcher({
        type: GridItemActionTypesEnum.Delete,
        payload: {
          id,
        },
      });
    },
    [gridItemsActionDispatcher],
  );

  return (
    <fieldset className="flex flex-col gap-4 relative p-5 flex-1 border border-gray-50 h-full w-full overflow-scroll">
      <legend className="px-1 bg-white text-background font-semibold w-max">
        Grid Items
      </legend>
      <ul className="flex flex-col gap-4">
        {gridItems.map((gridItem) => {
          const hasConflictingError =
            gridValidationResult.conflictingCellIds.has(gridItem.id);

          const hasOutOfBoundsError = isGridItemOutOfBounds(
            gridItem,
            gridConfig,
          );
          const hasErrors = hasConflictingError || hasOutOfBoundsError;
          return (
            <li
              data-grid-item
              key={gridItem.id}
              id={gridItem.id}
              className="group p-3 grid grid-cols-5 grid-rows-3 gap-x-2 gap-y-1 relative"
              style={{
                boxShadow: `0 0 0 5px ${gridItem.color} inset`,
              }}
            >
              <fieldset className="p-1.5 border border-gray-400 col-span-4">
                <legend className="px-1 text-xs">
                  <label
                    className="contents"
                    htmlFor={`${gridItem.id}-${GridItemFieldNames.Name}`}
                  >
                    Name
                  </label>
                </legend>
                <input
                  id={`${gridItem.id}-${GridItemFieldNames.Name}`}
                  type="text"
                  name={GridItemFieldNames.Name}
                  value={gridItem[GridItemFieldNames.Name]}
                  onChange={handleOnInputChange}
                  className="outline-0 text-inherit w-full"
                />
              </fieldset>

              <div className="col-span-1 self-end justify-self-end flex items-center justify-center w-[45px] h-[45px] rounded-full overflow-hidden">
                <input
                  type="color"
                  name={GridItemFieldNames.Color}
                  value={gridItem[GridItemFieldNames.Color]}
                  onChange={handleOnInputChange}
                  className="p-0 outline-0 w-full scale-x-[1.5] scale-y-[3]"
                />
              </div>

              <fieldset className="p-1.5 border border-gray-400 col-span-2">
                <legend className="px-1 text-xs">
                  <label
                    className="contents"
                    htmlFor={`${gridItem.id}-${GridItemFieldNames.Row}`}
                  >
                    Row
                  </label>
                </legend>
                <input
                  id={`${gridItem.id}-${GridItemFieldNames.Row}`}
                  type="number"
                  name={GridItemFieldNames.Row}
                  value={gridItem[GridItemFieldNames.Row]}
                  onChange={handleOnInputChange}
                  className="outline-0 text-inherit w-full"
                />
              </fieldset>

              <fieldset className="p-1.5 border border-gray-400 col-span-3">
                <legend className="px-1 text-xs">
                  <label
                    className="contents"
                    htmlFor={`${gridItem.id}-${GridItemFieldNames.RowSpan}`}
                  >
                    Row Span
                  </label>
                </legend>
                <input
                  id={`${gridItem.id}-${GridItemFieldNames.RowSpan}`}
                  type="number"
                  name={GridItemFieldNames.RowSpan}
                  value={gridItem[GridItemFieldNames.RowSpan]}
                  onChange={handleOnInputChange}
                  className="outline-0 text-inherit w-full"
                />
              </fieldset>

              <fieldset className="p-1.5 border border-gray-400 col-span-2">
                <legend className="px-1 text-xs">
                  <label
                    className="contents"
                    htmlFor={`${gridItem.id}-${GridItemFieldNames.Col}`}
                  >
                    Col
                  </label>
                </legend>
                <input
                  id={`${gridItem.id}-${GridItemFieldNames.Col}`}
                  type="number"
                  name={GridItemFieldNames.Col}
                  value={gridItem[GridItemFieldNames.Col]}
                  onChange={handleOnInputChange}
                  className="outline-0 text-inherit w-full"
                />
              </fieldset>

              <fieldset className="p-1.5 border border-gray-400 col-span-3">
                <legend className="px-1 text-xs">
                  <label
                    className="contents"
                    htmlFor={`${gridItem.id}-${GridItemFieldNames.ColSpan}`}
                  >
                    Col Span
                  </label>
                </legend>
                <input
                  id={`${gridItem.id}-${GridItemFieldNames.ColSpan}`}
                  type="number"
                  name={GridItemFieldNames.ColSpan}
                  value={gridItem[GridItemFieldNames.ColSpan]}
                  onChange={handleOnInputChange}
                  className="outline-0 text-inherit w-full"
                />
              </fieldset>

              {hasErrors && (
                <ul className="col-span-full list-disc ml-4 mt-3 text-red-300">
                  {hasConflictingError && (
                    <li>
                      This grid item is conflicting with another grid items.
                    </li>
                  )}
                  {hasOutOfBoundsError && (
                    <li>This grid item is out of bounds.</li>
                  )}
                </ul>
              )}

              <button
                className="hidden group-hover:block group-focus-within:block group-focus:block absolute right-0 top-0 text-background bg-white px-1 -translate-y-1/2 -translate-x-1.5 text-xs cursor-pointer"
                onClick={handleDeleteGridItem}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
      <button
        onClick={handleOnAddGridItem}
        className="p-2 bg-white text-background text-md cursor-pointer sticky bottom-0 left-0"
      >
        <span className="text-xl">⊕</span> <span>Add Grid Item</span>
      </button>
    </fieldset>
  );
};

export default GridItems;
