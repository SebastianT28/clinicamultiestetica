import Image from "next/image";
import Link from "next/link";
import { ClinicPageFooter } from "@/components/clinic-pages/clinic-page-footer";
import "@/components/clinic-pages/clinic-pages.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SERVICE_CATALOGS } from "@/components/services/services-data";

export default function NotFound() {
  return (
    <div className="clinic-pages-root">
      <SiteHeader />

      <main id="pagina-no-encontrada">
        <section
          id="inicio-pagina"
          aria-label="Página no encontrada"
          className="ref-page-hero ref-page-hero--faqs"
        >
          <Image
            src="/images/paginas/portada-faqs.webp"
            alt=""
            fill
            sizes="100vw"
            className="ref-page-hero-bg"
          />
          <div className="ref-page-hero-veil" aria-hidden="true" />
          <div className="ref-container">
            <div className="ref-page-hero-box">
              <h1 className="ref-page-h1">Página No Encontrada</h1>
              <p className="m-0 max-w-xl text-base leading-relaxed txt-muted-light">
                El enlace que buscas cambió o ya no está disponible. Explora
                nuestras especialidades o regresa a la página principal.
              </p>
              <nav aria-label="Ruta de navegación" className="ref-crumb-pill">
                <Link href="/">Inicio</Link>
                <span aria-hidden="true">/</span>
                <span className="ref-crumb-current">Error 404</span>
              </nav>
            </div>
          </div>
        </section>

        <section className="sec-white sec-pad">
          <div className="ref-container">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
              <h2 className="sec-title txt-ink">
                ¿A Dónde Deseas Dirigirte?
              </h2>
              <p className="m-0 text-base leading-relaxed txt-body">
                Continúa conociendo la trayectoria de la Dra. Gabriela Delgado
                Silva, nuestras cirugías faciales y corporales o coordina tu
                evaluación en Cayma, Arequipa.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="/" className="ref-btn">
                  <span>Volver al Inicio</span>
                  <span className="ref-btn-circle" aria-hidden="true">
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
                </Link>

                <Link
                  href={SERVICE_CATALOGS.facial.href}
                  className="ref-btn ref-btn--gold"
                >
                  <span>Ver Especialidades</span>
                  <span className="ref-btn-circle" aria-hidden="true">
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
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ClinicPageFooter activePage="home" />
    </div>
  );
}
