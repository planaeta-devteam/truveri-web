import S from "./not-found.module.scss";

type Props = {
  searchParams: Promise<{ [key: string]: string }>;
};

const NotFound = async ({ searchParams }: Props) => {
  const errMsg = (await searchParams)?.errMsg;
  return (
    <div className={S["container"]}>
      <p className={S["main"]}>잘못된 요청입니다</p>
      {errMsg && <p className={S["msg"]}>{decodeURI(errMsg)}</p>}
    </div>
  );
};

export default NotFound;
