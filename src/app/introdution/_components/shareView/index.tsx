"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import S from "./styles.module.scss";
import { useEffect, useState } from "react";
import { LoadingSpinner, ShadowLogo } from "@icons/index";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { fileDownload } from "@/utils";

const MAX_WIDTH = 420;

const PdfPreview = dynamic(() => import("../pdfPreview"), {
  ssr: false,
});

interface Props {
  isPreview: boolean;
  pdfUrl: string;
  thumbnailUrl?: string;
}
const ShareView = ({ isPreview, pdfUrl, thumbnailUrl }: Props) => {
  // const router = useRouter();
  // const pathname = usePathname();
  // const fileUrl = useSearchParams().get("fileUrl");
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const maxWidth =
        window.innerWidth > MAX_WIDTH ? MAX_WIDTH : window.innerWidth;
      setWidth(maxWidth - (33 + 20) * 2); // 화면 가로의 80%
    };

    handleResize(); // 최초 1회 실행
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // useEffect(() => {
  //   if (!fileUrl) return;
  //   fileDownload(fileUrl);
  //   router.replace(pathname);
  // }, [fileUrl]);

  return isPreview ? (
    <PdfPreview fileUrl={pdfUrl} width={width} />
  ) : (
    <div className={S["container"]} style={{ width }}>
      <ShadowLogo />
      <div className={S["thumbnail"]}>
        {thumbnailUrl ? (
          <Image src={thumbnailUrl} alt="" fill />
        ) : (
          <LoadingSpinner />
        )}
      </div>
    </div>
  );
};

export default ShareView;
