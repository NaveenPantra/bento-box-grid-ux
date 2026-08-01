import React from "react";
import { GridPreviewFormState } from "@bento-box/types/gridPreviewForm.types";
import { INITIAL_GRID_PREVIEW_FORM_STATE } from "@bento-box/constants/gridPreviewForm.constants";
import {
  GridPreviewFormActions,
  useGridPreviewFormReducer,
} from "@bento-box/reducer/gridPreviewForm.reducer";
import { useGridPreviewFormLocalStorageSync } from "@bento-box/hooks/useGridPreviewFormLocalStorageSync.hook";

export type GridPreviewFormContextType = {
  gridPreviewFormState: GridPreviewFormState;
  gridPreviewFormActionDispatcher: React.ActionDispatch<
    [action: GridPreviewFormActions]
  >;
};

const GridPreviewFormContext = React.createContext<GridPreviewFormContextType>({
  gridPreviewFormState: INITIAL_GRID_PREVIEW_FORM_STATE,
  gridPreviewFormActionDispatcher: () => {},
});

export const GridPreviewFormContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [gridPreviewFormState, gridPreviewFormActionDispatcher] =
    useGridPreviewFormReducer();

  useGridPreviewFormLocalStorageSync(
    gridPreviewFormState,
    gridPreviewFormActionDispatcher,
  );

  return (
    <GridPreviewFormContext.Provider
      value={{
        gridPreviewFormState,
        gridPreviewFormActionDispatcher,
      }}
    >
      {children}
    </GridPreviewFormContext.Provider>
  );
};

export const useGridPreviewFormContext = () =>
  React.useContext(GridPreviewFormContext);

export default GridPreviewFormContext;
