import React from "react";
import { DEVICES_CONFIG } from "@bento-box/constants/devices.constants";
import { GeneralGridVisualOptionsActionTypesEnum } from "@bento-box/reducer/generalGridVisualOptions.reducer";
import { useDebouncedGeneralGridVisualOptionsContext } from "@bento-box/hooks/useDebouncedGeneralGridVisualOptionsContext.hook";

export type GridDevicesSelectorsProps = {
  children?: React.ReactNode;
};
const GridDevicesSelectors: React.FC<GridDevicesSelectorsProps> = () => {
  const { generalGridVisualOptionsState, generalGridVisualOptionsDispatcher } =
    useDebouncedGeneralGridVisualOptionsContext();

  const activeDevice = generalGridVisualOptionsState.device;

  const setDevice = (
    device: (typeof DEVICES_CONFIG)[keyof typeof DEVICES_CONFIG] | null,
  ) => {
    generalGridVisualOptionsDispatcher({
      type: GeneralGridVisualOptionsActionTypesEnum.SetDevice,
      payload: device,
    });
  };

  const toggleRuler = () => {
    generalGridVisualOptionsDispatcher({
      type: GeneralGridVisualOptionsActionTypesEnum.ToggleRuler,
    });
  };

  const btnClass = (isActive: boolean) =>
    `border-l border-black flex items-center p-1 h-full text-xl cursor-pointer hover:bg-black hover:text-white ${
      isActive ? "bg-black text-white" : ""
    }`;

  return (
    <>
      <button
        className={btnClass(
          !activeDevice && !generalGridVisualOptionsState.showRulers,
        )}
        title="Reset to web!!!"
        onClick={() => setDevice(null)}
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="desktop-outline"></ion-icon>
      </button>

      <button
        className={btnClass(generalGridVisualOptionsState.showRulers)}
        title="Crop with rulers"
        onClick={toggleRuler}
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="crop-outline"></ion-icon>
      </button>

      <span
        className={
          "h-full p-1.5 text-xs bg-white text-background border-l  border-black"
        }
      >
        <strong>Frames </strong>
        <em className="italic">(beta)</em>
      </span>

      <button
        className={btnClass(activeDevice?.name === DEVICES_CONFIG.IPHONE.name)}
        title="iPhone"
        onClick={() => setDevice(DEVICES_CONFIG.IPHONE)}
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="logo-apple"></ion-icon>
      </button>

      <button
        className={btnClass(activeDevice?.name === DEVICES_CONFIG.ANDROID.name)}
        title="Android"
        onClick={() => setDevice(DEVICES_CONFIG.ANDROID)}
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="logo-android"></ion-icon>
      </button>

      <button
        className={btnClass(activeDevice?.name === DEVICES_CONFIG.TABLET.name)}
        title="iPad or tablet view"
        onClick={() => setDevice(DEVICES_CONFIG.TABLET)}
      >
        {/*@ts-expect-error custom element*/}
        <ion-icon name="tablet-landscape-outline"></ion-icon>
      </button>
    </>
  );
};

export default GridDevicesSelectors;
