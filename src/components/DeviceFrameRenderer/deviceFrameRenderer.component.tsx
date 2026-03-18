import React from "react";
import Image from "next/image";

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
      <div className="w-full overflow-hidden">
        <div className="w-full overflow-scroll h-full">{children}</div>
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
