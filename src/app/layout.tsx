import type { Metadata } from "next";
import { readContent } from "@/lib/content";
import "./globals.css";

const d = readContent();

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://diana-ramirez.netlify.app"),
  title: d.site.seoTitle,
  description: d.site.seoDescription,
  openGraph: {
    title: d.site.seoTitle,
    description: d.site.seoDescription,
    images: [d.site.ogImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: d.site.seoTitle,
    description: d.site.seoDescription,
    images: [d.site.ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
