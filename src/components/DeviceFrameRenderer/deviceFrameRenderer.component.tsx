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
        className="w-full overflow-scroll relative"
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

      {!!generalGridVisualOptionsState.showRulers &&
        (gridFrameTranslationState.width ||
          gridFrameTranslationState.height) && (
          <div className="absolute top-0 right-0 bg-white p-1 px-2 flex gap-1.5 text-xs z-20 text-background -translate-y-full -translate-x-4.5 ">
            <p>
              Width:{" "}
              <span
                id={DOM_IDS.GRID_FRAME_WIDTH_TEXT}
                className="font-semibold"
              >
                {typeof gridFrameTranslationState.width === "string"
                  ? gridFrameTranslationState.width
                  : `${gridFrameTranslationState.width}px`}
              </span>
            </p>
            <p>|</p>
            <p>
              Height:{" "}
              <span
                id={DOM_IDS.GRID_FRAME_HEIGHT_TEXT}
                className="font-semibold"
              >
                {typeof gridFrameTranslationState.height === "string"
                  ? gridFrameTranslationState.height
                  : `${gridFrameTranslationState.height}px`}
              </span>
            </p>
          </div>
        )}
    </>
  );
};

export default DeviceFrameRenderer;
