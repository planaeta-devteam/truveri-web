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
    CUSTOM_ERROR(
      `share response ok => info : ${infoDataRes.ok}, pdf : ${pdfFileRes.ok}`
    );
    notFound();
  }

  const infoData = (await infoDataRes.json()) as CheckedData;
  const pdfFileData = (await pdfFileRes.json()) as {
    createdAt: string;
    digitalCardId: number;
    id: number;
    isLatest: boolean;
    type: "STATEMENT";
    url: string;
  }[];

  if (!pdfFileData.length || !infoData?.thumbnailImage) {
    CUSTOM_LOG(`infoData => ${Object.keys(infoData).join(",")}`);
    CUSTOM_LOG(`pdfFileData => ${JSON.stringify(pdfFileData, null, 2)}`);
    notFound();
  }

  const [introdutionPdf] = pdfFileData;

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
