import React from "react";

import { useDebouncedValue } from "./useDebouncedValue.hook";
import { useGridFrameTranslationContext } from "@bento-box/contexts/gridFrameTranslation.context";

export const useDebouncedGridFrameTranslationContext = (delay = 300) => {
  const { gridFrameTranslationState, gridFrameTranslationActionDispatcher } =
    useGridFrameTranslationContext();

  return useDebouncedValue(
    React.useMemo(
      () => ({
        gridFrameTranslationState,
        gridFrameTranslationActionDispatcher,
      }),
      [gridFrameTranslationActionDispatcher, gridFrameTranslationState],
    ),
    delay,
  );
};
