import React from "react";

import {
  GeneralGridVisualOptions,
  GeneralGridVisualOptionsActions,
  initialGeneralGridVisualOptions,
  useGeneralGridVisualOptionsReducer,
} from "@bento-box/reducer/generalGridVisualOptions.reducer";

export type GeneralGridVisualOptionsContextType = {
  generalGridVisualOptionsState: GeneralGridVisualOptions;
  generalGridVisualOptionsDispatcher: React.ActionDispatch<
    [action: GeneralGridVisualOptionsActions]
  >;
};

export const GeneralGridVisualOptionsContext =
  React.createContext<GeneralGridVisualOptionsContextType>({
    generalGridVisualOptionsState: initialGeneralGridVisualOptions,
    generalGridVisualOptionsDispatcher: () => {},
  });

export type GeneralGridVisualOptionsContextProviderProps = {
  children: React.ReactNode;
};

export const GeneralGridVisualOptionsContextProvider: React.FC<
  GeneralGridVisualOptionsContextProviderProps
> = ({ children }) => {
  const [generalGridVisualOptionsState, generalGridVisualOptionsDispatcher] =
    useGeneralGridVisualOptionsReducer();
  return (
    <GeneralGridVisualOptionsContext.Provider
      value={{
        generalGridVisualOptionsState,
        generalGridVisualOptionsDispatcher,
      }}
    >
      {children}
    </GeneralGridVisualOptionsContext.Provider>
  );
};

export const useGeneralGridVisualOptionsContext = () => {
  const context = React.useContext(GeneralGridVisualOptionsContext);
  if (!context) {
    throw new Error(
      "useGeneralGridVisualOptionsContext must be used within GeneralGridVisualOptionsContextProvider",
    );
  }
  return context;
};

export default GeneralGridVisualOptionsContext;
