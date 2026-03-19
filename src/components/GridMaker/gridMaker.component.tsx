"use client";
import React from "react";
import dynamic from "next/dynamic";

import Header from "@bento-box/components/Header/header.component";
import { GridItemsContextprovider } from "@bento-box/contexts/gridItems.context";
import { GridConfigContextProvider } from "@bento-box/contexts/gridConfig.context";
import { GridValidationProvider } from "@bento-box/contexts/gridValidation.context";
import { GridFrameTranslationContextProvider } from "@bento-box/contexts/gridFrameTranslation.context";
import { GeneralGridVisualOptionsContextProvider } from "@bento-box/contexts/generalGridVisualOptions.context";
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
          <GridFrameTranslationContextProvider>
            <GeneralGridVisualOptionsContextProvider>
              <main className="p-5 gap-5 w-full h-full grid grid-cols-[350px_1fr] grid-rows-[min-content_1fr]">
                <div className="flex flex-col gap-3">
                  <Header />
                  <GridConfigForm />
                </div>
                <div className="col-start-1 row-start-2 h-full overflow-scroll">
                  <GridItems />
                </div>
                <div className="col-start-2 col-span-full row-start-1 row-span-full h-full">
                  <GridRenderer />
                </div>
              </main>
            </GeneralGridVisualOptionsContextProvider>
          </GridFrameTranslationContextProvider>
        </GridValidationProvider>
      </GridItemsContextprovider>
    </GridConfigContextProvider>
  );
};

export default GridMakerEx1;
