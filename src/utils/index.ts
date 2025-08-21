import { CUSTOM_ERROR } from "./customLog";

function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      // 타입 단언: FileReader.result는 string | ArrayBuffer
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
  fileName = "작품소개서"
): Promise<void> => {
  try {
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/pdf",
      },
    });
    if (!res.ok) {
      throw new Error(`[${res.status}] 파일을 가져오지 못했습니다.`);
    }

    // 응답을 Blob으로 변환 후 DataURL 변환
    const blob = await res.blob();
    const dataUrl = await blobToDataURL(blob);

    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `작품소개서_${fileName}.pdf`;
    a.style.display = "none";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (err) {
    CUSTOM_ERROR(`file download => ${err}`);
  }
};

export const exitInApp = () => {
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  // 인앱 여부 간단 감지 (카카오톡, 인스타그램, 페이스북 등)
  const isInApp = /KAKAOTALK|FB_IAB|Instagram|NAVER|Whale/i.test(ua);

  if (isInApp) {
    const currentUrl = window.location.href;

    if (isAndroid) {
      // ✅ Android Chrome으로 강제 오픈
      const intentUrl =
        `intent://${currentUrl.replace(/^https?:\/\//, "")}` +
        `#Intent;scheme=https;package=com.android.chrome;end`;
      window.location.href = intentUrl;
    } else if (isIOS) {
      if (navigator.share) {
        navigator
          .share({ url: currentUrl, title: document.title })
          .catch(() => {
            // 사용자가 닫음 / 미지원 → 아래 안내 유지
          });
      }
      // window.location.href = currentUrl;
    }
  }
};
