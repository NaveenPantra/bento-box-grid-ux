import React from "react";

import {
    GridFrameTranslation,
    GridFrameTranslationActions,
    initialGridTranslation,
    useGridTranslationReducer,
} from '@bento-box/reducer/gridFrameTranslation.reducer';

export type GridFrameTranslationContextType = {
    gridFrameTranslationState: GridFrameTranslation;
    gridFrameTranslationActionDispatcher: React.ActionDispatch<[action: GridFrameTranslationActions]>;
};

export const GridFrameTranslationContext = React.createContext<GridFrameTranslationContextType>({
    gridFrameTranslationState: initialGridTranslation,
    gridFrameTranslationActionDispatcher: () => {},
});


export type GridFrameTranslationContextProviderProps = {
    children: React.ReactNode;
};
export const GridFrameTranslationContextProvider: React.FC<GridFrameTranslationContextProviderProps> = ({
    children,
}) => {
    const [gridFrameTranslationState, gridFrameTranslationActionDispatcher] =
        useGridTranslationReducer();
    return (
        <GridFrameTranslationContext.Provider
            value={{ gridFrameTranslationState, gridFrameTranslationActionDispatcher }}
        >
            {children}
        </GridFrameTranslationContext.Provider>
    );
};

export const useGridFrameTranslationContext = () => {
    const context = React.useContext(GridFrameTranslationContext);
    if (!context) {
        throw new Error('useGridFrameTranslationContext must be used within GridFrameTranslationContextProvider');
    }
    return context;
};

export default GridFrameTranslationContext;