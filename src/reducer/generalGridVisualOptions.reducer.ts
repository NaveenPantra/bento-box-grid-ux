import React from "react";
import { DeviceConfig } from "@bento-box/constants/devices.constants";

export type GeneralGridVisualOptions = {
  showRulers: boolean;
  device: DeviceConfig | null;
};

export const initialGeneralGridVisualOptions: GeneralGridVisualOptions = {
  showRulers: false,
  device: null,
};

export enum GeneralGridVisualOptionsActionTypesEnum {
  ToggleRuler = "TOGGLE_RULER",
  SetDevice = "SET_DEVICE",
}

export type ToggleRulerAction = {
  type: GeneralGridVisualOptionsActionTypesEnum.ToggleRuler;
};

export type SetDeviceAction = {
  type: GeneralGridVisualOptionsActionTypesEnum.SetDevice;
  payload: DeviceConfig | null;
};

export type GeneralGridVisualOptionsActions =
  | ToggleRulerAction
  | SetDeviceAction;

const generalGridVisualOptionsReducer = (
  state: GeneralGridVisualOptions = initialGeneralGridVisualOptions,
  action: GeneralGridVisualOptionsActions,
): GeneralGridVisualOptions => {
  switch (action.type) {
    case GeneralGridVisualOptionsActionTypesEnum.ToggleRuler:
      return {
        ...state,
        showRulers: !state.showRulers,
      };
    case GeneralGridVisualOptionsActionTypesEnum.SetDevice:
      return {
        ...state,
        device: action.payload,
        showRulers: action.payload !== null,
      };
    default:
      return state;
  }
};

export const useGeneralGridVisualOptionsReducer = (
  initialState: GeneralGridVisualOptions = initialGeneralGridVisualOptions,
) => {
  return React.useReducer(generalGridVisualOptionsReducer, initialState);
};
