"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/config/site";
import { ClinicPageFooter } from "./clinic-page-footer";
import {
  FAQ_CATEGORIES,
  FAQS_ITEMS,
  type FaqCategoryId,
} from "./clinic-pages-data";
import "./clinic-pages.css";

export function FaqsView() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("all");
  const [openId, setOpenId] = useState<string | null>(
    FAQS_ITEMS[0]?.id ?? null
  );

  const selectCategory = useCallback((cat: FaqCategoryId) => {
    setActiveCategory(cat);
    const firstMatch = FAQS_ITEMS.find(
      (item) => cat === "all" || item.cat === cat
    );
    setOpenId(firstMatch ? firstMatch.id : null);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 719.98px)");
    const handleViewportChange = () => {
      if (mql.matches) {
        setActiveCategory((prev) => {
          if (prev !== "all") {
            setOpenId((currOpen) => currOpen ?? FAQS_ITEMS[0]?.id ?? null);
            return "all";
          }
          return prev;
        });
      }
    };

    handleViewportChange();
    mql.addEventListener("change", handleViewportChange);
    return () => mql.removeEventListener("change", handleViewportChange);
  }, []);

  const visibleFaqs = useMemo(
    () =>
      FAQS_ITEMS.filter(
        (item) => activeCategory === "all" || item.cat === activeCategory
      ),
    [activeCategory]
  );

  const directConsultWaHref = buildWhatsAppUrl(
    "Buen día Dra. Gabriela, tengo una consulta antes de agendar mi evaluación."
  );

  return (
    <div className="clinic-pages-root">
      <SiteHeader
        activeNav="faqs"
        ctaHref="/contactanos#formulario-contacto"
      />

      <main id="faqs-main">
        {/* Bloque 1: Portada oscura elegante */}
        <section
          id="inicio-pagina"
          aria-label="Encabezado de preguntas frecuentes"
          className="ref-page-hero ref-page-hero--faqs"
        >
          <Image
            src="/images/paginas/portada-faqs.webp"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="ref-page-hero-bg"
          />
          <div className="ref-page-hero-veil" aria-hidden="true" />
          <div className="ref-container">
            <div className="ref-page-hero-box">
              <h1 className="ref-page-h1">Preguntas Frecuentes</h1>
              <nav aria-label="Ruta de navegación" className="ref-crumb-pill">
                <Link href="/">Inicio</Link>
                <span aria-hidden="true">/</span>
                <span className="ref-crumb-current">FAQs</span>
              </nav>
            </div>
          </div>
        </section>

        {/* Bloque 2: Explorador limpio sobre blanco en contraste con tarjeta activa oscura */}
        <section
          id="listado-faqs"
          aria-label="Respuestas frecuentes por especialidad"
          className="sec-white sec-pad"
        >
          <div className="ref-container">
            <div className="faq-head-box">
              <h2 className="sec-title txt-ink">
                Respuestas Claras Por Especialidad
              </h2>
              <div
                role="group"
                aria-label="Filtrar preguntas por tema"
                className="faq-filter-row"
              >
                {FAQ_CATEGORIES.map((cat) => (
                  <Button
                    key={cat.id}
                    type="button"
                    variant="ghost"
                    data-faq-filter={cat.id}
                    aria-pressed={activeCategory === cat.id}
                    onClick={() => selectCategory(cat.id)}
                    className="faq-filter-pill"
                  >
                    <span className="faq-filter-check" aria-hidden="true">
                      <svg
                        className="size-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span>{cat.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div id="faq-accordion" className="faq-accordion-stack">
              {visibleFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <article
                    key={item.id}
                    data-faq-item={item.id}
                    data-faq-cat={item.cat}
                    data-open={isOpen ? "true" : "false"}
                    className="faq-card"
                  >
                    <h3 className="m-0">
                      <Button
                        id={`btn-${item.id}`}
                        type="button"
                        variant="ghost"
                        data-faq-trigger={item.id}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${item.id}`}
                        onClick={() =>
                          setOpenId((curr) =>
                            curr === item.id ? null : item.id
                          )
                        }
                        className="faq-trigger-btn"
                      >
                        <span>{item.question}</span>
                        <span className="faq-icon-circle" aria-hidden="true">
                          <svg
                            className="size-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                          >
                            <path className="faq-plus-v" d="M12 5v14" />
                            <path d="M5 12h14" />
                          </svg>
                        </span>
                      </Button>
                    </h3>

                    <div
                      id={`panel-${item.id}`}
                      role="region"
                      aria-labelledby={`btn-${item.id}`}
                      inert={!isOpen}
                      className="faq-panel-grid"
                    >
                      <div className="faq-panel-inner">
                        <div className="faq-panel-body">
                          <p className="m-0 text-base leading-relaxed txt-muted-light">
                            {item.answer}
                          </p>
                          {item.external ? (
                            <a
                              href={item.linkHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="faq-context-link"
                            >
                              <span>{item.linkLabel}</span>
                              <svg
                                className="size-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                aria-hidden="true"
                              >
                                <path d="M7 17 17 7" />
                                <path d="M8 7h9v9" />
                              </svg>
                            </a>
                          ) : (
                            <Link
                              href={item.linkHref}
                              className="faq-context-link"
                            >
                              <span>{item.linkLabel}</span>
                              <svg
                                className="size-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                aria-hidden="true"
                              >
                                <path d="M7 17 17 7" />
                                <path d="M8 7h9v9" />
                              </svg>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bloque 3: Juego bicolor oscuro-blanco idéntico al apartado Especialidades de Home */}
        <section
          id="orientacion-directa"
          aria-label="Orientación médica directa"
          className="sec-bicolor-night-white sec-pad"
        >
          <div className="ref-container">
            <div className="max-w-[42rem] mx-auto text-center flex flex-col items-center gap-3 mb-10">
              <h2 className="sec-title txt-white">
                ¿Deseas Resolver Otra Consulta?
              </h2>
              <p className="sec-lead txt-muted-light">
                Nuestro equipo en Cayma responde tus dudas puntuales antes de
                programar tu cita.
              </p>
            </div>

            <div className="faq-support-grid max-w-[56rem] mx-auto">
              <div className="faq-support-card cut-80">
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 text-xl font-extrabold txt-ink">
                    Atención Rápida Por WhatsApp
                  </h3>
                  <p className="m-0 text-base txt-body">
                    Consulta disponibilidad de horarios, preparación o viajes
                    desde otra ciudad al +51 960 928 384.
                  </p>
                </div>
                <a
                  href={directConsultWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-btn ref-btn--wa"
                >
                  <span>Consultar WhatsApp</span>
                  <span className="ref-btn-circle" aria-hidden="true">
                    <svg className="size-4 fill-current" viewBox="0 0 24 24">
                      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.53 0 .21 5.32.21 11.86c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.83 11.83 0 0 0 5.7 1.45h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.42-8.44ZM12.08 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.78.99 1.01-3.68-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.44 9.91-9.89 9.91Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                  </span>
                </a>
              </div>

              <div className="faq-support-card cut-80">
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 text-xl font-extrabold txt-ink">
                    Reserva Y Ubicación En Cayma
                  </h3>
                  <p className="m-0 text-base txt-body">
                    Revisa el mapa interactivo de Urb. León XIII K-8 y envíanos
                    tu solicitud de cita presencial.
                  </p>
                </div>
                <Link href="/contactanos" className="ref-btn">
                  <span>Ir A Contáctanos</span>
                  <span className="ref-btn-circle" aria-hidden="true">
                    <svg
                      className="size-3.5"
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

      <ClinicPageFooter activePage="faqs" />
    </div>
  );
}
