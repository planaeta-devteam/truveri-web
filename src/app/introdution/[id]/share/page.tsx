import dynamic from "next/dynamic";
import S from "./page.module.scss";
import PdfPreviewWrapper from "@/app/introdution/_components/pdfPreviewWrapper";
import DownloadBtn from "@/app/introdution/_components/downloadBtn";
import AppBanner from "../../_components/appBanner";

type Params = Promise<{ id: string }>;

export default async function Share({ params }: { params: Params }) {
  const { id } = await params;

  const infoDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data`,
    {
      // ✅ SSR 캐싱 정책 설정 가능
      cache: "no-store", // 항상 fresh 데이터
      // next: { revalidate: 60 }, // ISR 사용 시 (선택)
    }
  );

  const pdfFileRes = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/share/${id}/embeddings?type=STATEMENT`,
    {
      // ✅ SSR 캐싱 정책 설정 가능
      cache: "no-store", // 항상 fresh 데이터
      // next: { revalidate: 60 }, // ISR 사용 시 (선택)
    }
  );

  if (!infoDataRes.ok || !pdfFileRes.ok) {
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const [introdutionPdf] = (await pdfFileRes.json()) as {
    createdAt: string;
    digitalCardId: number;
    id: number;
    isLatest: boolean;
    type: "STATEMENT";
    url: string;
  }[];

  console.log("--introdutionPdf ::", introdutionPdf);

  return (
    <div className={S["container"]}>
      <AppBanner />
      <div className={S["content"]}>
        <div className={S["card"]}>
          <PdfPreviewWrapper fileUrl={introdutionPdf.url} />
          <div className={S["handler"]}>
            <DownloadBtn fileUrl={introdutionPdf.url} />
          </div>
        </div>
        <div className={S["app"]}>
          <div className={S["app-qr"]}>QR</div>
          <p>APP 다운로드</p>
        </div>
      </div>
    </div>
  );
}
