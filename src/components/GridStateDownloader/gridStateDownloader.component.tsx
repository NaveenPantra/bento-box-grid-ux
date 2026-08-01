"use client";

import React from "react";

import { useDebouncedGridStateContexts } from "@bento-box/hooks/useDebouncedGridStateContexts.hook";
import { GridState } from "@bento-box/types/gridState.types";

export type GridStateDownloaderProps = {
  children?: React.ReactNode;
};
export const GridStateDownloader = () => {
  const {
    gridConfig: { gridConfig },
    gridItems: {
      gridItemsState: { gridItems },
    },
  } = useDebouncedGridStateContexts(500);

  const handleCopyToClipboard = React.useCallback(() => {
    // const contentType = "application/json";
    const data: GridState = {
      grid: {
        gridConfig,
        gridItems,
      },
    };
    const clipboardData = {
      "text/plain": JSON.stringify(data, null, 2),
    };
    navigator.clipboard.write([new ClipboardItem(clipboardData)]);
  }, [gridItems, gridConfig]);

  return (
    <button
      className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
      title="Copy state to clipboard"
      onClick={handleCopyToClipboard}
    >
      {/*@ts-expect-error custom element*/}
      <ion-icon name="code-download-outline"></ion-icon>
    </button>
  );
};
