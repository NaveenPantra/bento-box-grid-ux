import React from "react";
import Image from "next/image";
import { DOM_IDS } from "@bento-box/constants/dom.constants";

const DEVICES_CONFIG = {
  IPHONE_15_PRO_MAX: {
    width: 430,
    height: 992,
    frameImgSrc: "/iphone-15-pro-max-frame.png",
    parentTranslation: {
      x: 34,
      y: 42,
    },
  },
};

export type DeviceFrameRendererProps = {
  children?: React.ReactNode;
};
const DeviceFrameRenderer: React.FC<DeviceFrameRendererProps> = ({
  children,
}) => {
  return (
    <>
      <div
        id={DOM_IDS.GRID_FRAME_TRANSLATE_CONTAINER}
        className="w-full overflow-scroll"
        style={{
          // @ts-expect-error custom properties
          "--ty": '0px',
          "--tx": '0px',
          "--mh": "100%",
          "--mw": "100%",
          translate: `var(--tx) var(--ty)`,
          maxHeight: "var(--mh)",
          maxWidth: "var(--mw)",
        }}
      >
        {children}
      </div>
      {/*<img
        src="/iphone-15-pro-max-frame.png"
        alt=""
        // width={430}
        // height={992}
        className="absolute z-10 top-1/2 -translate-y-1/2 pointer-events-none max-h-[90%] object-contain"
      />*/}
    </>
  );
};

export default DeviceFrameRenderer;
