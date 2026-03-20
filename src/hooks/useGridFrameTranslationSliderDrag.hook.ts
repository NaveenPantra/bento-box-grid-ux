import React from "react";

import { DOM_IDS } from "@bento-box/constants/dom.constants";
import { useGridFrameTranslationContext } from "@bento-box/contexts/gridFrameTranslation.context";
import {
  GridFrameTranslation,
  GridFrameTranslationActionsEnum,
} from "@bento-box/reducer/gridFrameTranslation.reducer";
import { GridFrameTranslationSliderMouseMoveHandlerParams } from "@bento-box/utils/gridFrameTranslations.utils";

export type UseGridFrameTranslationSliderDragProps = {
  mouseMoveHandler: (
    props: GridFrameTranslationSliderMouseMoveHandlerParams,
  ) => Partial<GridFrameTranslation>;
};
const useTopSliderDrag = (
  sliderDomSelector: string,
  sliderContainerDomSelector: string,
  sliderLineDomSelector: string,
  mouseMoveHandler: UseGridFrameTranslationSliderDragProps["mouseMoveHandler"],
) => {
  const { gridFrameTranslationActionDispatcher } =
    useGridFrameTranslationContext();

  React.useEffect(() => {
    let slider = document.getElementById(sliderDomSelector);
    let sliderContainer = document.getElementById(sliderContainerDomSelector);
    let sliderLine = document.getElementById(sliderLineDomSelector);
    let gridFrameTranslateContainer = document.getElementById(
      DOM_IDS.GRID_FRAME_TRANSLATE_CONTAINER,
    );
    let gridContainerHolder = document.getElementById(
      DOM_IDS.GRID_CONTAINER_HOLDER,
    );

    const otherSliders = {
      topSlider: document.getElementById(DOM_IDS.GRID_TRANSLATE_TOP_SLIDER),
      leftSlider: document.getElementById(DOM_IDS.GRID_TRANSLATE_LEFT_SLIDER),
      maxHeightSlider: document.getElementById(DOM_IDS.GRID_MAX_HEIGHT_SLIDER),
      maxWidthSlider: document.getElementById(DOM_IDS.GRID_MAX_WIDTH_SLIDER),
    };

    const domSideEffectElements = {
      widthText: document.getElementById(DOM_IDS.GRID_FRAME_WIDTH_TEXT),
      heightText: document.getElementById(DOM_IDS.GRID_FRAME_HEIGHT_TEXT),
    };

    const nodesCleanUp = () => {
      console.log("CLEAN useTopSliderDrag");
      slider = null;
      sliderContainer = null;
      gridFrameTranslateContainer = null;
      gridContainerHolder = null;
      sliderLine = null;
      otherSliders.topSlider = null;
      otherSliders.leftSlider = null;
      otherSliders.maxHeightSlider = null;
      otherSliders.maxWidthSlider = null;
      domSideEffectElements.widthText = null;
      domSideEffectElements.heightText = null;
    };

    if (
      !slider ||
      !gridFrameTranslateContainer ||
      !gridContainerHolder ||
      !sliderContainer ||
      !sliderLine ||
      !otherSliders.topSlider ||
      !otherSliders.leftSlider ||
      !otherSliders.maxHeightSlider ||
      !otherSliders.maxWidthSlider
    ) {
      return nodesCleanUp();
    }

    let lastSlidingContext: Partial<GridFrameTranslation>;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const handleComplete = (event: MouseEvent) => {
      // if (sliderLine) sliderLine.style.opacity = "0";
      cleanUpListeners();
      if (lastSlidingContext) {
        gridFrameTranslationActionDispatcher({
          type: GridFrameTranslationActionsEnum.Set,
          payload: lastSlidingContext,
        });
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      requestAnimationFrame(() => {
        if (
          !slider ||
          !sliderLine ||
          !gridFrameTranslateContainer ||
          !sliderContainer ||
          !gridContainerHolder ||
          !otherSliders.topSlider ||
          !otherSliders.leftSlider ||
          !otherSliders.maxHeightSlider ||
          !otherSliders.maxWidthSlider
        )
          return;
        lastSlidingContext = mouseMoveHandler({
          event,
          elements: {
            slider: slider,
            sliderContainer: sliderContainer,
            sliderLine: sliderLine,
            gridFrameTranslateContainer: gridFrameTranslateContainer,
            gridContainerHolder: gridContainerHolder,
            // @ts-expect-error can be null but we are checking for it in the beginning of the function
            otherSliders,
          },
          domSideEffectElements,
          lastSlidingContext,
        });
      });
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (!slider) return;
      if (!gridContainerHolder) return;
      if (!sliderLine) return;

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleComplete);
      window.addEventListener("mouseleave", handleComplete);
      handleMouseMove(event);
    };

    slider.addEventListener("mousedown", handleMouseDown);

    const cleanUpListeners = () => {
      console.log("cleanUpListeners GridFrameTranslationsSlider");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleComplete);
      window.removeEventListener("mouseleave", handleComplete);
    };
    return () => {
      slider?.removeEventListener?.("mousedown", handleMouseDown);
      cleanUpListeners();
      nodesCleanUp();
    };
  }, [
    gridFrameTranslationActionDispatcher,
    mouseMoveHandler,
    sliderContainerDomSelector,
    sliderDomSelector,
    sliderLineDomSelector,
  ]);
};

export default useTopSliderDrag;
