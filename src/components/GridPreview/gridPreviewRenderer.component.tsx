import React from "react";

import { useDebouncedGridPreviewFormContext } from "@bento-box/hooks/useDebouncedGridPreviewFormContext.hook";
import { parseAndValidateGridState } from "@bento-box/utils/gridState.utils";
import { calculateCellDimensions } from "@bento-box/utils/gridConfig.utils";

const GridPreviewRenderer: React.FC = () => {
  const { gridPreviewFormState } = useDebouncedGridPreviewFormContext(300);

  const { frameHeight, frameWidth, error, gridConfigText } =
    gridPreviewFormState;

  const gridState = React.useMemo(() => {
    if (error) return null;
    const { isValid, gridState } = parseAndValidateGridState(gridConfigText);
    return isValid ? gridState : null;
  }, [gridConfigText, error]);

  const { gridConfig, gridItems } = gridState?.grid || {};

  const { colWidth, rowHeight } = React.useMemo(() => {
    return calculateCellDimensions(gridConfig, frameWidth, frameHeight);
  }, [gridConfig, frameHeight, frameWidth]);

  if (error || !gridState || !gridConfig || !gridItems) return null;

  return (
    <div
      className="relative border border-gray-300 margin-auto overflow-scroll box-content"
      style={{
        width: frameWidth,
        height: frameHeight || "auto",
        display: "grid",
        gridTemplateColumns: `repeat(${gridConfig.cols}, ${colWidth}px)`,
        gridTemplateRows: `repeat(${gridConfig.rows}, ${rowHeight}px)`,
        gap: `${gridConfig.rowGap}px ${gridConfig.colGap}px`,
      }}
    >
      {gridItems.map((gridItem) => {
        const { row, col, rowSpan, colSpan } = gridItem;
        return (
          <div
            key={gridItem.id}
            style={{
              gridRow: `${row + 1} / span ${rowSpan}`,
              gridColumn: `${col + 1} / span ${colSpan}`,
              backgroundColor: gridItem.color,
            }}
          ></div>
        );
      })}
    </div>
  );
};

export default GridPreviewRenderer;
