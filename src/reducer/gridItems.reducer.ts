import React from "react";

export type GridItem = {
  id: string;
  color: string;
  name: string;
  row: number;
  minRow: number;
  maxRow?: number | null;
  col: number;
  minCol: number;
  maxCol?: number | null;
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

export type GridItemError = {
  type: GridItemErrorType;
  itemIds: string[];
  metadata: any;
};

// contemplating b/w list of id and map to grid item
// for better render pref but this will do for now - POC
export type GridItemsReducerState = {
  gridItems: GridItem[];
  errors: [];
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
      id: "60ffb97b-0152-46a1-8b89-067ffdbc7589",
      name: "Ths is item 1",
      row: 0,
      minRow: 0,
      maxRow: null,
      col: 0,
      minCol: 0,
      maxCol: null,
      rowSpan: 6,
      colSpan: 6,
      color: "#a2d515",
    },
    {
      id: "3d9863de-d40a-45e9-acac-054fab05a646",
      name: "Item 1",
      row: 6,
      minRow: 0,
      maxRow: null,
      col: 0,
      minCol: 0,
      maxCol: null,
      rowSpan: 3,
      colSpan: 4,
      color: "#1d1494",
    },
    {
      id: "293ec7e3-9090-4113-90f3-edab10f0a9e1",
      name: "Item 2",
      row: 6,
      minRow: 0,
      maxRow: null,
      col: 4,
      minCol: 0,
      maxCol: null,
      rowSpan: 3,
      colSpan: 2,
      color: "#0feb63",
    },
    {
      id: "d67a8ceb-404f-4b48-81f0-d596736f26a8",
      name: "Item 3",
      row: 0,
      minRow: 0,
      maxRow: null,
      col: 6,
      minCol: 0,
      maxCol: null,
      rowSpan: 10,
      colSpan: 7,
      color: "#9438f0",
    },
    {
      id: "5cecf996-5c6b-4874-b97b-7b623cb4d42d",
      name: "Item 4",
      row: 10,
      minRow: 0,
      maxRow: null,
      col: 10,
      minCol: 0,
      maxCol: null,
      rowSpan: 5,
      colSpan: 5,
      color: "rgba(255, 255, 255, 100)",
    },
    {
      id: "326e997d-33b0-4cbc-ac0e-56b261a2d955",
      name: "Item 5",
      row: 11,
      minRow: 0,
      maxRow: null,
      col: 0,
      minCol: 0,
      maxCol: null,
      rowSpan: 4,
      colSpan: 3,
      color: "#df7016",
    },
  ],
  errors: [],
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
