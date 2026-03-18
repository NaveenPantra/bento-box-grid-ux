import { DOM_IDS } from "@bento-box/constants/dom.constants";
import React from "react";

const useTopSliderDrag = () => {
  React.useEffect(() => {
    const translateYSlider = document.getElementById(
      DOM_IDS.GRID_TRANSLATE_Y_SLIDER,
    );

    const handleMouseDown = (e: MouseEvent) => {};
  }, []);
};

export default useTopSliderDrag;
