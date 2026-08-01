"use client";

import React from "react";
import GridPreviewForm from "@bento-box/components/GridPreviewForm/gridPreviewForm.component";
import GridPreview from "@bento-box/components/GridPreview/gridPreview.component";
import { GridPreviewFormContextProvider } from "@bento-box/contexts/gridPreviewForm.context";

const PreviewPage: React.FC = () => {
  return (
    <GridPreviewFormContextProvider>
      <div className="w-[100dvw] h-[100dvh] p-5 box-border overflow-hidden flex flex-col">
        <main className="w-full h-full gap-5 grid grid-cols-[350px_1fr] min-h-0 min-w-0 overflow-hidden">
          <GridPreviewForm />
          <GridPreview />
        </main>
      </div>
    </GridPreviewFormContextProvider>
  );
};

export default PreviewPage;
