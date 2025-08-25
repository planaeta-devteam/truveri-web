import localFont from "next/font/local";
import "./globals.css";

const songMyung = localFont({
  src: [
    {
      path: "../fonts/SongMyung-Regular.ttf",
      style: "normal",
      weight: "400 600 700 800",
    },
  ],
  display: "swap",
  variable: "--font-songmyung",
});
const pretendard = localFont({
  src: [
    {
      path: "../fonts/PretendardVariable.woff2",
      style: "normal",
      weight: "400 600 700 800",
    },
  ],
  display: "swap",
  variable: "--font-pretendard",
});
const pretendardJP = localFont({
  src: [
    {
      path: "../fonts/PretendardJPVariable.woff2",
      style: "normal",
      weight: "400 600 700 800",
    },
  ],
  display: "swap",
  variable: "--font-pretendard-jp",
});

export const metadata = {
  title: "Truveri",
  description: "Truveri Web",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? "https://truveri.co.kr"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body
        className={`${pretendard.variable} ${pretendardJP.variable} ${songMyung.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
