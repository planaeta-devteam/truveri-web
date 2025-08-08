export const dynamic = "force-dynamic";

import Image from "next/image";
import S from "./page.module.scss";
import { Metadata } from "next";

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
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data`,
    {
      // ✅ SSR 캐싱 정책 설정 가능
      cache: "no-store", // 항상 fresh 데이터
      // next: { revalidate: 60 }, // ISR 사용 시 (선택)
    }
  );

  if (!res.ok) {
    throw new Error("정보를 가져올 수 없습니다.");
  }

  const data = (await res.json()) as CheckedData;
  console.log("--data::", data);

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
    const guarentee =
      data?.artistCertificate || data?.workProof
        ? {
            artist: data?.artistCertificate
              ? data.artistCertificate.artistCertificateFileName.map(
                  (name, i) => ({
                    name,
                    url:
                      data.artistCertificate.artistCertificateImageUrl?.[i] ||
                      "",
                  })
                )
              : undefined,
            art: data?.workProof
              ? data.workProof.workProofFileName.map((name, i) => ({
                  name,
                  url: data.workProof?.workProofUrl?.[i] || "",
                }))
              : undefined,
          }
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
    invoice,
    location,
    receipt,
  } = settingData(data);

  return (
    <>
      <div className={S["container"]}>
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
              <h1>{title.title}</h1>
              {(title?.titleEn || title?.titleEtc) && (
                <p>
                  {[title.titleEn, title.titleEtc].filter(Boolean).join(" / ")}
                </p>
              )}
            </div>
          )}
          {artists && (
            <div className={S["artist"]}>
              {artists.map((artist, index) => {
                const {
                  artistName,
                  artistNameEn,
                  artistNameEtc,
                  birthAndDath,
                } = artist;
                return (
                  <div key={artist.artistName + index}>
                    <div className={S["name"]}>
                      <h2>{artistName}</h2> <span>{birthAndDath}</span>
                    </div>
                    <p></p>
                    <p>
                      {[artistNameEn, artistNameEtc]
                        .filter(Boolean)
                        .join(" / ")}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className={S["info"]}>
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
          {size && (
            <div className={S["info-size"]}>
              <h3>Size</h3>
              <p>{size}</p>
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
      <div className={S["container"]}>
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
          {guarentee && (
            <div className={S["info-guarantee"]}>
              <h3>Authenticity Guarantee</h3>
              <div className={S["list"]}>
                {guarentee.artist?.map(({ name, url }, i) => (
                  <a key={url + i} href={url}>
                    [작가확인서] {name}
                  </a>
                ))}
                {guarentee.art?.map(({ name, url }, i) => (
                  <a key={url + i} href={url}>
                    [작품보증서] {name}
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
    </>
  );
}
