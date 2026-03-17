"use client";

import React from "react";

import {
  GridItem,
  GridItemFieldNames,
} from "@bento-box/reducer/gridItems.reducer";
import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { getGridItemPositions } from "@bento-box/utils/gridItems.utils";
import { getColorWithOpacity } from "@bento-box/utils/colors.utils";
import { useGridBoxResizing } from "@bento-box/hooks/useGridBoxResizing.hook";
import { DOM_ATTRIBUTES, DOM_IDS } from "@bento-box/constants/dom.constants";
import { useGridItemBoxDragAndDrop } from "@bento-box/hooks/useGridBoxDragAndDrop.hooks";

export type GridItemBoxProps = {
  gridItem: GridItem;
  gridConfig: GridConfig;
  hasError: boolean;
};
const GridItemBox: React.FC<GridItemBoxProps> = ({
  gridItem,
  gridConfig,
  hasError,
}) => {
  const { gridItemPositions, backgroundColor } = React.useMemo(() => {
    const gridItemPositions = getGridItemPositions(gridItem, gridConfig);
    const backgroundColor = getColorWithOpacity(
      gridItem[GridItemFieldNames.Color],
      hasError ? 100 : 170,
    );
    return { gridItemPositions, backgroundColor };
  }, [gridItem, gridConfig, hasError]);

  useGridBoxResizing(gridItem);
  useGridItemBoxDragAndDrop(gridItem);

  return (
    <>
      <div
        id={`${DOM_IDS.GRID_ITEM_BOX}${gridItem.id}`}
        data-grid-item-mutation={false}
        key={`renderedItem-${gridItem.id}`}
        className="grid-item-box absolute bg-white box-border hover:cursor-grab active:cursor-grabbing"
        style={{
          // @ts-expect-error css variable
          [DOM_ATTRIBUTES.VAR_ALPHA_BCK_COLOR]: backgroundColor,
          width: gridItemPositions.width,
          translate: `${gridItemPositions.left}px ${gridItemPositions.top}px`,
          height: gridItemPositions.height,
          left: 0,
          top: 0,
          backgroundColor: `var(${DOM_ATTRIBUTES.VAR_ALPHA_BCK_COLOR})`,
          // resize: "both",
          overflow: "auto",
          // opacity: hasError ? 0.3 : 0.5,
        }}
      >
        <div
          id={`${DOM_IDS.GRID_ITEM_BOX_RESIZER}${gridItem.id}`}
          className="grid-item-box-resize-handle absolute right-0 bottom-0 bg-white/80 w-3 h-3 cursor-nwse-resize"
        ></div>
      </div>
      <div
        id={`${DOM_IDS.GRID_ITEM_BOX_SHADOW}${gridItem.id}`}
        className="grid-item-box-shadow absolute pointer-events-none bg-white/40"
        style={{
          width: gridItemPositions.width,
          translate: `${gridItemPositions.left}px ${gridItemPositions.top}px`,
          height: gridItemPositions.height,
          left: 0,
          top: 0,
          opacity: 0,
        }}
      ></div>
    </>
  );
};

export default GridItemBox;
