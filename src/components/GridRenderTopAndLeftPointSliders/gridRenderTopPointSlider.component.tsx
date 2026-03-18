import { DOM_IDS } from "@bento-box/constants/dom.constants";
import React from "react";

export type GridRenderStartPointSlidersProps = {
  children?: React.ReactNode;
};
const GridRenderStartPointSliders: React.FC<
  GridRenderStartPointSlidersProps
> = () => {
  return (
    <>
      <div
        id={DOM_IDS.GRID_TRANSLATE_Y_SLIDER}
        className="absolute top-0 left-0 w-full pointer-events-none"
      >
        <button className="pointer-events-auto cursor-grab active:cursor-grabbing flex text-3xl -translate-x-1/2">
          {/* @ts-expect-error custom element */}
          <ion-icon name="caret-forward-outline"></ion-icon>
        </button>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-white pointer-events-none"></div>
      </div>
    </>
  );
};

export default GridRenderStartPointSliders;
