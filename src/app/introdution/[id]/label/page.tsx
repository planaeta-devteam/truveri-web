import { BasicData, ECHO_NAME } from "@/types/shareCard";
import S from "./page.module.scss";
import sizeOf from "image-size";
import { TruveriLogo } from "@icons/index";
import { setArtworkSize } from "@/utils/digitalcard";
import { notFound } from "next/navigation";

type Params = Promise<{ id: string }>;

const Label = async ({ params }: { params: Params }) => {
  const { id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/html-to-pdf/${id}/basic`,
    {
      cache: "no-store",
    }
  );
  if (!res.ok) {
    notFound();
  }

  const data = (await res.json()) as BasicData;

  if (!Object.keys(data).length) {
    // 작품소개서 생성 전
    notFound();
  }

  const thumbnailUrl = data.thumbnailImageUrl;
  let rotate = false;

  const imgRes = await fetch(thumbnailUrl);
  if (imgRes.ok) {
    const arrayBuffer = await imgRes.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const { width, height } = sizeOf(buffer);
    if (width && height) {
      rotate = width / height >= 1.5;
    }
  }

  const artType = ECHO_NAME[data.echoName];

  return (
    <div className={`${S["container"]} screenshot-component`}>
      <div className={`${S["front"]} ${rotate ? S["rotated"] : ""}`}>
        <div
          className={`${S["bg"]} ${rotate ? S["rotated"] : ""}`}
          style={{
            background: `url(${thumbnailUrl}) center center / cover no-repeat`,
          }}
        />
      </div>

      <div className={S["back"]}>
        <div className={S["content"]}>
          <div className={S["item"]}>
            <span className={S["label"]}>Title</span>
            <div className={S["info"]}>
              <p className={`${S["info-main"]} ${S["ellipsis"]}`}>
                {data.title}
              </p>
              <p className={`${S["info-sub"]} ${S["ellipsis"]}`}>
                {data?.titleEn}
              </p>
            </div>
          </div>
          <div className={S["item"]}>
            <span className={S["label"]}>Artist</span>
            <div className={S["info"]}>
              <p className={`${S["info-main"]} ${S["ellipsis"]}`}>
                {data.artistName}
              </p>
              {data?.artistNameEn && (
                <p className={`${S["info-sub"]} ${S["ellipsis"]}`}>
                  {data.artistNameEn}
                </p>
              )}
            </div>
          </div>
          {!data.artistYn && (
            <div className={S["item"]}>
              <span className={S["label"]}>Date of Birth</span>
              <div className={S["info"]}>
                <p className={S["info-main"]}>
                  {data.birthDate}~{data.deathDate}
                </p>
              </div>
            </div>
          )}
          <div className={S["item"]}>
            <span className={S["label"]}>Type of Art</span>
            <div className={S["info"]}>
              <p className={S["info-main"]}>{artType}</p>
            </div>
          </div>
          <div className={S["item"]}>
            <span className={S["label"]}>Materials</span>
            <div className={S["info"]}>
              <p className={S["info-main"]}>{data.material}</p>
            </div>
          </div>
          <div className={S["item"]}>
            <span className={S["label"]}>Size</span>
            <div className={S["info"]}>
              <p className={S["info-main"]}>{setArtworkSize(data.size)}</p>
            </div>
          </div>
          <div className={S["item"]}>
            <span className={S["label"]}>Year</span>
            <div className={S["info"]}>
              <p className={S["info-main"]}>{data?.productionYear}</p>
            </div>
          </div>
        </div>
        <TruveriLogo height={32} />
      </div>
    </div>
  );
};

export default Label;
