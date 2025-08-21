"use client";
import { DownloadIcon } from "@icons/index";
import S from "./styles.module.scss";
import { fileDownload } from "@/utils";

const DownloadBtn = ({ fileUrl }: { fileUrl: string }) => {
  return (
    <>
      <button className={S["btn"]} onClick={() => fileDownload(fileUrl)}>
        <span>작품소개서 PDF 다운로드</span>
        <DownloadIcon width={20} height={20} />
      </button>
    </>
  );
};

export default DownloadBtn;
