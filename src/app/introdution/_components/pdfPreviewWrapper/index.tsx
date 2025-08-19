"use client";

import dynamic from "next/dynamic";

const PdfPreview = dynamic(() => import("../pdfPreview"), {
  ssr: false,
});

interface Props {
  fileUrl: string;
}
const PdfPreviewWrapper = ({ fileUrl }: Props) => {
  return <PdfPreview fileUrl={fileUrl} />;
};

export default PdfPreviewWrapper;
