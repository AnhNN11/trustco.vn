import { siteConfig } from "@/lib/site-config";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: siteConfig.companyName,
    alternateName: siteConfig.brandName,
    url: siteConfig.website,
    logo: `${siteConfig.website}/images/trustco-logo-full.jpg`,
    image: `${siteConfig.website}/images/trustco-logo-full.jpg`,
    description: siteConfig.seoDescription,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    areaServed: {
      "@type": "Country",
      name: "Vietnam",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "02 đường Vũ Quang, phường Thành Sen",
      addressLocality: "Thành Sen",
      addressRegion: "Hà Tĩnh",
      addressCountry: "VN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: "customer service",
      availableLanguage: ["Vietnamese"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.brandName} — ${siteConfig.companyName}`,
    url: siteConfig.website,
    inLanguage: "vi-VN",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
