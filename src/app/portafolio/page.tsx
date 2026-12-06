import type { Metadata } from "next";
import { PORTFOLIO_CASES } from "@/components/portfolio/portfolio-data";
import { PortfolioView } from "@/components/portfolio/portfolio-view";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Portafolio de Casos Clínicos | Antes y Después Reales",
  description:
    "Explora 16 casos clínicos reales de antes y después en cirugía maxilofacial, armonización facial y cirugía estética corporal de la Dra. Gabriela Delgado Silva en Cayma, Arequipa.",
  alternates: {
    canonical: "/portafolio",
  },
  openGraph: {
    title:
      "Portafolio de Casos Clínicos · Dra. Gabriela Delgado | Clínica Multiestética",
    description:
      "Resultados clínicos reales de antes y después en cirugía facial, maxilofacial, armonización y contorno corporal en Arequipa.",
    url: `${SITE_CONFIG.url}/portafolio`,
    type: "website",
    images: [
      {
        url: "/images/casos/lifting-facial-despues.jpg",
        width: 800,
        height: 1000,
        alt: "Portafolio de Casos Clínicos · Dra. Gabriela Delgado Silva",
      },
    ],
  },
};

export default async function PortafolioPage() {
  "use cache";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_CONFIG.url}/portafolio#webpage`,
        url: `${SITE_CONFIG.url}/portafolio`,
        name: "Portafolio de Casos Clínicos · Dra. Gabriela Delgado Silva",
        description:
          "Galería clínica de resultados antes y después en cirugía facial, maxilofacial, armonización y cirugía corporal en Cayma, Arequipa.",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: PORTFOLIO_CASES.length,
          itemListElement: PORTFOLIO_CASES.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.modalTitle,
            url: `${SITE_CONFIG.url}${item.serviceHref}`,
            image: `${SITE_CONFIG.url}${item.afterSrc}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Portafolio",
            item: `${SITE_CONFIG.url}/portafolio`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioView />
    </>
  );
}
