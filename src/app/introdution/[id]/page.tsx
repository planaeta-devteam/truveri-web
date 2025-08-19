import Image from "next/image";
import S from "./page.module.scss";
import {
  ArtistSimpleJsonType,
  ArtistLinkJsonType,
  ArtistRangeJsonType,
  CheckedData,
  ECHO_NAME,
} from "@/types/shareCard";
import { FooterLogo, LinkIcon, SimpleLogo } from "@icons/index";
import { setArtworkSize } from "@/utils/digitalcard";
import { PropsWithChildren } from "react";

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

  const settingData = (data: CheckedData) => {
    const size = setArtworkSize(data?.size);

    const artType = data?.artType ? ECHO_NAME[data.artType] : undefined;

    const additional = data?.additionalMedia
      ? data.additionalMedia.additionalMediaFileNames.map((name, i) => ({
          name,
          url: data.additionalMedia?.additionalMediaUrls[i],
        }))
      : undefined;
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
          url: data.workIndex?.workIndexImageUrl,
        }
      : undefined;

    const receipt = data?.remark
      ? data.remark.remarkImageFileName.map((name, i) => ({
          name,
          url: data.remark?.remarkImageUrl?.[i],
        }))
      : undefined;

    return {
      ...data,
      size,
      artType,
      additional,
      invoice,
      receipt,
      guarentee,
      insurance,
    };
  };

  const {
    title,
    artist,
    artType,
    material,
    size,
    productionYear,
    additional,
    artWorkVideo,
    invoice,
    receipt,
    guarentee,
    insurance,
    remarkText,
    noteText,
  } = settingData(data);

  const setJsonList = (jsonStr?: string) => {
    if (jsonStr) {
      try {
        const data = JSON.parse(jsonStr);
        return data;
      } catch {
        return [];
      }
    }

    return undefined;
  };

  const artWorkAdditionalBeforeNum = 1;
  const artWorkVideoBeforeNum =
    artWorkAdditionalBeforeNum + (additional?.length || 0);
  const artWorkGuarenteeBeforeNum = artWorkVideoBeforeNum + 1;
  const artWorkInsuranceBeforeNum =
    artWorkGuarenteeBeforeNum + (guarentee?.length || 0);
  const artWorkInvoiceBeforeNum =
    artWorkInsuranceBeforeNum + (insurance?.length || 0);
  const artWorkReceiptBeforeNum = artWorkInvoiceBeforeNum + 1;
  const artWorkLocationBeforeNum =
    artWorkReceiptBeforeNum + (receipt?.length || 0);
  const artistBeforeNum = artWorkLocationBeforeNum + 1;

  return (
    <>
      <PageHeader text="Artwork Information" pageCount={1} logo>
        <div className={`${S["info"]} ${S["artwork"]}`}>
          <div className={S["top"]}>
            <div className={S["thumbnailImage"]}>
              <Image
                src={data.thumbnailImage.thumbnailImageUrl}
                alt={data.thumbnailImage.thumbnailImageFileName}
                fill
                priority
                unoptimized
              />
            </div>
          </div>
          <div className={S["bottom"]}>
            {title && (
              <div className={S["info-row"]}>
                <h3>Title</h3>
                <div className={S["title-group"]}>
                  <p className={S["title-group-ko"]}>{title.title}</p>
                  {title?.titleEn && (
                    <p className={S["title-group-en"]}>{title.titleEn}</p>
                  )}
                </div>
              </div>
            )}
            {artist && (
              <div className={S["info-row"]}>
                <h3>Artist</h3>
                <p>{artist[0].name}</p>
              </div>
            )}
            {artType && (
              <div className={S["info-row"]}>
                <h3>Type of Art</h3>
                <p>{artType}</p>
              </div>
            )}
            {material && (
              <div className={S["info-row"]}>
                <h3>Materials</h3>
                <p>{material}</p>
              </div>
            )}
            {size && (
              <div className={S["info-row"]}>
                <h3>Size</h3>
                <p>{size}</p>
              </div>
            )}
            {productionYear && (
              <div className={S["info-row"]}>
                <h3>Year</h3>
                <p>{productionYear}</p>
              </div>
            )}
          </div>
        </div>
      </PageHeader>
      {additional?.map(({ name, url }, index) => (
        <PageHeader
          text="Artwork Information"
          pageCount={artWorkAdditionalBeforeNum + (index + 1)}
          key={name + index}
        >
          <div className={`${S["info"]} ${S["additional"]}`}>
            <h3>Artwork Image (additional)</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageHeader>
      ))}

      <PageHeader
        text="Artwork Information"
        pageCount={artWorkVideoBeforeNum + 1}
      >
        <div className={`${S["info"]} ${S["video"]}`}>
          <h3>Artwork Video</h3>
          <div className={S["list"]}>
            {artWorkVideo?.map((url, i) => (
              <div className={S["list-item"]} key={url + i}>
                <a href={url} target="_blanck">
                  <LinkIcon className={S["linkIcon"]} width={25} height={25} />
                  {url}
                </a>
              </div>
            ))}
          </div>
        </div>
      </PageHeader>

      {guarentee?.map(({ name, url }, index) => (
        <PageHeader
          text="Artwork Information"
          pageCount={artWorkGuarenteeBeforeNum + (index + 1)}
          key={name + index}
        >
          <div className={`${S["info"]} ${S["guarentee"]}`}>
            <h3>Authenticity Guarantee</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageHeader>
      ))}
      {insurance?.map(({ name, url }, index) => (
        <PageHeader
          text="Artwork Information"
          pageCount={artWorkInsuranceBeforeNum + (index + 1)}
          key={name + index}
        >
          <div className={`${S["info"]} ${S["insurance"]}`}>
            <h3>Artwork Insurance</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageHeader>
      ))}
      {invoice && (
        <PageHeader
          text="Artwork Information"
          pageCount={artWorkInvoiceBeforeNum + 1}
        >
          <div className={`${S["info"]} ${S["invoice"]}`}>
            <h3>Artwork Invoice</h3>
            <div className={S["fullimg"]}>
              <Image
                src={invoice.url}
                alt={invoice.name}
                fill
                priority
                unoptimized
              />
            </div>
          </div>
        </PageHeader>
      )}
      {receipt?.map(({ name, url }, index) => (
        <PageHeader
          text="Artwork Information"
          pageCount={artWorkReceiptBeforeNum + (index + 1)}
          key={name + index}
        >
          <div className={`${S["info"]} ${S["receipt"]}`}>
            <h3>Artwork Receipt</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageHeader>
      ))}
      <PageHeader
        text="Artwork Information"
        pageCount={artWorkLocationBeforeNum + 1}
      >
        <div className={`${S["info"]} ${S["etc"]}`}>
          <div className={S["item"]}>
            <h3>Artwork Location</h3>
            <p>{remarkText}</p>
          </div>
          <div className={S["item"]}>
            <h3>Note</h3>
            <p>{noteText}</p>
          </div>
        </div>
      </PageHeader>

      {artist?.map((artist, index) => {
        const youtubeUrl = setJsonList(artist.youtubeUrl) as ArtistLinkJsonType;
        const education = setJsonList(artist.education) as ArtistRangeJsonType;
        const careerSummary = setJsonList(
          artist.careerSummary
        ) as ArtistRangeJsonType;
        const awards = setJsonList(artist.awards) as ArtistSimpleJsonType;
        const literature = setJsonList(artist.literature) as ArtistLinkJsonType;
        const soloExhibitions = setJsonList(
          artist.soloExhibitions
        ) as ArtistSimpleJsonType;
        const selectedExhibitions = setJsonList(
          artist.selectedExhibitions
        ) as ArtistSimpleJsonType;
        return (
          <PageHeader
            text="Artist Information"
            key={artist.name + index}
            logo
            pageCount={artistBeforeNum + (index + 1)}
          >
            <div className={S["artist"]}>
              <div className={S["artist-group"]}>
                <div className={S["artist-info"]}>
                  <h3>Artist</h3>
                  <div className={S["artist-info-wrap"]}>
                    <div className={S["names"]}>
                      <p className={S["name"]}>{artist.name}</p>
                      {(artist?.nameEn || artist?.nameEtc) && (
                        <div className={S["name-etc"]}>
                          {artist?.nameEn && <p>{artist.nameEn}</p>}
                        </div>
                      )}
                    </div>
                    <div className={S["birth-death"]}>
                      <div className={S["birth-death-label"]}>
                        Date of Birth
                      </div>
                      <div className={S["year"]}>
                        <div className={S["year-item"]}>{artist.birthDate}</div>
                        <div className={S["year-center"]}>~</div>
                        <div className={S["year-item"]}>{artist.deathDate}</div>
                      </div>
                    </div>
                    <p className={S["nationality"]}>{artist.nationality}</p>
                  </div>
                </div>
                <div className={S["artist-photo"]}>
                  {artist?.artistPhoto ? (
                    <img
                      src={artist.artistPhoto}
                      alt={`${artist.name}_photo`}
                    />
                  ) : (
                    <></>
                  )}
                </div>
              </div>
              <ArtistGroup text="Education">
                {education ? (
                  <ul className={S["list"]}>
                    {education.map((edu, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>
                          <div className={S["year-item"]}>{edu.startYear}</div>
                          <div className={S["year-center"]}>~</div>
                          <div className={S["year-item"]}>{edu.endYear}</div>
                        </div>
                        <p>{edu.title}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={S["list"]}>-</p>
                )}
              </ArtistGroup>
              <ArtistGroup text="Professional Experience">
                {careerSummary ? (
                  <ul className={S["list"]}>
                    {careerSummary.map((edu, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>
                          <div className={S["year-item"]}>{edu.startYear}</div>
                          <div className={S["year-center"]}>~</div>
                          <div className={S["year-item"]}>{edu.endYear}</div>
                        </div>
                        <p>{edu.title}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={S["list"]}>-</p>
                )}
              </ArtistGroup>
              <ArtistGroup text="Exhibition Information">
                <div className={S["exhibition"]}>
                  <div className={S["exhibition-wrap"]}>
                    <p className={S["exhibition-title"]}>Solo Exhibitions</p>
                    {soloExhibitions ? (
                      <ul className={S["list"]}>
                        {soloExhibitions.map((award, index: number) => (
                          <li key={index} className={S["list-item"]}>
                            <div className={S["year-item"]}>{award.year}</div>
                            <p>{award.title}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={S["list"]}>-</p>
                    )}
                  </div>
                  <div className={S["exhibition-wrap"]}>
                    <p className={S["exhibition-title"]}>Group Exhibitions</p>
                    {selectedExhibitions ? (
                      <ul className={S["list"]}>
                        {selectedExhibitions.map((award, index: number) => (
                          <li key={index} className={S["list-item"]}>
                            <div className={S["year-item"]}>{award.year}</div>
                            <p>{award.title}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={S["list"]}>-</p>
                    )}
                  </div>
                </div>
              </ArtistGroup>

              <ArtistGroup text="Awards, Grants & Fellowship">
                {awards ? (
                  <ul className={S["list"]}>
                    {awards.map((award, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year-item"]}>{award.year}</div>
                        <p>{award.title}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={S["list"]}>-</p>
                )}
              </ArtistGroup>
              <ArtistGroup text="Collections">
                <p className={S["list"]}>{artist.collection || "-"}</p>
              </ArtistGroup>
              <ArtistGroup text="Literature">
                {literature ? (
                  <ul className={S["list"]}>
                    {literature.map((item, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year-item"]}>{item.year}</div>
                        <a href={item.link} target="_blanck">
                          {item.title}
                          <LinkIcon
                            className={S["linkIcon"]}
                            width={25}
                            height={25}
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={S["list"]}>-</p>
                )}
              </ArtistGroup>
              <ArtistGroup text="Video">
                {youtubeUrl ? (
                  <ul className={S["list"]}>
                    {youtubeUrl.map((video, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year-item"]}>{video.year}</div>
                        <a href={video.link} target="_blanck">
                          {video.title}
                          <LinkIcon
                            className={S["linkIcon"]}
                            width={25}
                            height={25}
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={S["list"]}>-</p>
                )}
              </ArtistGroup>
            </div>
          </PageHeader>
        );
      })}
    </>
  );
}

interface HeaderProps extends PropsWithChildren {
  text: string;
  logo?: boolean;
  pageCount: number;
}
const PageHeader = ({
  text,
  children,
  logo = false,
  pageCount,
}: HeaderProps) => {
  return (
    <div className={S["container"]}>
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

interface ArtistGroupProps extends PropsWithChildren {
  text: string;
}

const ArtistGroup = ({ text, children }: ArtistGroupProps) => {
  return (
    <div className={S["artist-group"]}>
      <div className={S["artist-info"]}>
        <h3>{text}</h3>
        {children}
      </div>
    </div>
  );
};
