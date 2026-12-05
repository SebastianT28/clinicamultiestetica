import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/services/service-detail-view";
import {
  ALL_SERVICE_SLUGS,
  getServiceBySlug,
  SERVICE_CATALOGS,
} from "@/components/services/services-data";
import { SITE_CONFIG } from "@/config/site";

interface ServiceSubpageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServiceSubpageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Servicio no encontrado",
    };
  }

  return {
    title: `${service.name} en Arequipa`,
    description: service.summary,
    alternates: {
      canonical: service.href,
    },
    openGraph: {
      title: `${service.name} | Dra. Gabriela Delgado · Clínica Multiestética`,
      description: service.summary,
      url: `${SITE_CONFIG.url}${service.href}`,
      images: [
        {
          url: service.imageSrc,
          width: 1200,
          height: 900,
          alt: `${service.name} en Clínica Multiestética · Arequipa`,
        },
      ],
    },
  };
}

export default async function ServiceSubpage({ params }: ServiceSubpageProps) {
  "use cache";

  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const catalogMeta = SERVICE_CATALOGS[service.catalog];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_CONFIG.url}${service.href}#webpage`,
        url: `${SITE_CONFIG.url}${service.href}`,
        name: `${service.name} | Dra. Gabriela Delgado`,
        description: service.summary,
        mainEntity: {
          "@type": "MedicalProcedure",
          name: service.name,
          description: service.summary,
          howPerformed: service.steps.map((s) => `${s.title}: ${s.desc}`).join(" "),
          followup: service.recovery
            .map((r) => `${r.phase}: ${r.care}`)
            .join(" "),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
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
            name: catalogMeta.title,
            item: `${SITE_CONFIG.url}${catalogMeta.href}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `${SITE_CONFIG.url}${service.href}`,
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
      <ServiceDetailView service={service} />
    </>
  );
}
