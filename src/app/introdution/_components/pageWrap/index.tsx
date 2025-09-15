"use client";

import { PropsWithChildren, useEffect, useRef, useState } from "react";
import { FooterLogo } from "@icons/index";
import S from "./styles.module.scss";

interface HeaderProps extends PropsWithChildren {
  text: string;
  footer?: "LOGO" | "TXT";
  pageCount?: number;
  noHeight?: boolean;
}
const PageWrap = ({
  text,
  children,
  footer,
  pageCount,
  noHeight,
}: HeaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<string | number>("auto");

  useEffect(() => {
    if (noHeight && containerRef.current) {
      // auto 상태로 먼저 렌더링 → 실제 높이 측정
      const measuredHeight = containerRef.current.scrollHeight;

      // 1060으로 나눈 뒤 올림
      const pageCount = Math.ceil(measuredHeight / 1060);

      // 최종 높이값 = pageCount * 1060
      setHeight(pageCount * 1060);
    } else {
      setHeight(1060);
    }
  }, [noHeight]);

  return (
    <div
      ref={containerRef}
      className={S["container"]}
      style={{ height: noHeight ? height : 1060 }}
    >
      <div className={S["pageHeader"]}>
        <h1>{text}</h1>
        {pageCount && <span>{String(pageCount).padStart(2, "0")}</span>}
      </div>
      <div className={S["line"]} />
      <div className={S["content"]}>{children}</div>
      {footer ? (
        <>
          <div className={S["line"]} />
          <div className={S["footer"]}>
            {footer === "LOGO" ? (
              <div className={S["footer-logo"]}>
                <FooterLogo height={20} />
              </div>
            ) : (
              <p className={S["footer-txt"]}>
                This material has been reproduced and communicated to you by or
                on behalf of the Di Digital Card holder in accordance with
                section 113p of the Copyright Act 1968 (Act). The material in
                this communication may be subject to copyright under the Act.
                Any further reproduction or communication of this material by
                you may be subject of copyright protection under the Act © 2025
                Planaeta
              </p>
            )}
          </div>
        </>
      ) : (
        <div className={S["empty"]} />
      )}
    </div>
  );
};

export default PageWrap;
