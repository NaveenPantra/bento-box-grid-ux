"use client";
import React from "react";

import GridItems from "@bento-box/components/GridItems/gridItems.component";
import { GridItemsContextprovider } from "@bento-box/contexts/gridItems.context";
import { GridConfigContextProvider } from "@bento-box/contexts/gridConfig.context";
import GridRenderer from "@bento-box/components/GridRenderer/gridRenderer.component";
import GridConfigForm from "@bento-box/components/GridConfigForm/gridConfigForm.component";

export type GridMakerEx1Props = {};
const GridMakerEx1: React.FC<GridMakerEx1Props> = () => {
  return (
    <GridConfigContextProvider>
      <GridItemsContextprovider>
        <main className="p-5 gap-5 w-[100dvw] h-[100dvh] grid grid-cols-[350px_1fr] grid-rows-[min-content_1fr]">
          <div className="col-span-2">
            <GridConfigForm />
          </div>
          <GridItems />
          <GridRenderer />
        </main>
      </GridItemsContextprovider>
    </GridConfigContextProvider>
  );
};

export default GridMakerEx1;
