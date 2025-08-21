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
    const res = await fetch(url);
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
