import React from "react";

export type GridItem = {
  id: string;
  color: string;
  name: string;
  row: number;
  col: number;
  rowSpan: number;
  colSpan: number;
};

export enum GridItemFieldNames {
  Name = "name",
  Row = "row",
  Col = "col",
  RowSpan = "rowSpan",
  ColSpan = "colSpan",
  Color = "color",
}

export enum GridItemErrorType {
  ConflictingZone = "CONFLICTING_ZONE",
  InvalidPosition = "INVALID_POSITION",
  OutOfBounds = "OUT_OF_BOUNDS",
}

// contemplating b/w list of id and map to grid item
// for better render pref but this will do for now - POC
export type GridItemsReducerState = {
  gridItems: GridItem[];
};

export enum GridItemActionTypesEnum {
  Insert = "INSERT",
  Delete = "DELETE",
  Update = "UPDATE",
}

export type GridItemInsertAction = {
  type: GridItemActionTypesEnum.Insert;
  payload: {
    data: GridItem;
  };
};

export type GridItemDeleteAction = {
  type: GridItemActionTypesEnum.Delete;
  payload: {
    id: string;
  };
};

export type GridItemUpdateAction = {
  type: GridItemActionTypesEnum.Update;
  payload: {
    id: string;
    data: Partial<GridItem>;
  };
};

export type GridItemsActions =
  | GridItemInsertAction
  | GridItemDeleteAction
  | GridItemUpdateAction;

export const initialGridItemsReducerState: GridItemsReducerState = {
  gridItems: [
      {
        "id": "60ffb97b-0152-46a1-8b89-067ffdbc7589",
        "name": "Match / Highlights PIP",
        "row": 3,
        "col": 9,
        "rowSpan": 6,
        "colSpan": 6,
        "color": "#74ee15"
      },
      {
        "id": "3d9863de-d40a-45e9-acac-054fab05a646",
        "name": "Goal Matrix",
        "row": 6,
        "col": 0,
        "rowSpan": 4,
        "colSpan": 4,
        "color": "#1100ff"
      },
      {
        "id": "293ec7e3-9090-4113-90f3-edab10f0a9e1",
        "name": "Standing",
        "row": 9,
        "col": 6,
        "rowSpan": 3,
        "colSpan": 2,
        "color": "#00ff62"
      },
      {
        "id": "d67a8ceb-404f-4b48-81f0-d596736f26a8",
        "name": "Table / Stats / Possesion",
        "row": 2,
        "col": 5,
        "rowSpan": 3,
        "colSpan": 3,
        "color": "#8000ff"
      },
      {
        "id": "5cecf996-5c6b-4874-b97b-7b623cb4d42d",
        "name": "Recent matches score chips",
        "row": 14,
        "col": 7,
        "rowSpan": 4,
        "colSpan": 5,
        "color": "#00ccff"
      },
      {
        "id": "326e997d-33b0-4cbc-ac0e-56b261a2d955",
        "name": "Betting Odds",
        "row": 12,
        "col": 0,
        "rowSpan": 5,
        "colSpan": 5,
        "color": "#ff3b94"
      },
      {
        "id": "3273bc04-3d27-4501-b387-4b67ca5b48c0",
        "name": "Item 6",
        "row": 10,
        "col": 13,
        "rowSpan": 3,
        "colSpan": 2,
        "color": "#1e00ff"
      },
    ],
};

const gridItemsReducer = (
  state: GridItemsReducerState = initialGridItemsReducerState,
  action: GridItemsActions,
) => {
  switch (action.type) {
    case GridItemActionTypesEnum.Insert: {
      const { data } = action.payload;
      return {
        ...state,
        gridItems: [...state.gridItems, data],
      };
    }
    case GridItemActionTypesEnum.Delete: {
      const { id } = action.payload;
      return {
        ...state,
        gridItems: state.gridItems.filter((item) => item.id !== id),
      };
    }
    case GridItemActionTypesEnum.Update: {
      const { id, data } = action.payload;
      return {
        ...state,
        gridItems: state.gridItems.map((item) =>
          item.id === id ? { ...item, ...data } : item,
        ),
      };
    }
    default:
      return state;
  }
};

export const useGridItemsReducer = () => {
  return React.useReducer(gridItemsReducer, initialGridItemsReducerState);
};
