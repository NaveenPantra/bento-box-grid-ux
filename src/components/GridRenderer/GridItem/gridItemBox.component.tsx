"use client";

import React from "react";

import {
  GridItem,
  GridItemFieldNames,
} from "@bento-box/reducer/gridItems.reducer";
import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { getGridItemPositions } from "@bento-box/utils/gridItems.utils";
import { getColorWithOpacity } from "@bento-box/utils/colors.utils";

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
  const [isGridItemMutating, setIsGridItemMutating] =
    React.useState<boolean>(false);
  // const [isResizing];
  const gridItemRef = React.useRef<HTMLDivElement>(null);
  const gridItemShadowRef = React.useRef<HTMLDivElement>(null);

  const { gridItemPositions, backgroundColor } = React.useMemo(() => {
    const gridItemPositions = getGridItemPositions(gridItem, gridConfig);
    const backgroundColor = getColorWithOpacity(
      gridItem[GridItemFieldNames.Color],
      hasError ? 128 : 255,
    );
    return { gridItemPositions, backgroundColor };
  }, [gridItem, gridConfig, hasError]);

  React.useEffect(() => {
    if (!gridItemRef.current || !gridItemShadowRef.current) return;
    let animationFrameId: number = 0;
    const resizeObserver = new ResizeObserver(
      (entries: ResizeObserverEntry[]) => {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(() => {
          const gridItem = entries[0];
          // console.log({
          //   gridItem,
          //   boundingRect: gridItem.target.getBoundingClientRect(),
          // });
        });
      },
    );
    resizeObserver.observe(gridItemRef.current);
    return () => {
      resizeObserver.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleOnMouseDown = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      console.log("handleOnMouseDown");
    },
    [],
  );

  const handleOnMouseUp = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      console.log("handleOnMouseUp");
    },
    [],
  );

  const handleOnMouseMove = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      console.log("handleOnMouseMove");
    },
    [],
  );

  const hadndleOnMouseLeave = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      console.log("hadndleOnMouseLeave");
    },
    [],
  );

  return (
    <>
      <div
        ref={gridItemRef}
        data-grid-item-mutation={isGridItemMutating}
        key={`renderedItem-${gridItem.id}`}
        className="grid-item-box absolute bg-white box-border hover:cursor-grab active:cursor-grabbing"
        style={{
          width: gridItemPositions.width,
          height: gridItemPositions.height,
          left: gridItemPositions.left,
          top: gridItemPositions.top,
          backgroundColor,
          // resize: "both",
          overflow: "auto",
          opacity: hasError ? 0.3 : 0.5,
        }}
        onMouseUp={handleOnMouseUp}
        onMouseDown={handleOnMouseDown}
        onMouseMove={handleOnMouseMove}
        onMouseLeave={hadndleOnMouseLeave}
      ></div>
      <div
        ref={gridItemShadowRef}
        className="grid-item-shadow absolute opacity-0"
      ></div>
    </>
  );
};

export default GridItemBox;
