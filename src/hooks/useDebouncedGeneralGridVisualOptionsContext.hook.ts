import React from "react";

import { useDebouncedValue } from "./useDebouncedValue.hook";
import { useGeneralGridVisualOptionsContext } from "@bento-box/contexts/generalGridVisualOptions.context";

export const useDebouncedGeneralGridVisualOptionsContext = (delay = 300) => {
  const { generalGridVisualOptionsState, generalGridVisualOptionsDispatcher } =
    useGeneralGridVisualOptionsContext();

  return useDebouncedValue(
    React.useMemo(
      () => ({
        generalGridVisualOptionsState,
        generalGridVisualOptionsDispatcher,
      }),
      [generalGridVisualOptionsDispatcher, generalGridVisualOptionsState],
    ),
    delay,
  );
};
