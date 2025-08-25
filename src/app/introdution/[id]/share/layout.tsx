import S from "./layout.module.scss";
import AppBanner from "../../_components/appBanner";
import AppQr from "../../_components/appQr";
import { Metadata } from "next";
import { PropsWithChildren } from "react";

type Props = {
  params: Promise<{ id: string }>;
} & PropsWithChildren;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = (await params).id;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data?type=STATEMENT`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    return {
      title: "작품소개서 공유페이지",
      robots: { index: false },
    };
  }

  const infoData = await res.json();

  const title = "작품소개서 공유페이지";
  const description = infoData?.title?.title ?? "작품 소개 페이지입니다.";

  const pathname = `/blog/${id}`;

  const ogImg = infoData.thumbnailImage.thumbnailImageUrl;

  return {
    title,
    description,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: "Truveri",
      type: "article",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: description,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg],
    },
  };
}

export default async function ShareLayout({ params, children }: Props) {
  const { id } = await params;

  return (
    <div className={S["container"]}>
      <AppBanner id={id} />
      <div className={S["content"]}>
        {children}
        <AppQr />
      </div>
    </div>
  );
}
