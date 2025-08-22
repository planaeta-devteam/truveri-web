import { CUSTOM_ERROR, CUSTOM_LOG } from "./customLog";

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
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isInApp = /KAKAOTALK|FB_IAB|Instagram|NAVER|Whale/i.test(ua);

  CUSTOM_LOG(`파일다운로드 :: isInApp => ${isInApp} (${ua})`);
  if (isAndroid && isInApp) {
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName ? `작품소개서_${fileName}` : "작품소개서"}.pdf`;
    a.style.display = "none";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`[${res.status}] 파일을 가져오지 못했습니다.`);
      }

      // 응답을 Blob으로 변환 후 DataURL 변환
      const blob = await res.blob();

      const dataUrl = await blobToDataURL(blob);

      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${fileName ? `작품소개서_${fileName}` : "작품소개서"}.pdf`;
      a.style.display = "none";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      CUSTOM_ERROR(`file download => ${err}`);
    }
  }
};

export const exitInAppForAOS = (fileUrl: string) => {
  const currentUrl = window.location.href + `?fileUrl=${encodeURI(fileUrl)}`;

  // ✅ Android Chrome으로 강제 오픈
  const intentUrl =
    `intent://${currentUrl.replace(/^https?:\/\//, "")}` +
    `#Intent;scheme=https;package=com.android.chrome;end`;
  window.location.href = intentUrl;
};
