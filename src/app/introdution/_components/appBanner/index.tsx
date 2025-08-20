"use client";

import Image from "next/image";
import S from "./styles.module.scss";
import { LogoIcon } from "public/assets/images";
import { usePlatform } from "@/hooks/usePlatform";
import { openApp } from "@/utils/deepLink";
import { APPLINK } from "@/const/appLink";

interface Props {
  id: string;
}
const AppBanner = ({ id }: Props) => {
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
            iosScheme: `${APPLINK.IOS.scheme}cardView?cardId=${id}`,
            iosStore: APPLINK.IOS.store,
            androidScheme: `${APPLINK.AOS.scheme}cardView?cardId=${id}`,
            androidStore: `${APPLINK.AOS.store}&referrer=cardId%3D${id}`,
            androidPackage: APPLINK.AOS.store.split("id=")[1],
          })
        }
      >
        앱 열기
      </button>
    </div>
  );
};

export default AppBanner;
