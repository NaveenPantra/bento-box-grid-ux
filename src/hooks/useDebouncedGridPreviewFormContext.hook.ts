import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue.hook";
import { useGridPreviewFormContext } from "@bento-box/contexts/gridPreviewForm.context";

export const useDebouncedGridPreviewFormContext = (delay = 300) => {
  const context = useGridPreviewFormContext();

  return useDebouncedValue(context, delay);
};
