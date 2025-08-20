"use client";

import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { LoadingSpinner } from "@icons/index";
import S from "./styles.module.scss";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface Props {
  fileUrl: string;
  width: number;
}

const PdfPreview = ({ fileUrl, width }: Props) => {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  return (
    <>
      <div className={S["pdf-page"]}>
        <button
          onClick={() => setPageNumber((prev) => prev + -1)}
          disabled={pageNumber <= 1}
        >
          &lt; 이전페이지
        </button>
        <p>
          {pageNumber} / {numPages}
        </p>
        <button
          onClick={() => setPageNumber((prev) => prev + +1)}
          disabled={pageNumber >= numPages}
        >
          다음페이지 &gt;
        </button>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: `${width}px`,
          aspectRatio: 210 / 297,
        }}
      >
        <Document
          file={fileUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<LoadingSpinner />}
        >
          <Page width={width} pageNumber={pageNumber} />
        </Document>
      </div>
    </>
  );
};

export default PdfPreview;
