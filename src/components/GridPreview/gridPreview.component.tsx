"use client";

import React from "react";
import { useDebouncedGridPreviewFormContext } from "@bento-box/hooks/useDebouncedGridPreviewFormContext.hook";
import GridPreviewRenderer from "./gridPreviewRenderer.component";

const GridPreview: React.FC = () => {
  const { gridPreviewFormState } = useDebouncedGridPreviewFormContext(300);

  return (
    <fieldset className="border border-gray-50 p-5 flex flex-col w-full h-full min-h-0 min-w-0 overflow-hidden">
      <legend className="px-1 bg-white text-background font-semibold flex items-center">
        <p className="border-r border-gray-300 pr-2">Preview</p>
        <div className="bg-white p-1 px-2 flex gap-1.5 text-xs text-background font-normal">
          <p>
            Width:{" "}
            <span className="font-semibold">
              {gridPreviewFormState.frameWidth}px
            </span>
          </p>
          <p>
            Height:{" "}
            <span className="font-semibold">
              {gridPreviewFormState.frameHeight}px
            </span>
          </p>
        </div>
      </legend>

      <section className="flex-1 overflow-auto relative w-full h-full min-h-0 min-w-0">
        <GridPreviewRenderer />
      </section>
    </fieldset>
  );
};

export default GridPreview;
