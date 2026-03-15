import React from "react";

import {
  GridItemsActions,
  GridItemsReducerState,
  initialGridItemsReducerState,
  useGridItemsReducer,
} from "@bento-box/reducer/gridItems.reducer";

export type GridItemsContextType = {
  gridItemsState: GridItemsReducerState;
  gridItemsActionDispatcher: React.ActionDispatch<[action: GridItemsActions]>;
};

export const GridItemsContext = React.createContext<GridItemsContextType>({
  gridItemsState: initialGridItemsReducerState,
  gridItemsActionDispatcher: () => {},
});

export const GridItemsContextprovider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [gridItemsState, gridItemsActionDispatcher] = useGridItemsReducer();
  return (
    <GridItemsContext.Provider
      value={{ gridItemsState, gridItemsActionDispatcher }}
    >
      {children}
    </GridItemsContext.Provider>
  );
};

export const useGridItemsContext = () => React.useContext(GridItemsContext);

export default GridItemsContext;
