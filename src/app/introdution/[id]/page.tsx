export const dynamic = "force-dynamic";

import Image from "next/image";
import S from "./page.module.scss";
import { redirect } from "next/navigation";

const ECHO_NAME = {
  PAINTING: "회화",
  DRAWING: "드로잉",
  PRINT: "판화",
  SCULPTURE: "조각",
  PHOTO: "사진",
  VIDEO: "미디어",
  INSTALLATION: "설치",
  ANCIENT_ART: "고미술",
} as const;

type CheckedData = {
  artType?: keyof typeof ECHO_NAME;
  title?: string;
  titleEn?: string;
  titleEtc?: string;
  artistName?: string[];
  artistNameEn?: string[];
  artistNameEtc?: string[];
  birthDate?: number[];
  deathDate?: number[];
  nationality?: string[];
  size?: {
    width: number | null;
    height: number | null;
    depth: number | null;
    etc: string | null;
  };
  material?: string | null;
  productionYear?: number;
  thumbnailImage: {
    thumbnailImageUrl: string;
    thumbnailImageFileName: string;
  };
  workProof?: {
    workProofUrl: string[];
    workProofFileName: string[];
  };
  artistCertificate: {
    artistCertificateImageUrl: string[];
    artistCertificateFileName: string[];
  };
  workIndex?: {
    workIndexImageUrl: string;
    workIndexImageFileName: string;
  };
  additionalMedia: {
    additionalMediaUrls: string[];
    additionalMediaFileNames: string[];
  };
  artWorkVideo: string[];
  remarkText: string;
  remark: {
    remarkImageUrl: string[];
    remarkImageFileName: string[];
  };
};
type Params = Promise<{ id: string }>;

