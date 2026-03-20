import { GridFrameTranslation } from "@bento-box/reducer/gridFrameTranslation.reducer";

// using magic numbers for faster calculation instead of gettnig dom rects of sliders and grid container holder every time mouse moves
// also using requestAnimationFrame to avoid jank and make it smoother

export type GridFrameTranslationSliderMouseMoveHandlerParams = {
  event: MouseEvent;
  elements: {
    slider: HTMLElement;
    sliderContainer: HTMLElement;
    sliderLine: HTMLElement;
    gridFrameTranslateContainer: HTMLElement;
    gridContainerHolder: HTMLElement;
    otherSliders: {
      topSlider: HTMLElement;
      leftSlider: HTMLElement;
      maxHeightSlider: HTMLElement;
      maxWidthSlider: HTMLElement;
    };
  };
  domSideEffectElements: {
    widthText: HTMLElement | null;
    heightText: HTMLElement | null;
  };
  lastSlidingContext: Partial<GridFrameTranslation>;
};

export const gridFrameTopTranslationSliderMouseMoveHandler = (
  props: GridFrameTranslationSliderMouseMoveHandlerParams,
): Partial<GridFrameTranslation> => {
  const { event, elements, lastSlidingContext, domSideEffectElements } = props;

  const { pageY } = event;
  const {
    gridContainerHolder,
    gridFrameTranslateContainer,
    sliderContainer,
    otherSliders,
  } = elements;

  const gridContainerHolderDomRect =
    gridContainerHolder.getBoundingClientRect();

  const maxHeightSliderDomRect =
    otherSliders.maxHeightSlider.getBoundingClientRect();

  if (pageY <= gridContainerHolderDomRect.top + 40) return lastSlidingContext;
  if (pageY >= maxHeightSliderDomRect.top - 100) return lastSlidingContext;

  let top = Math.floor(pageY - gridContainerHolderDomRect.top - 40);
  top = Math.max(top, 0);

  const maxheight = Math.ceil(maxHeightSliderDomRect.top - pageY);

  requestAnimationFrame(() => {
    gridFrameTranslateContainer.style.setProperty("--ty", `${top}px`);
    gridFrameTranslateContainer.style.setProperty("--mh", `${maxheight}px`);

    //   gridFrameTranslateContainer.style.maxHeight = `${maxheight}px)`;
    sliderContainer.style.transform = `translateY(${top}px)`;

    if (domSideEffectElements?.heightText)
      domSideEffectElements.heightText.innerText = `${maxheight}px`;
  });
  return {
    top,
    height: Number(maxheight),
  };
};

export const gridFrameMaxHeightSliderMouseMoveHandler = (
  props: GridFrameTranslationSliderMouseMoveHandlerParams,
): Partial<GridFrameTranslation> => {
  const { event, elements, lastSlidingContext, domSideEffectElements } = props;

  const { pageY } = event;
  const {
    gridContainerHolder,
    gridFrameTranslateContainer,
    sliderContainer,
    otherSliders,
  } = elements;

  const gridContainerHolderDomRect =
    gridContainerHolder.getBoundingClientRect();

  const topSliderDomRect = otherSliders.topSlider.getBoundingClientRect();

  if (pageY <= topSliderDomRect.bottom + 100) return lastSlidingContext;

  const translateY = Math.round(
    Math.max(gridContainerHolderDomRect.bottom - pageY - 15, 0),
  );

  const topOfHeightSliderAfterTranslate = Math.min(
    pageY,
    gridContainerHolderDomRect.bottom - 20,
  );

  const maxHeight = Math.ceil(
    topOfHeightSliderAfterTranslate - topSliderDomRect.bottom + 5,
  );

  if (maxHeight < 100) return lastSlidingContext;

  //   let maxHeight = 100;
  //   let pageYInGridContainerHolder = pageY - gridContainerHolderDomRect.top;

  requestAnimationFrame(() => {
    sliderContainer.style.transform = `translateY(-${translateY}px)`;
    if (maxHeight >= 100) {
      gridFrameTranslateContainer.style.setProperty("--mh", `${maxHeight}px`);

      if (domSideEffectElements?.heightText)
        domSideEffectElements.heightText.innerText = `${maxHeight}px`;
    }
  });

  return {
    height: Number(maxHeight),
  };
};

export const gridFrameLeftTranslationSliderMouseMoveHandler = (
  props: GridFrameTranslationSliderMouseMoveHandlerParams,
): Partial<GridFrameTranslation> => {
  const { event, elements, lastSlidingContext, domSideEffectElements } = props;

  const { pageX } = event;
  const {
    gridContainerHolder,
    gridFrameTranslateContainer,
    sliderContainer,
    otherSliders,
  } = elements;

  const gridContainerHolderDomRect =
    gridContainerHolder.getBoundingClientRect();

  const maxWidthSliderDomRect =
    otherSliders.maxWidthSlider.getBoundingClientRect();

  if (pageX <= gridContainerHolderDomRect.left) return lastSlidingContext;
  if (pageX >= maxWidthSliderDomRect.left - 100) return lastSlidingContext;

  let left = Math.floor(pageX - gridContainerHolderDomRect.left - 15);
  left = Math.max(left, 0);

  const maxWidth = Math.ceil(maxWidthSliderDomRect.left - pageX);

  requestAnimationFrame(() => {
    gridFrameTranslateContainer.style.setProperty("--tx", `${left}px`);
    gridFrameTranslateContainer.style.setProperty("--mw", `${maxWidth}px`);
    sliderContainer.style.transform = `translateX(-${left}px)`;
    if (domSideEffectElements?.widthText)
      domSideEffectElements.widthText.innerText = `${maxWidth}px`;
  });
  return {
    left,
    width: Number(maxWidth),
  };
};

export const gridFrameMaxWidthSliderMouseMoveHandler = (
  props: GridFrameTranslationSliderMouseMoveHandlerParams,
): Partial<GridFrameTranslation> => {
  const { event, elements, lastSlidingContext, domSideEffectElements } = props;

  const { pageX } = event;
  const {
    gridContainerHolder,
    gridFrameTranslateContainer,
    sliderContainer,
    otherSliders,
  } = elements;

  const gridContainerHolderDomRect =
    gridContainerHolder.getBoundingClientRect();

  const leftSliderDomRect = otherSliders.leftSlider.getBoundingClientRect();

  if (pageX <= leftSliderDomRect.right + 100) return lastSlidingContext;

  const translateX = Math.round(
    Math.max(gridContainerHolderDomRect.right - pageX - 15, 0),
  );

  const leftOfWidthSliderAfterTranslate = Math.min(
    pageX,
    gridContainerHolderDomRect.right - 20,
  );

  const maxWidth = Math.ceil(
    leftOfWidthSliderAfterTranslate - leftSliderDomRect.right + 5,
  );

  if (maxWidth < 100) return lastSlidingContext;

  requestAnimationFrame(() => {
    sliderContainer.style.transform = `translateX(${translateX}px)`;
    if (maxWidth >= 100) {
      gridFrameTranslateContainer.style.setProperty("--mw", `${maxWidth}px`);
      if (domSideEffectElements?.widthText)
        domSideEffectElements.widthText.innerText = `${maxWidth}px`;
    }
  });

  return {
    width: Number(maxWidth),
  };
};
