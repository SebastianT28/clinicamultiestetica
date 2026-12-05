import type { Metadata } from "next";
import { ServiceCatalogView } from "@/components/services/service-catalog-view";
import {
  CORPORAL_SERVICES_LIST,
  SERVICE_CATALOGS,
} from "@/components/services/services-data";
import { SITE_CONFIG } from "@/config/site";

const meta = SERVICE_CATALOGS.corporal;

export const metadata: Metadata = {
  title: meta.seoTitle,
  description: meta.seoDescription,
  alternates: {
    canonical: meta.href,
  },
  openGraph: {
    title: `${meta.title} | Dra. Gabriela Delgado · Clínica Multiestética`,
    description: meta.seoDescription,
    url: `${SITE_CONFIG.url}${meta.href}`,
    images: [
      {
        url: meta.bannerSrc,
        width: 1200,
        height: 630,
        alt: meta.bannerAlt,
      },
    ],
  },
};

export default async function CatalogoCorporalPage() {
  "use cache";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_CONFIG.url}${meta.href}#webpage`,
        url: `${SITE_CONFIG.url}${meta.href}`,
        name: meta.title,
        description: meta.seoDescription,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: CORPORAL_SERVICES_LIST.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "MedicalProcedure",
              name: service.name,
              url: `${SITE_CONFIG.url}${service.href}`,
            },
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ServiceCatalogView catalogId="corporal" />
    </>
  );
}
