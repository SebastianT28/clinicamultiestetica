import type { Metadata } from "next";
import { AboutView } from "@/components/about/about-view";
import { CLINIC_SERVICES, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title:
    "Dra. Gabriela Delgado Silva · ¿Quién Soy? | Cirujana Facial y Maxilofacial",
  description:
    "Conoce la trayectoria de +18 años, formación internacional y criterio anatómico de la Dra. Gabriela Delgado Silva, Cirujana Facial, Maxilofacial y Directora Médica de Clínica Multiestética en Cayma, Arequipa.",
  alternates: {
    canonical: "/quien-soy",
  },
  openGraph: {
    title:
      "Dra. Gabriela Delgado Silva · ¿Quién Soy? | Clínica Multiestética Arequipa",
    description:
      "Más de 18 años dedicados a la cirugía facial, maxilofacial y armonización facial con precisión anatómica, ética y calidez humana en Arequipa.",
    url: `${SITE_CONFIG.url}/quien-soy`,
    type: "profile",
    images: [
      {
        url: "/images/doctora/dra-quien-soy.jpg",
        width: 1200,
        height: 900,
        alt: "Dra. Gabriela Delgado Silva · Cirujana Facial y Maxilofacial en Arequipa",
      },
    ],
  },
};

export default async function QuienSoyPage() {
  "use cache";

  const facialProcedures = CLINIC_SERVICES.filter(
    (svc) => svc.specialistRole === "maxilofacial-armonizacion"
  ).map((svc) => svc.nameEs);

  const areaServedEntities = SITE_CONFIG.areasServed.map((place) => ({
    "@type": place === "Perú" ? "Country" : "City",
    name: place,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_CONFIG.url}/quien-soy#webpage`,
        url: `${SITE_CONFIG.url}/quien-soy`,
        name: "Dra. Gabriela Delgado Silva | Cirujana Facial, Maxilofacial y Armonización en Arequipa",
        description:
          "Trayectoria de +18 años, formación internacional y criterio anatómico de la Dra. Gabriela Delgado Silva, Directora Médica de Clínica Multiestética en Cayma, Arequipa.",
        mainEntity: {
          "@type": "Physician",
          "@id": `${SITE_CONFIG.url}/#physician`,
          name: SITE_CONFIG.founderName,
          jobTitle: SITE_CONFIG.founderRoleEs,
          image: `${SITE_CONFIG.url}/images/doctora/dra-quien-soy.jpg`,
          telephone: SITE_CONFIG.whatsappDisplay,
          email: SITE_CONFIG.contactEmail,
          medicalSpecialty: ["Maxillofacial", "PlasticSurgery", "Dermatology"],
          knowsAbout: facialProcedures,
          areaServed: areaServedEntities,
          worksFor: {
            "@type": "MedicalClinic",
            name: SITE_CONFIG.secondaryBrandName,
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE_CONFIG.address.street,
              addressLocality: SITE_CONFIG.address.district,
              addressRegion: SITE_CONFIG.address.city,
              postalCode: SITE_CONFIG.address.postalCode,
              addressCountry: SITE_CONFIG.address.countryCode,
            },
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
            name: "¿Quién soy?",
            item: `${SITE_CONFIG.url}/quien-soy`,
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
      <AboutView />
    </>
  );
}
