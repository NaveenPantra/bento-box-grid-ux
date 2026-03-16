import React from "react";

import { GridValidationWorkerResult } from "@bento-box/types/gridValidationWorker.types";
import { initialGridValidationContext } from "@bento-box/constants/gridValidationWorker.constants";
import { useGridValidationWorker } from "@bento-box/hooks/useGridValidationWorker.hook";

export type GridValidationContextType = GridValidationWorkerResult;

export const GridValidationContext =
  React.createContext<GridValidationContextType>(initialGridValidationContext);

export const GridValidationProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const validationResult = useGridValidationWorker();
  return (
    <GridValidationContext.Provider value={validationResult}>
      {children}
    </GridValidationContext.Provider>
  );
};

export const useGridValidationContext = (): GridValidationContextType =>
  React.useContext(GridValidationContext);
