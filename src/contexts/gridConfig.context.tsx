import React from "react";

import {
  GridConfigState,
  SetGridConfigAction,
  useGridConfigReducer,
  initialGridConfigState,
} from "@bento-box/reducer/gridConfig.reducer";

export type GridConfigContextType = {
  gridConfig: GridConfigState;
  gridConfigActionDispatcher: React.ActionDispatch<
    [action: SetGridConfigAction]
  >;
};

const GridConfigContext = React.createContext<GridConfigContextType>({
  gridConfig: initialGridConfigState,
  gridConfigActionDispatcher: () => {},
});

export const GridConfigContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [gridConfig, getConfigActionDispatcher] = useGridConfigReducer();

  return (
    <GridConfigContext.Provider
      value={{
        gridConfig,
        gridConfigActionDispatcher: getConfigActionDispatcher,
      }}
    >
      {children}
    </GridConfigContext.Provider>
  );
};

export const useGridConfigContext = () => React.useContext(GridConfigContext);

export default GridConfigContext;
