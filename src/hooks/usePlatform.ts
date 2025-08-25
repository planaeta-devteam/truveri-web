import { useEffect, useState } from "react";

type DeviceType = "MOBILE" | "DESKTOP";
export type PlatformType = "ios" | "aos" | "desktop";

export const usePlatform = (): {
  device: DeviceType;
  type: PlatformType;
} | null => {
  const [type, setType] = useState<PlatformType | null>(null);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isApp = userAgent.includes("myappname"); // 앱 UA 식별자 설정 필요

    if (/iphone|ipad|ipod/.test(userAgent)) {
      setType("ios");
    } else if (/android/.test(userAgent)) {
      setType("aos");
    } else {
      setType("desktop");
    }
  }, []);

  return type
    ? { device: type === "desktop" ? "DESKTOP" : "MOBILE", type }
    : null;
};
