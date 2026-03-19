import React from "react";

export type GridDevicesSelectorsProps = {
  children?: React.ReactNode;
};
const GridDevicesSelectors: React.FC<GridDevicesSelectorsProps> = () => {
  return (
    <>
      <button
        className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
        title="iPhone"
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="logo-apple"></ion-icon>
      </button>

      <button
        className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
        title="Android"
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="logo-android"></ion-icon>
      </button>

      <button
        className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
        title="iPad or tablet view"
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="tablet-landscape-outline"></ion-icon>
      </button>

      <button
        className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
        title="Rest to web!!!"
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="desktop-outline"></ion-icon>
      </button>

      <button
        className="border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white"
        title="Crop with rulers"
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="crop-outline"></ion-icon>
      </button>
    </>
  );
};

export default GridDevicesSelectors;
