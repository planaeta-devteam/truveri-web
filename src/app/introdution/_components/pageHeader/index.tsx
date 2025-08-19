"use client";

import { PropsWithChildren, useEffect, useRef } from "react";
import { FooterLogo } from "@icons/index";
import S from "./styles.module.scss";

interface HeaderProps extends PropsWithChildren {
  text: string;
  logo?: boolean;
  pageCount: number;
  noHeight?: boolean;
}
const PageHeader = ({
  text,
  children,
  logo = false,
  pageCount,
  noHeight,
}: HeaderProps) => {
  //   const checkRef = useRef<HTMLDivElement | null>(null);

  //   useEffect(() => {}, [checkRef.current]);

  return (
    <div
      className={S["container"]}
      style={{ height: noHeight ? "auto" : "1122px" }}
    >
      <div className={S["pageHeader"]}>
        <h1>{text}</h1>
        <span>{String(pageCount).padStart(2, "0")}</span>
        {/* <SimpleLogo /> */}
      </div>
      <div className={S["line"]} />
      <div className={S["content"]}>{children}</div>
      <div className={S["line"]} />
      <div className={S["footer"]}>
        {logo ? (
          <div className={S["footer-logo"]}>
            <FooterLogo height={20} />
          </div>
        ) : (
          <p className={S["footer-txt"]}>
            This material has been reproduced and communicated to you by or on
            behalf of the Di Digital Card holder in accordance with section 113p
            of the Copyright Act 1968 (Act). The material in this communication
            may be subject to copyright under the Act. Any further reproduction
            or communication of this material by you may be subject of copyright
            protection under the Act © 2025 Planaeta
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
