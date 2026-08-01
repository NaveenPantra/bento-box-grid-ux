"use client";

import React from "react";

// @ts-ignore
import "./gridRenderer.styles.css";

import GridItemBox from "@bento-box/components/GridRenderer/GridItem/gridItemBox.component";
import { useDebouncedGridStateContexts } from "@bento-box/hooks/useDebouncedGridStateContexts.hook";
import { DOM_IDS, Z_INDEXES } from "@bento-box/constants/dom.constants";
import { GridStateDownloader } from "../GridStateDownloader/gridStateDownloader.component";
import { GridPreviewLink } from "../GridPreviewLink/gridPreviewLink.component";
import DeviceFrameRenderer from "../DeviceFrameRenderer/deviceFrameRenderer.component";
import GridRenderStartPointSliders from "../GridRenderTopAndLeftPointSliders/gridRenderTopPointSlider.component";
import GridDevicesSelectors from "../GridDevicesSelecotrs/gridDevicesSelectors.component";
import { useDebouncedGeneralGridVisualOptionsContext } from "@bento-box/hooks/useDebouncedGeneralGridVisualOptionsContext.hook";
import { useDebouncedGridFrameTranslationContext } from "@bento-box/hooks/useDebouncedGridFrameTrnslationContext.hook";
import { GridFrameTranslationActionsEnum } from "@bento-box/reducer/gridFrameTranslation.reducer";
import GridConfigPrefixes from "../GridConfigPrefixes/GridConfigPrefixes.component";

export type GridRendererProps = {
  children?: React.ReactNode;
};
const GridRenderer: React.FC<GridRendererProps> = () => {
  const {
    gridConfig: { gridConfig },
    gridItems: {
      gridItemsState: { gridItems },
    },
    gridValidationResult,
  } = useDebouncedGridStateContexts(300);

  const { generalGridVisualOptionsState } =
    useDebouncedGeneralGridVisualOptionsContext(300);
  const { gridFrameTranslationActionDispatcher } =
    useDebouncedGridFrameTranslationContext(300);

  React.useEffect(() => {
    if (generalGridVisualOptionsState.showRulers) {
      gridFrameTranslationActionDispatcher({
        type: GridFrameTranslationActionsEnum.Set,
        payload: { left: 0, top: 0, height: "100%", width: "100%" },
      });
    }
  }, [
    generalGridVisualOptionsState.showRulers,
    gridFrameTranslationActionDispatcher,
  ]);

  return (
    // find out why only grid => mdn
    <fieldset
      id={DOM_IDS.GRID_CONTAINER_HOLDER}
      className="grid p-[20px] flex-1 border border-gray-50 h-full w-full relative"
    >
      <legend className="z-1 flex">
        <div className="px-1 bg-white text-background flex gap-2 items-center justify-center">
          <span className="font-semibold">Grid</span>
          <div className="flex items-center justify-center">
            <GridStateDownloader />
            <GridPreviewLink />
            <GridDevicesSelectors />
          </div>
          <div className="border-l-4 border-black px-1 h-full">
            <GridConfigPrefixes />
          </div>
        </div>
      </legend>

      <DeviceFrameRenderer>
        <section
          id={DOM_IDS.GRID_CONTAINER}
          className="grid-renderer-container overflow-scroll relative"
        >
          {gridValidationResult.adjMatrix.map((row, rowIndex) => {
            return (
              <div key={rowIndex} className="flex w-max">
                {row.map((col, colIndex) => {
                  const hasError =
                    gridValidationResult.adjMatrix?.[rowIndex]?.[colIndex]
                      ?.items?.length <= 1;

                  const inRegion =
                    gridValidationResult.adjMatrix?.[rowIndex]?.[colIndex]
                      ?.items?.length >= 1;

                  return (
                    <div
                      key={col.id}
                      style={{
                        width: gridConfig.cellWidth,
                        height: gridConfig.cellHeight,
                        marginRight:
                          colIndex === row.length - 1 ? 0 : gridConfig.colGap,
                        marginBottom:
                          rowIndex === gridValidationResult.adjMatrix.length - 1
                            ? 0
                            : gridConfig.rowGap,
                        backgroundColor: hasError ? "transparent" : "red",
                        // animation: hasError ? "none" : "var(--animate-pulse)",
                        // borderColor: inRegion ? "transparent" : "white",
                        zIndex: hasError
                          ? "unset"
                          : Z_INDEXES.ERROR_CELL_OVERLAY,
                      }}
                      className="border border-white rounded-none flex items-center justify-center box-border pointer-events-none"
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
            const hasError = gridValidationResult.conflictingCellIds.has(
              gridItem.id,
            );
            return (
              <GridItemBox
                key={`renderedItem-${gridItem.id}`}
                gridItem={gridItem}
                gridConfig={gridConfig}
                hasError={hasError}
              />
            );
          })}
        </section>
      </DeviceFrameRenderer>

      {generalGridVisualOptionsState.showRulers && (
        <GridRenderStartPointSliders />
      )}
    </fieldset>
  );
};

export default GridRenderer;
