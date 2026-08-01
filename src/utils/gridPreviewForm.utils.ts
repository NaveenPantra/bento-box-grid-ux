import {
  MIN_FRAME_HEIGHT,
  MIN_FRAME_WIDTH,
} from "@bento-box/constants/gridPreviewForm.constants";
import { parseAndValidateGridState } from "@bento-box/utils/gridState.utils";

export const validateGridPreviewForm = (
  frameWidth: number,
  frameHeight: number,
  gridConfigText: string,
): string | null => {
  if (frameWidth < MIN_FRAME_WIDTH) {
    return `Frame width must be at least ${MIN_FRAME_WIDTH}px`;
  }
  if (frameHeight < MIN_FRAME_HEIGHT) {
    return `Frame height must be at least ${MIN_FRAME_HEIGHT}px`;
  }
  const result = parseAndValidateGridState(gridConfigText);
  if (!result.isValid) {
    return result.error;
  }
  return null;
};
