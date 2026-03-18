import React from "react";

import {
  MinMaxGridItemBoxDimensions,
  GridShadowPositionsAndDimensions,
  getMinMaxDimensionsForGridItemBox,
  getGridItemBoxGridPositionsWithDimensions,
} from "@bento-box/utils/gridItems.utils";
import {
  GridItem,
  GridItemActionTypesEnum,
} from "@bento-box/reducer/gridItems.reducer";
import { getColorWithOpacity } from "@bento-box/utils/colors.utils";
import { DOM_ATTRIBUTES, DOM_IDS } from "@bento-box/constants/dom.constants";
import { useDebouncedGridItemsContext } from "./useDebouncedGridItemsContext.hook";
import { useDebouncedGridConfigContext } from "./useDebouncedGridConfigContext.hook";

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

    const handleStopResizing = () => {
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
        if (gridContainer) gridContainer.style.pointerEvents = "none";
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      // event.stopPropagation();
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

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleStopResizing);
      window.addEventListener("mouseleave", handleStopResizing);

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

      const gridItemBoxRect: DOMRect = gridItemBox.getBoundingClientRect();
      initialMousePositonLeftOvers = {
        width: Math.abs(Math.floor(gridItemBoxRect.right - event.pageX)) || 0,
        height: Math.abs(Math.floor(gridItemBoxRect.bottom - event.pageY)) || 0,
      };
    };

    gridItemBoxResizer.addEventListener("mousedown", handleMouseDown);
    if (gridContainer) gridContainer.style.pointerEvents = "auto";

    const cleanUpListeners = () => {
      console.log("cleanUpListeners resize");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleStopResizing);
      window.removeEventListener("mouseleave", handleStopResizing);
    };

    return () => {
      gridItemBoxResizer?.removeEventListener?.("mousedown", handleMouseDown);
      cleanUpListeners();
      nodesCleanUp();
      if (gridContainer) gridContainer.style.pointerEvents = "auto";
    };
  }, [gridItem, gridConfig, gridItemsActionDispatcher]);
};
