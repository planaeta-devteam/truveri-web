import Image from "next/image";
import S from "./page.module.scss";
import {
  ArtistSimpleJsonType,
  ArtistLinkJsonType,
  ArtistRangeJsonType,
  CheckedData,
  ECHO_NAME,
} from "@/types/shareCard";
import { EmptyPhotoIcon, FooterLogo, LinkIcon, SimpleLogo } from "@icons/index";
import { setArtworkSize } from "@/utils/digitalcard";
import { PropsWithChildren } from "react";
import PageWrap from "../_components/pageWrap";
import { RedirectType, notFound, redirect } from "next/navigation";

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
    notFound();
  }

  const data = (await res.json()) as CheckedData;

  if (!Object.keys(data).length || !data?.thumbnailImage) {
    notFound();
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
    artistYn,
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
  const artWorkGuarenteeBeforeNum =
    artWorkVideoBeforeNum + (artWorkVideo ? 1 : 0);
  const artWorkInsuranceBeforeNum =
    artWorkGuarenteeBeforeNum + (guarentee?.length || 0);
  const artWorkInvoiceBeforeNum =
    artWorkInsuranceBeforeNum + (insurance?.length || 0);
  const artWorkReceiptBeforeNum = artWorkInvoiceBeforeNum + (invoice ? 1 : 0);
  const artWorkLocationBeforeNum =
    artWorkReceiptBeforeNum + (receipt?.length || 0);
  const artistBeforeNum =
    artWorkLocationBeforeNum + (remarkText || noteText ? 1 : 0);

  return (
    <>
      <PageWrap text="Artwork Information" pageCount={1} footer="LOGO">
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
      </PageWrap>
      {additional?.map(({ name, url }, index) => (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkAdditionalBeforeNum + (index + 1)}
          key={name + index}
          footer="TXT"
        >
          <div className={`${S["info"]} ${S["additional"]}`}>
            <h3>Artwork Image (additional)</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageWrap>
      ))}

      {artWorkVideo && (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkVideoBeforeNum + 1}
          footer="TXT"
        >
          <div className={`${S["info"]} ${S["video"]}`}>
            <h3>Artwork Video</h3>
            <div className={S["list"]}>
              {artWorkVideo?.map((url, i) => (
                <div className={S["list-item"]} key={url + i}>
                  <a href={url} target="_blanck">
                    <LinkIcon
                      className={S["linkIcon"]}
                      width={25}
                      height={25}
                    />
                    {url}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </PageWrap>
      )}

      {guarentee?.map(({ name, url }, index) => (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkGuarenteeBeforeNum + (index + 1)}
          key={name + index}
          footer="TXT"
        >
          <div className={`${S["info"]} ${S["guarentee"]}`}>
            <h3>Authenticity Guarantee</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageWrap>
      ))}
      {insurance?.map(({ name, url }, index) => (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkInsuranceBeforeNum + (index + 1)}
          key={name + index}
          footer="TXT"
        >
          <div className={`${S["info"]} ${S["insurance"]}`}>
            <h3>Artwork Insurance</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageWrap>
      ))}
      {invoice && (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkInvoiceBeforeNum + 1}
          footer="TXT"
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
        </PageWrap>
      )}
      {receipt?.map(({ name, url }, index) => (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkReceiptBeforeNum + (index + 1)}
          key={name + index}
          footer="TXT"
        >
          <div className={`${S["info"]} ${S["receipt"]}`}>
            <h3>Artwork Receipt</h3>
            {url && (
              <div className={S["fullimg"]}>
                <Image src={url} alt={name} fill priority unoptimized />
              </div>
            )}
          </div>
        </PageWrap>
      ))}
      {(remarkText || noteText) && (
        <PageWrap
          text="Artwork Information"
          pageCount={artWorkLocationBeforeNum + 1}
          footer="TXT"
        >
          <div className={`${S["info"]} ${S["etc"]}`}>
            {remarkText && (
              <div className={S["item"]}>
                <h3>Artwork Location</h3>
                <p>{remarkText}</p>
              </div>
            )}
            {noteText && (
              <div className={S["item"]}>
                <h3>Note</h3>
                <p className={S["note"]}>{noteText}</p>
              </div>
            )}
          </div>
        </PageWrap>
      )}

      {!artistYn &&
        artist?.map((item, index) => {
          const youtubeUrl = setJsonList(item.youtubeUrl) as ArtistLinkJsonType;
          const education = setJsonList(item.education) as ArtistRangeJsonType;
          const careerSummary = setJsonList(
            item.careerSummary
          ) as ArtistRangeJsonType;
          const awards = setJsonList(item.awards) as ArtistSimpleJsonType;
          const literature = setJsonList(item.literature) as ArtistLinkJsonType;
          const soloExhibitions = setJsonList(
            item.soloExhibitions
          ) as ArtistSimpleJsonType;
          const selectedExhibitions = setJsonList(
            item.selectedExhibitions
          ) as ArtistSimpleJsonType;
          return (
            <PageWrap
              text={`Artist Information`}
              key={item.name + index}
              footer={index === artist.length - 1 ? "LOGO" : undefined}
              // pageCount={index + 1}
              // pageCount={artistBeforeNum + (index + 1)}
              noHeight
            >
              <div className={S["artist"]}>
                <div className={S["artist-group"]}>
                  <div className={S["artist-info"]}>
                    <h3>Artist</h3>
                    <div className={S["artist-info-wrap"]}>
                      <div className={S["names"]}>
                        <p className={S["name"]}>{item.name}</p>
                        {(item?.nameEn || item?.nameEtc) && (
                          <div className={S["name-etc"]}>
                            {item?.nameEn && <p>{item.nameEn}</p>}
                          </div>
                        )}
                      </div>
                      <div className={S["birth-death"]}>
                        <div className={S["birth-death-label"]}>
                          Date of Birth
                        </div>
                        <div className={S["year"]}>
                          <div className={S["year-item"]}>{item.birthDate}</div>
                          <div className={S["year-center"]}>~</div>
                          <div className={S["year-item"]}>{item.deathDate}</div>
                        </div>
                      </div>
                      <p className={S["nationality"]}>{item.nationality}</p>
                    </div>
                  </div>
                  <div className={S["artist-photo"]}>
                    {item?.artistPhoto ? (
                      <img src={item.artistPhoto} alt={`${item.name}_photo`} />
                    ) : (
                      <EmptyPhotoIcon width={120} height={120} />
                    )}
                  </div>
                </div>
                <ArtistGroup text="Education">
                  {education ? (
                    <ul className={S["list"]}>
                      {education.map((edu, index: number) => (
                        <li key={index} className={S["list-item"]}>
                          <div className={S["year"]}>
                            <div className={S["year-item"]}>
                              {edu.startYear}
                            </div>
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
                            <div className={S["year-item"]}>
                              {edu.startYear}
                            </div>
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
                  <p className={S["artist-collection"]}>
                    {item.collection || "-"}
                  </p>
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
            </PageWrap>
          );
        })}
    </>
  );
}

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
