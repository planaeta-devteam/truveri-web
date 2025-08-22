"use client";

import { usePlatform } from "@/hooks/usePlatform";
import { QRCodeSVG } from "qrcode.react";
import S from "./styles.module.scss";
import { APPLINK } from "@/const/appLink";
import { AndroidIcon, AppleIcon } from "@icons/index";
import Image from "next/image";
import { AppIcon } from "public/assets/images";

const QR_SIZE = 106;

const AppQr = () => {
  const device = usePlatform();

  return device?.device === "DESKTOP" ? (
    <aside className={S["container"]}>
      <div className={S["desc"]}>
        <Image src={AppIcon} alt="truveri app icon" />
        <p>TRUVERI앱에서 자세히 보기</p>
      </div>
      <div className={S["app"]}>
        <div className={S["app-qr"]}>
          <QRCodeSVG
            width={QR_SIZE}
            height={QR_SIZE}
            bgColor="#001a2b"
            fgColor="#ffffff"
            value={APPLINK.IOS.store}
          />
          <div className={S["app-title"]}>
            <AppleIcon />
            <p>IOS 앱다운</p>
          </div>
        </div>
        <div className={S["app-qr"]}>
          <QRCodeSVG
            width={QR_SIZE}
            height={QR_SIZE}
            bgColor="#001a2b"
            fgColor="#ffffff"
            value={APPLINK.AOS.store}
          />
          <div className={S["app-title"]}>
            <AndroidIcon />
            <p>AOS 앱다운</p>
          </div>
        </div>
      </div>
    </aside>
  ) : null;
};

export default AppQr;
