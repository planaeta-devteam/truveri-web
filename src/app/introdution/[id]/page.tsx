import Image from "next/image";
import S from "./page.module.scss";
import {
  ArtistSimpleJsonType,
  ArtistLinkJsonType,
  ArtistRangeJsonType,
  CheckedData,
  ECHO_NAME,
} from "@/types/shareCard";
import { LinkIcon } from "@icons/index";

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
    const size = setSize(data?.size);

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
  } = settingData(data);

  const setJsonList = (jsonStr?: string) => {
    return jsonStr && JSON.parse(jsonStr);
  };

  const hasExtra =
    additional || artWorkVideo || invoice || remarkText || receipt;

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
        <div className={`${S["info"]} ${S["artwork"]}`}>
          {artist && (
            <div className={S["info-artist"]}>
              <h3>Artist</h3>
              <p>{artist.map(({ name }) => name).join(", ")}</p>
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
      {hasExtra && (
        <div className={S["container"]}>
          <h1>Artwork Information</h1>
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
            {artWorkVideo && (
              <div className={S["info-additional"]}>
                <h3>Artwork Video</h3>
                <div className={S["list"]}>
                  {artWorkVideo.map((url, i) => (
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
            {remarkText && (
              <div className={S["info-location"]}>
                <h3>Artwork Location</h3>
                <p>{remarkText}</p>
              </div>
            )}
          </div>
        </div>
      )}
      {artist.map((artist, index) => {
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
          <div className={S["container"]} key={artist.name + index}>
            <h1>Artist Information</h1>
            <div className={S["info"]}>
              <div className={S["info-artist"]}>
                <h3>Artist</h3>
                <div className={S["artist"]}>
                  <div>
                    <div className={S["names"]}>
                      <p className={S["name"]}>{artist.name}</p>
                      {(artist?.nameEn || artist?.nameEtc) && (
                        <div className={S["names-etc"]}>
                          {artist?.nameEn && <p>{artist.nameEn}</p>}
                          {artist?.nameEtc && <p>{artist.nameEtc}</p>}
                        </div>
                      )}
                    </div>
                    <div className={S["etc"]}>
                      <p>
                        {artist.birthDate}~{artist.deathDate}
                      </p>
                      <p>{artist.nationality}</p>
                    </div>
                  </div>
                  <div className={S["photo"]}>
                    {artist?.artistPhoto ? (
                      <Image
                        src={artist.artistPhoto}
                        alt={`${artist.name}_photo`}
                        fill
                      />
                    ) : (
                      <></>
                    )}
                  </div>
                </div>
              </div>

              {education && (
                <div className={S["info-artist"]}>
                  <h3>Education</h3>
                  <ul className={S["list"]}>
                    {education.map((edu, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>
                          <span>{edu.startYear}</span>~
                          <span>{edu.endYear}</span>
                        </div>
                        <p>{edu.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {careerSummary && (
                <div className={S["info-artist"]}>
                  <h3>Professional Experience</h3>
                  <ul className={S["list"]}>
                    {careerSummary.map((edu, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>
                          <span>{edu.startYear}</span>~
                          <span>{edu.endYear}</span>
                        </div>
                        <p>{edu.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {soloExhibitions && (
                <div className={S["info-artist"]}>
                  <h3>Solo Exhibitions</h3>
                  <ul className={S["list"]}>
                    {soloExhibitions.map((award, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>{award.year}</div>
                        <p>{award.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {selectedExhibitions && (
                <div className={S["info-artist"]}>
                  <h3>Group Exhibitions</h3>
                  <ul className={S["list"]}>
                    {selectedExhibitions.map((award, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>{award.year}</div>
                        <p>{award.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {awards && (
                <div className={S["info-artist"]}>
                  <h3>Awards, Grants & Fellowship</h3>
                  <ul className={S["list"]}>
                    {awards.map((award, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>{award.year}</div>
                        <p>{award.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {artist?.collection && (
                <div className={S["info-artist"]}>
                  <h3>Collections</h3>
                  <p>{artist.collection}</p>
                </div>
              )}

              {literature && (
                <div className={S["info-artist"]}>
                  <h3>Literature</h3>
                  <ul className={S["list"]}>
                    {literature.map((item, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>{item.year}</div>
                        <a href={item.link}>
                          <LinkIcon />
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {youtubeUrl && (
                <div className={S["info-artist"]}>
                  <h3>Video</h3>
                  <ul className={S["list"]}>
                    {youtubeUrl.map((video, index: number) => (
                      <li key={index} className={S["list-item"]}>
                        <div className={S["year"]}>{video.year}</div>
                        <a href={video.link}>
                          <LinkIcon />
                          {video.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        );
      })}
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
                <ul className={S["list"]}>
                  {insurance?.map(({ name, url }, i) => (
                    <li key={url + i}>
                      <a href={url}>{name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
