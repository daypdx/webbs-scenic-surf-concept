import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3006";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: { default: "Webb’s Scenic Surf | Cannon Beach", template: "%s | Webb’s Scenic Surf" },
    description: "A private website concept for a peaceful, family-run oceanfront stay in Cannon Beach, Oregon.",
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    icons: { icon: "/og.png" },
    openGraph: {
      title: "Webb’s Scenic Surf",
      description: "Oceanfront stays, steps from downtown Cannon Beach.",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Webb’s Scenic Surf private website concept" }],
    },
    twitter: { card: "summary_large_image", title: "Webb’s Scenic Surf", description: "Oceanfront stays, steps from downtown Cannon Beach.", images: ["/og.png"] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
