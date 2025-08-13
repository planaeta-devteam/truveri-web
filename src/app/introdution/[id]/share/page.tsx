import dynamic from "next/dynamic";
import S from "./page.module.scss";
import PdfPreviewWrapper from "@/app/introdution/_components/pdfPreviewWrapper";
import DownloadBtn from "@/app/introdution/_components/downloadBtn";
import AppBanner from "../../_components/appBanner";
import { notFound } from "next/navigation";

type Params = Promise<{ id: string }>;

export default async function Share({ params }: { params: Params }) {
  const { id } = await params;

  const infoDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data?type=STATEMENT`,
    {
      cache: "no-store",
    }
  );

  const pdfFileRes = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/share/${id}/embeddings/type?type=STATEMENT`,
    {
      cache: "no-store", // 항상 fresh 데이터
      // next: { revalidate: 60 }, // ISR 사용 시 (선택)
    }
  );

  console.log("--pdfFileRes ::", pdfFileRes);

  if (!infoDataRes.ok || !pdfFileRes.ok) {
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const data = (await pdfFileRes.json()) as {
    createdAt: string;
    digitalCardId: number;
    id: number;
    isLatest: boolean;
    type: "STATEMENT";
    url: string;
  }[];

  if (!data.length) {
    notFound();
  }

  const [introdutionPdf] = data as {
    createdAt: string;
    digitalCardId: number;
    id: number;
    isLatest: boolean;
    type: "STATEMENT";
    url: string;
  }[];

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
