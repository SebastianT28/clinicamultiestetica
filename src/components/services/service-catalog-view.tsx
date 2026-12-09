import Image from "next/image";
import Link from "next/link";
import {
  getServicesByCatalog,
  SERVICE_CATALOGS,
  type ServiceCatalogId,
} from "./services-data";
import { ServicesShell } from "./services-shell";

interface ServiceCatalogViewProps {
  catalogId: ServiceCatalogId;
}

export function ServiceCatalogView({ catalogId }: ServiceCatalogViewProps) {
  const meta = SERVICE_CATALOGS[catalogId];
  const items = getServicesByCatalog(catalogId);

  return (
    <ServicesShell activeCatalogId={catalogId}>
      {/* CABECERA DE CATÁLOGO IDÉNTICA A DIMAMARIO.HTML */}
      <section aria-label={meta.title} className="ref-page-header">
        <Image
          src={meta.bannerSrc}
          alt={meta.bannerAlt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="ref-page-header-img"
        />
        <div className="ref-page-header-veil" aria-hidden="true" />
        <div className="ref-container">
          <div className="ref-page-header-box">
            <h1 className="ref-page-h1">{meta.title}</h1>
            <nav aria-label="Ruta de navegación">
              <ol className="ref-breadcrumb">
                <li>
                  <Link href="/" className="ref-breadcrumb-btn">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true" className="txt-ink">
                  /
                </li>
                <li>
                  <span aria-current="page" className="ref-breadcrumb-current">
                    {meta.title}
                  </span>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* GRILLA PURA DE TARJETAS DE SERVICIO (SIN FILTROS EN PÍLDORA) */}
      <section
        aria-label={`Listado de servicios de ${meta.title}`}
        className="ref-catalog-section"
      >
        <div className="ref-container">
          <div className="catalog-grid">
            {items.map((item, idx) => (
              <article key={item.slug}>
                <Link
                  href={item.href}
                  aria-label={`Ver detalles de ${item.name}`}
                  className="catalog-card-btn cut-100 img-sheen"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.name}
                    fill
                    loading={idx < 2 ? "eager" : "lazy"}
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 704px) 48vw, 94vw"
                    className="catalog-card-img"
                  />
                  <div className="catalog-card-wash">
                    <h2 className="catalog-card-title">{item.name}</h2>
                    <div className="flex justify-end">
                      <span className="ref-circle-btn" aria-hidden="true">
                        <svg
                          className="size-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                        >
                          <path d="M7 17 17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ServicesShell>
  );
}
