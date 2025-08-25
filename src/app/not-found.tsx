import Image from "next/image";
import S from "./not-found.module.scss";
import { notFoundImg } from "public/assets/images";

type Props = {
  searchParams: Promise<{ [key: string]: string }>;
};

const NotFound = async ({ searchParams }: Props) => {
  const errMsg = (await searchParams)?.errMsg;
  return (
    <div className={S["container"]}>
      <Image src={notFoundImg} alt="error" />
    </div>
  );
};

export default NotFound;
