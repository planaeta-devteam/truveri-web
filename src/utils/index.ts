import { CUSTOM_ERROR } from "./customLog";

export const fileDownload = async (url: string, fileName = "작품소개서") => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`[${res.status}] 파일을 가져오지 못했습니다.`);

    // 응답을 Blob으로
    const blob = await res.blob();

    // Blob → DataURL (base64 인코딩)
    const reader = new FileReader();
    reader.readAsDataURL(blob);

    reader.onloadend = () => {
      const dataUrl = reader.result as string;

      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${fileName}.pdf`; // 확장자 상황에 맞게
      a.setAttribute("target", "_blank");

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
  } catch (err) {
    CUSTOM_ERROR(`file download => ${err}`);
  }
};
