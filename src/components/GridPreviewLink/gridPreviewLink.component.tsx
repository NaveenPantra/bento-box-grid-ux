"use client";

import React from "react";
import Link from "next/link";
import { useDebouncedGridStateContexts } from "@bento-box/hooks/useDebouncedGridStateContexts.hook";
import { GRID_PREVIEW_FORM_LOCAL_STORAGE_KEY } from "@bento-box/constants/gridPreviewForm.constants";
import { GridPreviewFormState } from "@bento-box/types/gridPreviewForm.types";

export const GridPreviewLink: React.FC = () => {
  const {
    gridConfig: { gridConfig },
    gridItems: {
      gridItemsState: { gridItems },
    },
  } = useDebouncedGridStateContexts(500);

  const handleSaveToLocalStorage = React.useCallback(() => {
    const isCellWidthReferenced =
      gridConfig?.cellWidthAsReference ||
      gridConfig?.cellWidthPercentageWithFrameAndCols;
    const isCellHeightReferenced =
      gridConfig?.cellHeightAsReference ||
      gridConfig?.cellHeightPercentageWithFrameAndRows;

    const frameWidth = isCellWidthReferenced ? gridConfig?.frameWidth || 0 : 0;
    const frameHeight = isCellHeightReferenced
      ? gridConfig?.frameHeight || 0
      : 0;

    const previewFormState: GridPreviewFormState = {
      frameWidth,
      frameHeight,
      gridConfigText: JSON.stringify(
        {
          grid: {
            gridConfig,
            gridItems,
          },
        },
        null,
        2,
      ),
      error: null,
    };

    try {
      localStorage.setItem(
        GRID_PREVIEW_FORM_LOCAL_STORAGE_KEY,
        JSON.stringify(previewFormState),
      );
    } catch (e) {
      console.error(
        "Failed to save grid preview form state to localStorage",
        e,
      );
    }
  }, [gridConfig, gridItems]);

  return (
    <Link
      href="/preview"
      target="__blank"
      className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
      title="Open Preview"
      onClick={handleSaveToLocalStorage}
    >
      {/* @ts-ignore */}
      <ion-icon name="eye-outline"></ion-icon>
    </Link>
  );
};
