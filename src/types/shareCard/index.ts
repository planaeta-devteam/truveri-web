export const ECHO_NAME = {
  PAINTING: "회화",
  DRAWING: "드로잉",
  PRINT: "판화",
  SCULPTURE: "조각",
  PHOTO: "사진",
  VIDEO: "미디어",
  INSTALLATION: "설치",
  ANCIENT_ART: "고미술",
} as const;

type TitleType = {
  title: string;
  titleEn: string;
  titleEtc: string;
};

type ArtistType = {
  name: string;
  nameEn?: string;
  nameEtc?: string;
  birthDate: string;
  deathDate: string;
  nationality: string;
  youtubeUrl?: string; //JSONString
  education?: string; //JSONString
  awards?: string;
  collection?: string;
  literature?: string; //JSONString
  soloExhibitions?: string; //JSONString
  selectedExhibitions?: string; //JSONString
  artistPhoto?: string;
  careerSummary?: string; //JSONString
}[];

export type ArtistSimpleJsonType = { year: string; title: string }[];
export type ArtistLinkJsonType = {
  year: string;
  title: string;
  link: string;
}[];
export type ArtistRangeJsonType = {
  startYear: string;
  endYear: string;
  title: string;
}[];

export type SizeType = {
  width?: number | null;
  height?: number | null;
  depth?: number | null;
  etc?: string | null;
};

type ThumbnailImageType = {
  thumbnailImageUrl: string;
  thumbnailImageFileName: string;
};

type WorkProofType = {
  workProofUrl: string[];
  workProofFileName: string[];
};

type ArtistCertificateType = {
  artistCertificateImageUrl: string[];
  artistCertificateFileName: string[];
};

type WorkIndexType = {
  workIndexImageUrl: string;
  workIndexImageFileName: string;
};

type AdditionalMediaType = {
  additionalMediaUrls: string[];
  additionalMediaFileNames: string[];
};

type ArtWorkVideoType = string[];

type RemarkType = {
  remarkImageUrl: string[];
  remarkImageFileName: string[];
};

export type ArtType = keyof typeof ECHO_NAME;
export interface CheckedData {
  artType?: ArtType;
  title?: TitleType;
  artist?: ArtistType;
  artistYn?: boolean;
  size?: SizeType;
  material?: string;
  productionYear?: string;
  thumbnailImage: ThumbnailImageType;
  workProof?: WorkProofType;
  artistCertificate: ArtistCertificateType;
  workIndex?: WorkIndexType;
  additionalMedia?: AdditionalMediaType;
  artWorkVideo?: ArtWorkVideoType;
  remarkText: string;
  remark?: RemarkType;
  noteText: string;
}

export interface BasicData {
  title: string;
  titleEn?: string;
  productionYear: string;
  material: string;
  size: SizeType;
  echoName: ArtType;
  artistYn: boolean;
  artistName: string;
  artistNameEn?: string;
  birthDate: string;
  deathDate: string;
  thumbnailImageUrl: string;
}
