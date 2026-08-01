"use client";
import React from "react";

import "./gridFrameTranslations.styles.css";

import { DOM_IDS } from "@bento-box/constants/dom.constants";
import useTopSliderDrag from "@bento-box/hooks/useGridFrameTranslationSliderDrag.hook";
import {
  gridFrameLeftTranslationSliderMouseMoveHandler,
  gridFrameMaxHeightSliderMouseMoveHandler,
  gridFrameMaxWidthSliderMouseMoveHandler,
  gridFrameTopTranslationSliderMouseMoveHandler,
} from "@bento-box/utils/gridFrameTranslations.utils";

export type GridRenderStartPointSlidersProps = {
  children?: React.ReactNode;
};
const GridRenderStartPointSliders: React.FC<
  GridRenderStartPointSlidersProps
> = () => {
  useTopSliderDrag(
    DOM_IDS.GRID_TRANSLATE_TOP_SLIDER,
    DOM_IDS.GRID_TRANSLATE_TOP_SLIDER_CONTAINER,
    DOM_IDS.GRID_TRANSLATE_TOP_SLIDER_LINE,
    gridFrameTopTranslationSliderMouseMoveHandler,
  );

  useTopSliderDrag(
    DOM_IDS.GRID_MAX_HEIGHT_SLIDER,
    DOM_IDS.GRID_MAX_HEIGHT_SLIDER_CONTAINER,
    DOM_IDS.GRID_MAX_HEIGHT_SLIDER_LINE,
    gridFrameMaxHeightSliderMouseMoveHandler,
  );

  useTopSliderDrag(
    DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER,
    DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER_CONTAINER,
    DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER_LINE,
    gridFrameLeftTranslationSliderMouseMoveHandler,
  );

  useTopSliderDrag(
    DOM_IDS.GRID_MAX_WIDTH_SLIDER,
    DOM_IDS.GRID_MAX_WIDTH_SLIDER_CONTAINER,
    DOM_IDS.GRID_MAX_WIDTH_SLIDER_LINE,
    gridFrameMaxWidthSliderMouseMoveHandler,
  );

  return (
    <>
      <div
        id={DOM_IDS.GRID_TRANSLATE_TOP_SLIDER_CONTAINER}
        className="absolute top-0 left-0 w-full pointer-events-none"
      >
        <button
          id={DOM_IDS.GRID_TRANSLATE_TOP_SLIDER}
          className="frame-translation-slider-button pointer-events-auto relative -left-5 cursor-grab active:cursor-grabbing flex text-3xl"
        >
          {/* @ts-expect-error custom element */}
          <ion-icon name="caret-forward-outline"></ion-icon>
        </button>
        <div
          id={DOM_IDS.GRID_TRANSLATE_TOP_SLIDER_LINE}
          className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-white pointer-events-none transition-opacity duration-300"
        ></div>
      </div>

      <div
        id={DOM_IDS.GRID_MAX_HEIGHT_SLIDER_CONTAINER}
        className="absolute bottom-0 left-0 w-full pointer-events-none"
      >
        <button
          id={DOM_IDS.GRID_MAX_HEIGHT_SLIDER}
          className="frame-translation-slider-button pointer-events-auto relative -left-5 cursor-grab active:cursor-grabbing flex text-3xl"
        >
          {/* @ts-expect-error custom element */}
          <ion-icon
            name="caret-forward-outline"
            className="pointer-events-none"
          ></ion-icon>
        </button>
        <div
          id={DOM_IDS.GRID_MAX_HEIGHT_SLIDER_LINE}
          className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-white pointer-events-none transition-opacity duration-300"
        ></div>
      </div>

      <div
        id={DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER_CONTAINER}
        className="absolute bottom-0 left-0 h-full rotate-180 pointer-events-none"
      >
        <button
          id={DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER}
          className="frame-translation-slider-button pointer-events-auto relative -top-5 cursor-grab active:cursor-grabbing flex text-3xl rotate-90"
        >
          {/* @ts-expect-error custom element */}
          <ion-icon
            name="caret-forward-outline"
            className="pointer-events-none"
          ></ion-icon>
        </button>
        <div
          id={DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER_LINE}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[calc(100%+12px)] bg-white pointer-events-none"
        ></div>
      </div>

      <div
        id={DOM_IDS.GRID_MAX_WIDTH_SLIDER_CONTAINER}
        className="absolute bottom-0 right-0 h-full rotate-180 pointer-events-none"
      >
        <button
          id={DOM_IDS.GRID_MAX_WIDTH_SLIDER}
          className="frame-translation-slider-button pointer-events-auto relative -top-5 cursor-grab active:cursor-grabbing flex text-3xl rotate-90"
        >
          {/* @ts-expect-error custom element */}
          <ion-icon
            name="caret-forward-outline"
            className="pointer-events-none"
          ></ion-icon>
        </button>
        <div
          id={DOM_IDS.GRID_MAX_WIDTH_SLIDER_LINE}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[calc(100%+12px)] bg-white pointer-events-none"
        ></div>
      </div>
    </>
  );
};

export default GridRenderStartPointSliders;
