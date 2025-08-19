import { CheckedData } from "@/types/shareCard";
import DownloadBtn from "../../_components/downloadBtn";
import PdfPreviewWrapper from "../../_components/pdfPreviewWrapper";
import S from "./page.module.scss";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};
const SharePage = async ({ params }: Props) => {
  const id = (await params).id;

  const infoDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data?type=STATEMENT`,
    {
      next: { revalidate: 60 },
    }
  );

  const pdfFileRes = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/share/${id}/embeddings/type?type=STATEMENT`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!infoDataRes.ok || !pdfFileRes.ok) {
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const infoData = (await infoDataRes.json()) as CheckedData;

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
    <div className={S["card"]}>
      <PdfPreviewWrapper fileUrl={introdutionPdf.url} />
      <div className={S["handler"]}>
        <DownloadBtn fileUrl={introdutionPdf.url} />
      </div>
    </div>
  );
};

export default SharePage;
