import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue.hook";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";

export const useDebouncedGridConfigContext = (delay = 300) => {
  const gridConfig = useGridConfigContext();

  return useDebouncedValue(gridConfig, delay);
};
