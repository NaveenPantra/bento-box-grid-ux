import React from "react";

import {
  GridItem,
  GridItemActionTypesEnum,
} from "@bento-box/reducer/gridItems.reducer";
import { DOM_ATTRIBUTES, DOM_IDS } from "@bento-box/constants/dom.constants";
import { useDebouncedGridConfigContext } from "./useDebouncedGridConfigContext.hook";
import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { getColorWithOpacity } from "@bento-box/utils/colors.utils";
import { useDebouncedGridItemsContext } from "./useDebouncedGridItemsContext.hook";

export const useGridBoxResizing = (gridItem: GridItem) => {
  const { gridConfig } = useDebouncedGridConfigContext();
  const { gridItemsActionDispatcher } = useDebouncedGridItemsContext();

  React.useEffect(() => {
    let gridContainer = document.getElementById(DOM_IDS.GRID_CONTAINER);
    let gridItemBox = document.getElementById(
      `${DOM_IDS.GRID_ITEM_BOX}${gridItem.id}`,
    );
    let gridItemBoxResizer = document.getElementById(
      `${DOM_IDS.GRID_ITEM_BOX_RESIZER}${gridItem.id}`,
    );
    let gridItemBoxShadow = document.getElementById(
      `${DOM_IDS.GRID_ITEM_BOX_SHADOW}${gridItem.id}`,
    );
    const nodesCleanUp = () => {
      gridContainer = null;
      gridItemBox = null;
      gridItemBoxResizer = null;
      gridItemBoxShadow = null;
    };

    if (
      !gridContainer ||
      !gridItemBox ||
      !gridItemBoxResizer ||
      !gridItemBoxShadow
    )
      return nodesCleanUp;

    let minMaxDimensions: MinMaxGridItemBoxDimensions;
    let initialMousePositonLeftOvers: { width: number; height: number };
    let lastCalculatedDimensions: GridShadowPositionsAndDimensions;

    const handleStopResizing = (event: MouseEvent) => {
      gridItemBox?.setAttribute?.(
        DOM_ATTRIBUTES.DATA_GRID_ITEM_MUTATION,
        "false",
      );
      gridItemBox?.style?.setProperty?.(
        "background-color",
        `var(${DOM_ATTRIBUTES.VAR_ALPHA_BCK_COLOR})`,
      );

      if (gridItemBoxShadow) gridItemBoxShadow.style.opacity = "0";
      cleanUpListeners();
      if (lastCalculatedDimensions) {
        if (gridItemBox) {
          gridItemBox.style.translate = `${lastCalculatedDimensions.left}px, ${lastCalculatedDimensions.top}px`;
          gridItemBox.style.width = `${lastCalculatedDimensions.width}px`;
          gridItemBox.style.height = `${lastCalculatedDimensions.height}px`;
        }
        gridItemsActionDispatcher({
          type: GridItemActionTypesEnum.Update,
          payload: {
            id: gridItem.id,
            data: {
              row: lastCalculatedDimensions.row,
              col: lastCalculatedDimensions.col,
              rowSpan: lastCalculatedDimensions.rowSpan,
              colSpan: lastCalculatedDimensions.colSpan,
            },
          },
        });
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      event.stopPropagation();
      requestAnimationFrame(() => {
        if (!gridItemBox) return;
        if (!gridItemBoxShadow) return;
        if (!gridContainer) return;
        const gridItemBoxRect: DOMRect = gridItemBox.getBoundingClientRect();

        const { pageX, pageY } = event;
        const { x, y } = gridItemBoxRect;

        const width = Math.floor(
          Math.abs(pageX - x + initialMousePositonLeftOvers.width),
        );
        const height = Math.floor(
          Math.abs(pageY - y + initialMousePositonLeftOvers.height),
        );

        gridItemBox.style.width = `${width}px`;
        gridItemBox.style.height = `${height}px`;
        gridItemBoxShadow.style.opacity = "1";

        const gridContainerDomRect: DOMRect =
          gridContainer.getBoundingClientRect();
        const gridContainerScrollTop = gridContainer.scrollTop;
        const gridContainerScrollLeft = gridContainer.scrollLeft;

        lastCalculatedDimensions = getGridItemBoxGridPositionsWithDimensions(
          gridContainerDomRect,
          gridContainerScrollLeft,
          gridContainerScrollTop,
          gridItemBoxRect,
          gridConfig,
        );
        gridItemBoxShadow.style.translate = `${lastCalculatedDimensions.left}px, ${lastCalculatedDimensions.top}px`;
        gridItemBoxShadow.style.width = `${lastCalculatedDimensions.width}px`;
        gridItemBoxShadow.style.height = `${lastCalculatedDimensions.height}px`;
      });
    };

    const handleMouseDown = (event: MouseEvent) => {
      event.stopPropagation();
      event.preventDefault();

      if (!gridItemBox) return;
      minMaxDimensions = getMinMaxDimensionsForGridItemBox(
        gridItem,
        gridConfig,
      );

      gridItemBox?.setAttribute?.(
        DOM_ATTRIBUTES.DATA_GRID_ITEM_MUTATION,
        "true",
      );
      gridItemBox?.style?.setProperty?.(
        "background-color",
        getColorWithOpacity(gridItem.color, 200),
      );

      console.log({ minMaxDimensions });
      const gridItemBoxRect: DOMRect = gridItemBox.getBoundingClientRect();
      initialMousePositonLeftOvers = {
        width: Math.abs(Math.floor(gridItemBoxRect.right - event.pageX)) || 0,
        height: Math.abs(Math.floor(gridItemBoxRect.bottom - event.pageY)) || 0,
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleStopResizing);
      window.addEventListener("mouseleave", handleStopResizing);
    };

    gridItemBoxResizer.addEventListener("mousedown", handleMouseDown);

    const cleanUpListeners = () => {
      console.log("cleanUpListeners");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleStopResizing);
      window.removeEventListener("mouseleave", handleStopResizing);
    };

    return () => {
      gridItemBoxResizer?.removeEventListener?.("mousedown", handleMouseDown);
      cleanUpListeners();
      nodesCleanUp();
    };
  }, [gridItem, gridConfig, gridItemsActionDispatcher]);
};

