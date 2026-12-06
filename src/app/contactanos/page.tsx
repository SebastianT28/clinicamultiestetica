import type { Metadata } from "next";
import { ContactanosView } from "@/components/clinic-pages/contactanos-view";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Contáctanos | Agenda Tu Evaluación en Cayma, Arequipa",
  description:
    "Agenda tu cita de valoración médica con la Dra. Gabriela Delgado Silva en Urb. León XIII K-8, Cayma, Arequipa. Atención personalizada vía WhatsApp +51 960 928 384.",
  alternates: {
    canonical: "/contactanos",
  },
  openGraph: {
    title: "Contáctanos · Dra. Gabriela Delgado | Clínica Multiestética",
    description:
      "Canales directos, solicitud de evaluación médica y ubicación de nuestro consultorio en Urb. León XIII K-8, Cayma, Arequipa.",
    url: `${SITE_CONFIG.url}/contactanos`,
    type: "website",
    images: [
      {
        url: "/images/paginas/portada-contactanos.jpg",
        width: 1440,
        height: 760,
        alt: "Contáctanos · Dra. Gabriela Delgado Silva en Cayma, Arequipa",
      },
    ],
  },
};

export default async function ContactanosPage() {
  "use cache";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_CONFIG.url}/contactanos#webpage`,
        url: `${SITE_CONFIG.url}/contactanos`,
        name: "Contáctanos · Dra. Gabriela Delgado Silva · Clínica Multiestética",
        description:
          "Canales directos de atención, formulario de evaluación y mapa del consultorio en Cayma, Arequipa.",
        mainEntity: {
          "@type": "MedicalClinic",
          name: `${SITE_CONFIG.brandName} · ${SITE_CONFIG.secondaryBrandName}`,
          telephone: SITE_CONFIG.whatsappDisplay,
          email: SITE_CONFIG.contactEmail,
          address: {
            "@type": "PostalAddress",
            streetAddress: SITE_CONFIG.address.street,
            addressLocality: `${SITE_CONFIG.address.district}, ${SITE_CONFIG.address.city}`,
            addressRegion: SITE_CONFIG.address.region,
            postalCode: SITE_CONFIG.address.postalCode,
            addressCountry: SITE_CONFIG.address.countryCode,
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: SITE_CONFIG.address.latitude,
            longitude: SITE_CONFIG.address.longitude,
          },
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
            name: "Contáctanos",
            item: `${SITE_CONFIG.url}/contactanos`,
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
      <ContactanosView />
    </>
  );
}
