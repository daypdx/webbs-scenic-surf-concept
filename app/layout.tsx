import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://webbs-scenic-surf-concept.dayzpdx.chatgpt.site";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: "Webb’s Scenic Surf | Cannon Beach", template: "%s | Webb’s Scenic Surf" },
    description: "Stay oceanfront and walk to downtown Cannon Beach, with Pacific views and family hospitality since 1942.",
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      title: "Webb’s Scenic Surf",
      description: "Stay oceanfront. Walk to downtown Cannon Beach.",
      type: "website",
      images: [{ url: `${basePath}/og.png`, width: 1200, height: 630, alt: "Webb’s Scenic Surf private website concept" }],
    },
    twitter: { card: "summary_large_image", title: "Webb’s Scenic Surf", description: "Stay oceanfront. Walk to downtown Cannon Beach.", images: [`${basePath}/og.png`] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
