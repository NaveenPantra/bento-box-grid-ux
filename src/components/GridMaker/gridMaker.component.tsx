"use client";
import React from "react";
import dynamic from "next/dynamic";

import { GridItemsContextprovider } from "@bento-box/contexts/gridItems.context";
import { GridConfigContextProvider } from "@bento-box/contexts/gridConfig.context";
import { GridValidationProvider } from "@bento-box/contexts/gridValidation.context";
import GridItems from "@bento-box/components/GridItemsForm/gridItemsForm.component";
import GridRenderer from "@bento-box/components/GridRenderer/gridRenderer.component";
import GridConfigForm from "@bento-box/components/GridConfigForm/gridConfigForm.component";

// const GridConfigForm = dynamic(
//   () => import("@bento-box/components/GridConfigForm/gridConfigForm.component"),
//   {
//     ssr: false,
//   },
// );

// const GridItems = dynamic(
//   () => import("@bento-box/components/GridItems/gridItems.component"),
//   {
//     ssr: false,
//   },
// );

// const GridRenderer = dynamic(
//   () => import("@bento-box/components/GridRenderer/gridRenderer.component"),
//   {
//     ssr: false,
//   },
// );

export type GridMakerEx1Props = {
  children?: React.ReactNode;
};
const GridMakerEx1: React.FC<GridMakerEx1Props> = () => {
  return (
    <GridConfigContextProvider>
      <GridItemsContextprovider>
        <GridValidationProvider>
          <main className="p-5 gap-5 w-full h-full grid grid-cols-[350px_1fr] grid-rows-[min-content_1fr]">
            <div className="col-span-2">
              <GridConfigForm />
            </div>
            <GridItems />
            <GridRenderer />
          </main>
        </GridValidationProvider>
      </GridItemsContextprovider>
    </GridConfigContextProvider>
  );
};

export default GridMakerEx1;
