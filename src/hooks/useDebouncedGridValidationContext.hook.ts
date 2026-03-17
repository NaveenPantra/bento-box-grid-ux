import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue.hook";
import { useGridValidationContext } from "@bento-box/contexts/gridValidation.context";

export const useDebouncedGridValidationContext = (delay = 300) => {
  const gridValidationResult = useGridValidationContext();

  return useDebouncedValue(gridValidationResult, delay);
};
