import FifaMobileLayout from "../../public/FifaMobile.layout.json";
import FifaDesktopLayout from "../../public/FifaDesktop.layout.json";
import NewsDesktopLayout from "../../public/NewsDesktop.layout.json";
import BlankSlate15Layout from "../../public/BlankSlate15.layout.json";

import { GridPrefixes } from "@bento-box/types/gridPrefixes.types";
import { Option } from "@bento-box/types/shared";
import { GridConfig } from "@bento-box/reducer/gridConfig.reducer";
import { GridItem } from "@bento-box/reducer/gridItems.reducer";

export const gridPrefixesLables: Record<GridPrefixes, string> = {
  [GridPrefixes.FifaMobile]: "Fifa Mobile",
  [GridPrefixes.FifaDesktop]: "Fifa Desktop",
  [GridPrefixes.NewsDesktop]: "News Desktop",
  [GridPrefixes.BlankSlate15]: "Blank Slate (15 * 15 grid)",
};

export const gridPrefixesOptions: Option[] = [
  {
    value: GridPrefixes.FifaMobile,
    label: gridPrefixesLables[GridPrefixes.FifaMobile],
  },
  {
    value: GridPrefixes.FifaDesktop,
    label: gridPrefixesLables[GridPrefixes.FifaDesktop],
  },
  {
    value: GridPrefixes.NewsDesktop,
    label: gridPrefixesLables[GridPrefixes.NewsDesktop],
  },
  {
    value: GridPrefixes.BlankSlate15,
    label: gridPrefixesLables[GridPrefixes.BlankSlate15],
  },
];

export const gridPrefixesLayouts: Record<
  GridPrefixes,
  {
    gridConfig: GridConfig;
    gridItems: GridItem[];
  }
> = {
  [GridPrefixes.FifaMobile]: FifaMobileLayout,
  [GridPrefixes.FifaDesktop]: FifaDesktopLayout,
  [GridPrefixes.NewsDesktop]: NewsDesktopLayout,
  [GridPrefixes.BlankSlate15]: BlankSlate15Layout,
};
