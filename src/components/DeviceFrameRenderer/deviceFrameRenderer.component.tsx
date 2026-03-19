import React from "react";
import Image from "next/image";
import { DOM_IDS } from "@bento-box/constants/dom.constants";
import { useDebouncedGridFrameTranslationContext } from "@bento-box/hooks/useDebouncedGridFrameTrnslationContext.hook";
import { useDebouncedGeneralGridVisualOptionsContext } from "@bento-box/hooks/useDebouncedGeneralGridVisualOptionsContext.hook";

export type DeviceFrameRendererProps = {
  children?: React.ReactNode;
};
const DeviceFrameRenderer: React.FC<DeviceFrameRendererProps> = ({
  children,
}) => {
  const { gridFrameTranslationState } =
    useDebouncedGridFrameTranslationContext(100);
  const { generalGridVisualOptionsState } =
    useDebouncedGeneralGridVisualOptionsContext();
  const device = generalGridVisualOptionsState.device;
  return (
    <>
      <div
        id={DOM_IDS.GRID_FRAME_TRANSLATE_CONTAINER}
        className="w-full overflow-scroll"
        style={{
          // @ts-expect-error custom properties
          "--ty": `${gridFrameTranslationState.top ?? 0}px`,
          "--tx": `${gridFrameTranslationState.left ?? 0}px`,
          "--mh": `${gridFrameTranslationState.height ? `${gridFrameTranslationState.height}px` : "100%"}`,
          "--mw": `${gridFrameTranslationState.width ? `${gridFrameTranslationState.width}px` : "100%"}`,
          translate: `var(--tx) var(--ty)`,
          maxHeight: "var(--mh)",
          maxWidth: "var(--mw)",
        }}
      >
        {children}
      </div>
      {device && (
        <Image
          src={device.frameImgSrc}
          alt={device.name}
          width={device.width}
          height={device.height}
          className="absolute z-10 top-1/2 left-20 -translate-y-1/2 pointer-events-none max-h-[90%] object-contain"
        />
      )}
    </>
  );
};

export default DeviceFrameRenderer;
