"use client";

import Image from "next/image";
import S from "./styles.module.scss";
import { LogoIcon } from "public/assets/images";
import { usePlatform } from "@/hooks/usePlatform";
import { openApp } from "@/utils/deepLink";

const AppBanner = () => {
  const platform = usePlatform();
  if (platform?.device === "DESKTOP") return null;

  return (
    <div className={S["banner"]}>
      <div className={S["content"]}>
        <Image src={LogoIcon} alt="app icon" />
        <span>앱에서 자세히 보기</span>
      </div>
      <button
        onClick={() =>
          openApp({
            iosScheme: "myapp://product/285",
            iosStore: "https://apps.apple.com/app/truveri/id6746403031",
            androidScheme: "truveri://",
            androidPackage: "com.planaeta.truveri",
            androidStore: "market://details?id=com.planaeta.truveri",
          })
        }
      >
        앱 열기
      </button>
    </div>
  );
};

export default AppBanner;
