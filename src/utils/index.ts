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

  // 안드로이드 인앱만 실제 파일 url 사용
  // => 안드로이드 인앱(카카오)에서는 download attribute를 지원하기에 실제 파일 url을 사용
  // => 브라우저에서 attribute가능하지만, 미리보기로 먼저 열리기 때문에 바로 다운로드 가능하도록 dataUrl로 사용
  if (!(isAndroid && isInApp)) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`[${res.status}] 파일을 가져오지 못했습니다.`);
      }

      const blob = await res.blob();

      downloadUrl = await blobToDataURL(blob);
    } catch (err) {
      CUSTOM_ERROR(`file download => ${err}`);
    }
  }

  const a = document.createElement("a");
  a.href = downloadUrl;
  a.target = "_blank";
  a.download = `${fileName ? `작품소개서_${fileName}` : "작품소개서"}.pdf`;
  a.style.display = "none";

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
