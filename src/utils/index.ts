import { CUSTOM_ERROR } from "./customLog";

function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to convert blob to DataURL"));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export const fileDownload = async (
  url: string,
  fileName?: string
): Promise<void> => {
  let downloadUrl = url;
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isInApp = /KAKAOTALK|FB_IAB|Instagram|NAVER|Whale/i.test(ua);

  // 인앱 안드로이드(카카오 등)는 a[href] 원본 URL 열기만 허용되는 경우가 많음 → fetch 생략
  if (isAndroid && !isInApp) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`[${res.status}] 파일을 가져오지 못했습니다.`);
      }
      const blob = await res.blob();
      downloadUrl = URL.createObjectURL(blob);
    } catch (err) {
      CUSTOM_ERROR(`AOS WEB file download => ${err} (${ua})`);
    }
  }

  if (isIOS) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`[${res.status}] 파일을 가져오지 못했습니다.`);
      }
      const blob = await res.blob();

      // 일반 브라우저에서 data Url 사용이 안됨, 카카오인앱은 data Url로 사용해야 함(카카오 데브센터 답변)
      if (isInApp) {
        downloadUrl = await blobToDataURL(blob);
      } else {
        downloadUrl = URL.createObjectURL(blob);
      }
    } catch (err) {
      CUSTOM_ERROR(`IOS file download => ${err} (${ua})`);
    }
  }

  // 나머지는 기본 파일url로 a태그 다운로드

  const a = document.createElement("a");
  a.href = downloadUrl;
  a.download = `${fileName ? `작품소개서_${fileName}` : "작품소개서"}.pdf`;
  a.style.display = "none";

  if (!(isAndroid && isInApp)) {
    a.target = "_blank";
  }

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

export const exitInAppForAOS = (fileUrl: string) => {
  const currentUrl = window.location.href + `?fileUrl=${encodeURI(fileUrl)}`;

  // ✅ Android Chrome으로 강제 오픈
  const intentUrl =
    `intent://${currentUrl.replace(/^https?:\/\//, "")}` +
    `#Intent;scheme=https;package=com.android.chrome;end`;
  window.location.href = intentUrl;
};
