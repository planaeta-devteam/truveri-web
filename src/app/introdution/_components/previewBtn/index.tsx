"use client";

import { usePathname, useRouter } from "next/navigation";
import { PreviewIcon } from "@icons/index";
import S from "./styles.module.scss";

const PreviewBtn = () => {
  const { push } = useRouter();
  const pathname = usePathname();

  return (
    <button
      className={S["btn"]}
      onClick={() => push(`${pathname}?preview=true`)}
    >
      <span>작품소개서 미리보기</span>
      <PreviewIcon width={20} height={20} />
    </button>
  );
};

export default PreviewBtn;
