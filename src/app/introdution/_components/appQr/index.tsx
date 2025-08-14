"use client";

import { usePlatform } from "@/hooks/usePlatform";
import { QRCodeSVG } from "qrcode.react";
import S from "./styles.module.scss";
import { APPLINK } from "@/const/appLink";

const QR_SIZE = 68;

const AppQr = () => {
  const device = usePlatform();

  return device?.device === "DESKTOP" ? (
    <div className={S["app"]}>
      <div className={S["app-qr"]}>
        <QRCodeSVG
          width={QR_SIZE}
          height={QR_SIZE}
          bgColor="#001a2b"
          fgColor="#ffffff"
          value={APPLINK.ios.store}
        />
        <p>IOS 앱다운</p>
      </div>
      <div className={S["app-qr"]}>
        <QRCodeSVG
          width={QR_SIZE}
          height={QR_SIZE}
          bgColor="#001a2b"
          fgColor="#ffffff"
          value={APPLINK.aos.store}
        />
        <p>AOS 앱다운</p>
      </div>
    </div>
  ) : null;
};

export default AppQr;
