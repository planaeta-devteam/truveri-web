import { CheckedData } from "@/types/shareCard";
import DownloadBtn from "../../_components/downloadBtn";
import S from "./page.module.scss";
import { notFound } from "next/navigation";
import ShareView from "../../_components/shareView";
import PreviewBtn from "../../_components/previewBtn";
import { CUSTOM_ERROR, CUSTOM_LOG } from "@/utils/customLog";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string }>;
};
const SharePage = async ({ params, searchParams }: Props) => {
  const id = (await params).id;
  const isPreview = (await searchParams).preview === "true";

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
    if (!infoDataRes.ok) CUSTOM_ERROR(`infoDataRes => ${infoDataRes}`);
    if (!pdfFileRes.ok) CUSTOM_ERROR(`pdfFileRes => ${pdfFileRes}`);
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const infoData = (await infoDataRes.json()) as CheckedData;
  CUSTOM_LOG(`infoData => ${JSON.stringify(infoData, null, 2)}`);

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
      <ShareView
        isPreview={isPreview}
        pdfUrl={introdutionPdf.url}
        thumbnailUrl={infoData?.thumbnailImage.thumbnailImageUrl}
      />
      <div className={S["handler"]}>
        <DownloadBtn
          fileUrl={introdutionPdf.url}
          fileName={infoData?.title?.title}
        />
        {!isPreview && <PreviewBtn />}
      </div>
    </div>
  );
};

export default SharePage;
