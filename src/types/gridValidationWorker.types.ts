import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { GridItem } from "@bento-box/reducer/gridItems.reducer";

export enum GridValidationWorkerActionTypesEnum {
  Validate = "VALIDATE",
  ValidationResult = "VALIDATION_RESULT",
}

export interface GridValidationWorkerValidateAction {
  type: GridValidationWorkerActionTypesEnum.Validate;
  payload: {
    gridConfig: GridConfig;
    gridItems: GridItem[];
  };
}

export type GridValidationAdjMatrix = {
  id: string;
  items: string[];
}[][];

export interface GridValidationWorkerResult {
  adjMatrix: GridValidationAdjMatrix;
  conflictingCells: [number, number][];
  conflictingCellIds: Set<string>;
  conflictingRegionsStartingCell: [number, number][];
}

export interface GridValidationWorkerResultAction {
  type: GridValidationWorkerActionTypesEnum.ValidationResult;
  payload: GridValidationWorkerResult;
}

export type GridValidationWorkerAction =
  | GridValidationWorkerValidateAction
  | GridValidationWorkerResultAction;
