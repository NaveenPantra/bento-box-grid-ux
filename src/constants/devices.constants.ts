export type DeviceConfig = {
  name: string;
  width: number;
  height: number;
  frameImgSrc: string;
};

export const DEVICES_CONFIG = {
  IPHONE: {
    name: "iPhone",
    width: 430,
    height: 992,
    frameImgSrc: "/iphone.png",
  },
  ANDROID: {
    name: "Android",
    width: 430,
    height: 992,
    frameImgSrc: "/android.png",
  },
  TABLET: {
    name: "Tablet",
    width: 992,
    height: 732,
    frameImgSrc: "/tab.png",
  },
} as const satisfies Record<string, DeviceConfig>;
