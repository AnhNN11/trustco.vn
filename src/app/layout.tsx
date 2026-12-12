import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.website),
  title: {
    default: siteConfig.seoTitle,
    template: `%s | ${siteConfig.brandName} Việt Nam`,
  },
  description: siteConfig.seoDescription,
  applicationName: siteConfig.brandName,
  authors: [{ name: siteConfig.companyName, url: siteConfig.website }],
  creator: siteConfig.companyName,
  publisher: siteConfig.companyName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "TrustCo",
    "TrustCo Việt Nam",
    "Công Ty TNHH TrustCo Việt Nam",
    "Insurtech Việt Nam",
    "Hệ sinh thái bảo hiểm số",
    "Cộng tác viên bảo hiểm",
    "Đại lý bảo hiểm trực tuyến",
    "Bảo hiểm TNDS xe máy điện tử",
    "Bảo hiểm TNDS ô tô",
    "Bảo hiểm vật chất xe ô tô",
    "Bảo hiểm sức khỏe tai nạn",
    "Cấp đơn bảo hiểm tự động 24/7",
  ],
  openGraph: {
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    url: siteConfig.website,
    siteName: `${siteConfig.brandName} Việt Nam`,
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/trustco-logo-full.jpg",
        width: 1200,
        height: 675,
        alt: `${siteConfig.brandName} — ${siteConfig.companyName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    images: ["/images/trustco-logo-full.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${plusJakartaSans.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
