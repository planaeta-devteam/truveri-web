"use client";
import { DownloadIcon } from "@icons/index";
import S from "./styles.module.scss";
import { fileDownload } from "@/utils";

interface Props {
  fileUrl: string;
  fileName?: string;
}
const DownloadBtn = ({ fileUrl, fileName }: Props) => {
  return (
    <>
      <button
        className={S["btn"]}
        onClick={() => {
          fileDownload(fileUrl, fileName);
        }}
      >
        <span>작품소개서 PDF 다운로드</span>
        <DownloadIcon width={20} height={20} />
      </button>
    </>
  );
};

export default DownloadBtn;
