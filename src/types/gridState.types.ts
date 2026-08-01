import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { GridItem } from "@bento-box/reducer/gridItems.reducer";

export type GridState = {
  grid: {
    gridConfig: GridConfig;
    gridItems: GridItem[];
  };
};

export type CombinedGridState = GridState;
