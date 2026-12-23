import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { SiteFooter } from "@/components/SiteFooter";

/* 게임과 같은 도트 글꼴(Galmuri, OFL 1.1). KS X 1001 글자만 추렸다 */
const galmuri11 = localFont({ src: "../fonts/Galmuri11-Bold.woff2", weight: "700", variable: "--galmuri-11" });
const galmuri9 = localFont({ src: "../fonts/Galmuri9.woff2", variable: "--galmuri-9" });
const galmuri7 = localFont({ src: "../fonts/Galmuri7.woff2", variable: "--galmuri-7" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.appName} | ${site.name}`,
    template: `%s | ${site.appName}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.appName,
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "공책 위로 고개를 내밀고 두 손을 든 잼민이" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1b3a34",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${galmuri11.variable} ${galmuri9.variable} ${galmuri7.variable}`}>
      <body className="flex min-h-dvh flex-col font-body">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