export default async function Introdution({ params }: { params: Params }) {
  const { id } = await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data?type=STATEMENT`,
    {
      cache: "no-store",
      // next: { revalidate: 60 }, // ISR 사용 시 (선택)
    }
  );

  if (!res.ok) {
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const data = (await res.json()) as CheckedData;

  if (!Object.keys(data).length) {
    // 작품소개서 생성 전
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const setSize = (size?: CheckedData["size"]) => {
    if (!size) return undefined;
    if (size.etc) return size.etc;
    if (size.depth)
      return `${size.width}cm x ${size.height}cm x ${size.depth}cm`;
    return `${size.width}cm x ${size.height}cm`;
  };

  const settingData = (data: CheckedData) => {
    const title = data?.title
      ? {
          title: data.title,
          titleEn: data.titleEn,
          titleEtc: data.titleEtc,
        }
      : undefined;

    const artists = data?.artistName
      ? data.artistName.map((name, i) => ({
          artistName: name,
          artistNameEn: data.artistNameEn?.[i],
          artistNameEtc: data.artistNameEtc?.[i],
          birthAndDath: `B. ${data.birthDate?.[i]} ~ ${
            data.deathDate?.[i] || ""
          }`,
          nationality: data.nationality?.[i],
        }))
      : undefined;

    const artType = data?.artType ? ECHO_NAME[data.artType] : undefined;
    const material = data?.material || undefined;

    const size = setSize(data?.size);
    const productionYear = data?.productionYear;

    const additional = data?.additionalMedia
      ? data.additionalMedia.additionalMediaFileNames.map((name, i) => ({
          name,
          url: data.additionalMedia.additionalMediaUrls[i],
        }))
      : undefined;

    const video = data?.artWorkVideo || undefined;
    const guarentee = data?.workProof
      ? data.workProof.workProofFileName.map((name, i) => ({
          name,
          url: data.workProof?.workProofUrl?.[i] || "",
        }))
      : undefined;
    const insurance = data?.artistCertificate
      ? data.artistCertificate.artistCertificateFileName.map((name, i) => ({
          name,
          url: data.artistCertificate.artistCertificateImageUrl?.[i] || "",
        }))
      : undefined;
    const invoice = data?.workIndex
      ? {
          name: data.workIndex.workIndexImageFileName,
          url: data.workIndex.workIndexImageUrl,
        }
      : undefined;

    const location = data?.remarkText;
    const receipt = data?.remark
      ? data.remark.remarkImageFileName.map((name, i) => ({
          name,
          url: data.remark.remarkImageUrl?.[i],
        }))
      : undefined;

    return {
      title,
      artists,
      artType,
      material,
      size,
      productionYear,
      additional,
      video,
      guarentee,
      insurance,
      invoice,
      location,
      receipt,
    };
  };

  const {
    title,
    artists,
    artType,
    material,
    size,
    productionYear,
    additional,
    video,
    guarentee,
    insurance,
    invoice,
    location,
    receipt,
  } = settingData(data);

  return (
    <>
      <div className={S["container"]}>
        <h1>Artwork Information</h1>
        <div className={S["top"]}>
          <div className={S["thumbnailImage"]}>
            <Image
              src={data.thumbnailImage.thumbnailImageUrl}
              alt={data.thumbnailImage.thumbnailImageFileName}
              fill
            />
          </div>
          {title && (
            <div className={S["title"]}>
              <h2>{title.title}</h2>
              {title?.titleEn && <p>{title.titleEn}</p>}
              {title?.titleEtc && <p>{title.titleEtc}</p>}
            </div>
          )}
        </div>
        <div className={S["info"]}>
          {artists && (
            <div className={S["info-artist"]}>
              <h3>Artist</h3>
              <p>{artists.map(({ artistName }) => artistName).join(", ")}</p>
            </div>
          )}
          {size && (
            <div className={S["info-size"]}>
              <h3>Size</h3>
              <p>{size}</p>
            </div>
          )}
          {artType && (
            <div className={S["info-type"]}>
              <h3>Type of Art</h3>
              <p>{artType}</p>
            </div>
          )}
          {material && (
            <div className={S["info-material"]}>
              <h3>Materials</h3>
              <p>{material}</p>
            </div>
          )}
          {productionYear && (
            <div className={S["info-productionYear"]}>
              <h3>ProductionYear</h3>
              <p>{productionYear}</p>
            </div>
          )}
        </div>
      </div>
      {artists && (
        <div className={S["container"]}>
          <h1>Artist Information</h1>
          <div className={S["info"]}>
            {artists.map((artist, index) => {
              const { artistName, artistNameEn, artistNameEtc, birthAndDath } =
                artist;
              return (
                <div className={S["info-artist"]}>
                  <h3>Artist</h3>
                  <div className={S["artist"]}>
                    <div key={artist.artistName + index}>
                      <div className={S["names"]}>
                        <p className={S["name"]}>{artistName}</p>
                        {artistNameEn && <p>{artistNameEn}</p>}
                        {artistNameEtc && <p>{artistNameEtc}</p>}
                      </div>
                      <p className={S["birth"]}>{birthAndDath}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {(additional || video || invoice || location || receipt) && (
        <div className={S["container"]}>
          <h1>Exhibition Information</h1>
          <div className={S["info"]}>
            {additional && (
              <div className={S["info-additional"]}>
                <h3>Artwork Image (additional)</h3>
                <div className={S["list"]}>
                  {additional.map((file, i) => (
                    <a key={file.name + i} href={file.url}>
                      {file.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {video && (
              <div className={S["info-additional"]}>
                <h3>Artwork Video</h3>
                <div className={S["list"]}>
                  {video.map((url, i) => (
                    <a key={url + i} href={url}>
                      {url}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {invoice && (
              <div className={S["info-invoice"]}>
                <h3>Artwork Invoice</h3>
                <a href={invoice.url}>{invoice.name}</a>
              </div>
            )}
            {location && (
              <div className={S["info-location"]}>
                <h3>Artwork Location</h3>
                <p>{location}</p>
              </div>
            )}
            {receipt && (
              <div className={S["info-receipt"]}>
                <h3>Artwork Receipt</h3>
                <div className={S["list"]}>
                  {receipt.map(({ name, url }, i) => (
                    <a key={url + i} href={url}>
                      {name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {(guarentee || insurance) && (
        <div className={S["container"]}>
          <h1>Artwork Certificate of Authentication</h1>
          <div className={S["info"]}>
            {guarentee && (
              <div className={S["info-guarantee"]}>
                <h3>작가확인서</h3>
                <div className={S["list"]}>
                  {guarentee?.map(({ name, url }, i) => (
                    <a key={url + i} href={url}>
                      {name}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {insurance && (
              <div className={S["info-guarantee"]}>
                <h3>작품보험증서</h3>
                <div className={S["list"]}>
                  {insurance?.map(({ name, url }, i) => (
                    <a key={url + i} href={url}>
                      {name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
