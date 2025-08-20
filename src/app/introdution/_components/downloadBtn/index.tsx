"use client";
import { DownloadIcon } from "@icons/index";
import S from "./styles.module.scss";
import { fileDownload } from "@/utils";
import {
  fileApi,
  isAndroid,
  isIOS,
  isKakao,
  openExternalChrome,
} from "@/utils/downloadClient";

const DownloadBtn = ({ fileUrl }: { fileUrl: string }) => {
  const handleDownload = async (fileUrl: string) => {
    try {
      console.log("여기지 ?");
      // 2) 서버 프록시(attachment) 경유 URL 만들기
      const dlUrl = fileApi(fileUrl);

      // 3) 환경별 처리
      if (isKakao()) {
        if (isAndroid()) {
          // ✅ 카카오 인앱 안드로이드: Chrome으로 열어 다운로드
          openExternalChrome(new URL(dlUrl, location.origin).toString());
          return;
        }
        if (isIOS()) {
          // ✅ 카카오 인앱 iOS: 인앱 제한 많음 → 일단 시도 후, 안 되면 안내
          window.location.href = dlUrl;
          // 필요하면 안내 모달 표시:
          // showToast("우측 상단 ••• → Safari에서 열기 후 저장해주세요.");
          return;
        }
      }

      // 4) 일반 브라우저/웹뷰: 서버가 attachment로 내려주므로 그냥 이동하면 저장
      window.location.href = dlUrl;
    } catch (e) {
      console.error(e);
      // showToast("다운로드를 시작할 수 없습니다.");
    }
  };
  return (
    <>
      <button className={S["btn"]} onClick={() => fileDownload(fileUrl)}>
        <span>작품소개서 PDF 다운로드 atag</span>
        <DownloadIcon width={20} height={20} />
      </button>
      <button className={S["btn"]} onClick={() => handleDownload(fileUrl)}>
        <span>작품소개서 PDF 다운로드 route</span>
        <DownloadIcon width={20} height={20} />
      </button>
      <a href="https://www.naver.com/" target="_self">
        네이버 self
      </a>
      <a href="https://www.naver.com/" target="_blank">
        네이버 blank
      </a>
    </>
  );
};

export default DownloadBtn;
