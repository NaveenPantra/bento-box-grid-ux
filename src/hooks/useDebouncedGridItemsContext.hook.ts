import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue.hook";
import { useGridItemsContext } from "@bento-box/contexts/gridItems.context";

export const useDebouncedGridItemsContext = (delay = 300) => {
  const gridItems = useGridItemsContext();

  return useDebouncedValue(gridItems, delay);
};
