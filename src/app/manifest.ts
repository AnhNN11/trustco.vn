import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brandName} — ${siteConfig.companyName}`,
    short_name: siteConfig.brandName,
    description: siteConfig.seoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#2563eb",
    lang: "vi",
    icons: [
      {
        src: "/images/trustco-logo-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
