import React from "react";

import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue.hook";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";
import { useGridItemsContext } from "@bento-box/contexts/gridItems.context";
import { useGridValidationContext } from "@bento-box/contexts/gridValidation.context";

export const useDebouncedGridStateContexts = (delay = 300) => {
  const gridConfig = useGridConfigContext();
  const gridItems = useGridItemsContext();
  const gridValidationResult = useGridValidationContext();
  const gridState = React.useMemo(
    () => ({
      gridConfig,
      gridItems,
      gridValidationResult,
    }),
    [gridConfig, gridItems, gridValidationResult],
  );

  return useDebouncedValue(gridState, delay);
};
