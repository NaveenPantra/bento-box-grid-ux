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

export const initialGridItemsReducerState: GridItemsReducerState = {
  gridItems: [
    {
      id: "47e61fce-6402-480b-ade4-4d10c815c948",
      name: "[m-app] Match | event chip",
      row: 1,
      col: 0,
      rowSpan: 7,
      colSpan: 5,
      color: "#002aff",
    },
    {
      id: "3fd13439-7d9f-4814-b7a7-cef954dc15da",
      name: "[m-app] stats",
      row: 1,
      col: 5,
      rowSpan: 4,
      colSpan: 5,
      color: "#00ff1e",
    },
    {
      id: "2722cdcd-3832-4a32-a631-0e6ba04f9562",
      name: "[m-app] stats",
      row: 5,
      col: 5,
      rowSpan: 3,
      colSpan: 3,
      color: "#c800ff",
    },
    {
      id: "09c71cc0-e9bb-408c-ae65-2b22625bf47f",
      name: "[m-app] ai",
      row: 5,
      col: 8,
      rowSpan: 3,
      colSpan: 2,
      color: "#eeff00",
    },
    {
      id: "578b243a-3876-48d8-a431-92ba72f8b534",
      name: "[m-app] playlist",
      row: 1,
      col: 10,
      rowSpan: 7,
      colSpan: 4,
      color: "#00ffe1",
    },
    {
      id: "d5e6feef-7713-4956-a1d2-01e804d63199",
      name: "[m-app] video",
      row: 1,
      col: 14,
      rowSpan: 5,
      colSpan: 3,
      color: "#04ff00",
    },
    {
      id: "1ac9b7ce-21dd-4db2-9a22-a7225bed3ce5",
      name: "[m-app] matrix",
      row: 1,
      col: 17,
      rowSpan: 7,
      colSpan: 3,
      color: "#00ff04",
    },
    {
      id: "4a7291eb-52c1-4e6e-bda4-5c73bacc89fa",
      name: "[m-app] bracket",
      row: 6,
      col: 14,
      rowSpan: 2,
      colSpan: 3,
      color: "#00ff40",
    },
    {
      id: "0aa37280-c67e-45ec-8225-371e9ff6d3a4",
      name: "[web] Next | Recent | current Match ",
      row: 12,
      col: 0,
      rowSpan: 6,
      colSpan: 8,
      color: "#ffffff",
    },
    {
      id: "a5855684-308e-4d7b-9df7-0198e70722a0",
      name: "[web] AI insight",
      row: 18,
      col: 0,
      rowSpan: 3,
      colSpan: 3,
      color: "#ffffff",
    },
    {
      id: "ba884ffb-7037-4467-9b03-2a698dce23df",
      name: "[web] prev games",
      row: 18,
      col: 3,
      rowSpan: 3,
      colSpan: 5,
      color: "#ffffff",
    },
    {
      id: "f46de6b0-3def-4018-b543-b586aec32078",
      name: "[web] Group | Bracket",
      row: 21,
      col: 0,
      rowSpan: 3,
      colSpan: 5,
      color: "#fafafa",
    },
    {
      id: "0c5e23bf-3b12-4fa1-9085-d4e32eb72f65",
      name: "[web] playlist",
      row: 21,
      col: 5,
      rowSpan: 3,
      colSpan: 3,
      color: "#ffffff",
    },
    {
      id: "4dc0ca9d-ef5f-4f28-b495-6d748c96ecdf",
      name: "[web] points table | game stats",
      row: 12,
      col: 8,
      rowSpan: 9,
      colSpan: 6,
      color: "#ffffff",
    },
    {
      id: "984a549a-6db3-4d61-971f-5cb894b8ceec",
      name: "[web] playlist | momentun | goal matrix | stats",
      row: 21,
      col: 11,
      rowSpan: 3,
      colSpan: 6,
      color: "#ffffff",
    },
    {
      id: "e913ae4a-bad4-4d31-a499-98a6bab4fa2b",
      name: "[web] power rank",
      row: 21,
      col: 8,
      rowSpan: 3,
      colSpan: 3,
      color: "#ffffff",
    },
    {
      id: "5f709d33-07bc-4fd7-8be7-9713b2e70d07",
      name: "[web] hero spotlight",
      row: 12,
      col: 14,
      rowSpan: 9,
      colSpan: 3,
      color: "#ffffff",
    },
  ],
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
  Set = "SET",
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

export type GridItemSetAction = {
  type: GridItemActionTypesEnum.Set;
  payload: GridItem[];
};

export type GridItemsActions =
  | GridItemInsertAction
  | GridItemDeleteAction
  | GridItemUpdateAction
  | GridItemSetAction;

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
    case GridItemActionTypesEnum.Set: {
      const { payload } = action;
      return {
        gridItems: JSON.parse(JSON.stringify(payload)),
      };
    }
    default:
      return state;
  }
};

export const useGridItemsReducer = () => {
  return React.useReducer(gridItemsReducer, initialGridItemsReducerState);
};
