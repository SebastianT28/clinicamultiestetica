import type { Metadata } from "next";
import { FAQS_ITEMS } from "@/components/clinic-pages/clinic-pages-data";
import { FaqsView } from "@/components/clinic-pages/faqs-view";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes (FAQs) | Valoración y Cirugía Facial",
  description:
    "Resuelve tus dudas frecuentes sobre citas de valoración médica, cirugía facial, armonización, bioestimuladores y cirugía corporal en Clínica Multiestética, Cayma, Arequipa.",
  alternates: {
    canonical: "/faqs",
  },
  openGraph: {
    title:
      "Preguntas Frecuentes (FAQs) · Dra. Gabriela Delgado | Clínica Multiestética",
    description:
      "Respuestas claras por especialidad sobre evaluación médica, tiempos de recuperación y atención en Cayma, Arequipa.",
    url: `${SITE_CONFIG.url}/faqs`,
    type: "website",
    images: [
      {
        url: "/images/paginas/portada-faqs.jpg",
        width: 1440,
        height: 760,
        alt: "Preguntas Frecuentes · Dra. Gabriela Delgado Silva en Arequipa",
      },
    ],
  },
};

export default async function FaqsPage() {
  "use cache";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/faqs#webpage`,
        url: `${SITE_CONFIG.url}/faqs`,
        name: "Preguntas Frecuentes · Dra. Gabriela Delgado Silva",
        mainEntity: FAQS_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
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
            name: "FAQs",
            item: `${SITE_CONFIG.url}/faqs`,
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
      <FaqsView />
    </>
  );
}