export type MinMaxGridItemBoxDimensions = {
  maxHeight: number;
  maxWidth: number;
  minWidth: number;
  minHeight: number;
};
export const getMinMaxDimensionsForGridItemBox = (
  gridItem: GridItem,
  gridConfig: GridConfig,
) => {
  const colsOnRight = Math.abs(gridConfig.cols - gridItem.col);
  const maxWidth =
    colsOnRight * gridConfig.cellWidth + (colsOnRight - 1) * gridConfig.colGap;

  const rownOnBottom = Math.abs(gridConfig.rows - gridItem.row);
  const maxHeight =
    rownOnBottom * gridConfig.cellHeight +
    (rownOnBottom - 1) * gridConfig.rowGap;

  return {
    maxHeight,
    maxWidth,
    minWidth: gridConfig.cellWidth,
    minHeight: gridConfig.cellHeight,
  };
};

export type GridShadowPositionsAndDimensions = {
  left: number;
  top: number;
  width: number;
  height: number;
  row: number;
  col: number;
  rowSpan: number;
  colSpan: number;
};
export const getGridItemBoxGridPositionsWithDimensions = (
  gridContainerDomRect: DOMRect,
  gridContainerScrollLeft: number,
  gridContainerScrollTop: number,
  gridItemBoxDomRect: DOMRect,
  gridConfig: GridConfig,
) => {
  const gridItemBoxLeftPos =
    gridItemBoxDomRect.left +
    gridContainerScrollLeft -
    gridContainerDomRect.left;
  const col = Math.round(
    gridItemBoxLeftPos / (gridConfig.cellWidth + gridConfig.colGap),
  );
  const colSpan = Math.round(
    gridItemBoxDomRect.width / (gridConfig.cellWidth + gridConfig.colGap),
  );
  const left = col * (gridConfig.cellWidth + gridConfig.colGap);
  const width =
    colSpan * (gridConfig.cellWidth + gridConfig.colGap) - gridConfig.colGap;

  const gridItemBoxTopPos =
    gridItemBoxDomRect.top + gridContainerScrollTop - gridContainerDomRect.top;
  const row = Math.round(
    gridItemBoxTopPos / (gridConfig.cellHeight + gridConfig.rowGap),
  );
  const rowSpan = Math.round(
    gridItemBoxDomRect.height / (gridConfig.cellHeight + gridConfig.rowGap),
  );
  const top = row * (gridConfig.cellHeight + gridConfig.rowGap);
  const height =
    rowSpan * (gridConfig.cellHeight + gridConfig.rowGap) - gridConfig.rowGap;

  return {
    left,
    top,
    width: Math.max(width, gridConfig.cellWidth),
    height: Math.max(height, gridConfig.cellHeight),

    row,
    col,
    rowSpan,
    colSpan,
  };
};
