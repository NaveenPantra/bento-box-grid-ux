"use clieent";
import React from "react";

import { useDebouncedValue } from "@bento-box/hooks/useDebouncedValue";
import { useGridItemsContext } from "@bento-box/contexts/gridItems.context";
import { useGridConfigContext } from "@bento-box/contexts/gridConfig.context";
import {
  GridValidationWorkerResult,
  GridValidationWorkerAction,
  GridValidationWorkerActionTypesEnum,
} from "@bento-box/types/gridValidationWorker.types";
import { initialGridValidationContext } from "@bento-box/constants/gridValidationWorker.constants";
import { QueryableWorker } from "@bento-box/utils/workers";

export const useGridValidationWorker = () => {
  const [worker, setWorker] = React.useState<QueryableWorker<
    GridValidationWorkerActionTypesEnum,
    GridValidationWorkerAction
  > | null>(null);
  const [validationResult, setValidationResult] =
    React.useState<GridValidationWorkerResult>(initialGridValidationContext);
  const { gridConfig } = useGridConfigContext();
  const {
    gridItemsState: { gridItems },
  } = useGridItemsContext();

  const debouncedGridConfig = useDebouncedValue(gridConfig, 500);
  const debouncedGridItemsState = useDebouncedValue(gridItems, 500);

  React.useEffect(() => {
    const worker = new QueryableWorker<
      GridValidationWorkerActionTypesEnum,
      GridValidationWorkerAction
    >(
      new Worker(
        new URL("../workers/gridValidation.worker.ts", import.meta.url),
      ),
    );
    setWorker(worker);
    return () => {
      worker.terminate();
    };
  }, []);

  React.useEffect(() => {
    if (!worker) return;
    const validationAction: GridValidationWorkerAction = {
      type: GridValidationWorkerActionTypesEnum.Validate,
      payload: {
        gridConfig: debouncedGridConfig,
        gridItems: debouncedGridItemsState,
      },
    };
    worker.postMessage(validationAction);
  }, [worker, debouncedGridConfig, debouncedGridItemsState]);

  React.useEffect(() => {
    if (!worker) return;
    const handleValidationResult = (
      event: MessageEvent<GridValidationWorkerAction>,
    ) => {
      if (
        event.data.type !== GridValidationWorkerActionTypesEnum.ValidationResult
      )
        return;
      setValidationResult(event.data.payload);
    };
    worker.addEventListener(
      GridValidationWorkerActionTypesEnum.ValidationResult,
      handleValidationResult,
    );
    return () => {
      worker.removeEventListener(
        GridValidationWorkerActionTypesEnum.ValidationResult,
        handleValidationResult,
      );
    };
  }, [worker]);

  return validationResult;
};
