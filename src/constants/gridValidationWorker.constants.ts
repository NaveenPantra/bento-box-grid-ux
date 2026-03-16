import { GridValidationWorkerResult } from "@bento-box/types/gridValidationWorker.types";

export const initialGridValidationContext: GridValidationWorkerResult = {
  adjMatrix: [],
  conflictingCells: [],
  conflictingCellIds: new Set(),
  conflictingRegionsStartingCell: [],
};
