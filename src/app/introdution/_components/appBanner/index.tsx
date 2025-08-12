"use client";

import Image from "next/image";
import S from "./styles.module.scss";
import { LogoIcon } from "public/assets/images";
import { usePlatform } from "@/hooks/usePlatform";

const AppBanner = () => {
  const platform = usePlatform();
  if (platform?.device === "DESKTOP") return null;

  const handleAppOpen = () => {};

  return (
    <div className={S["banner"]}>
      <div className={S["content"]}>
        <Image src={LogoIcon} alt="app icon" />
        <span>앱에서 자세히 보기</span>
      </div>
      <button onClick={handleAppOpen}>앱 열기</button>
    </div>
  );
};

export default AppBanner;
