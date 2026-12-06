"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { SiteHeader } from "@/components/layout/site-header";
import { SERVICE_CATALOGS } from "@/components/services/services-data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import {
  PORTFOLIO_CASES,
  PORTFOLIO_FILTER_CATEGORIES,
  PORTFOLIO_FOOTER_SERVICES,
  type PortfolioCategoryKey,
} from "./portfolio-data";
import "./portfolio-prototype.css";

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function PortfolioView() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [animReady, setAnimReady] = useState(false);
  const [activeFilter, setActiveFilter] = useState<PortfolioCategoryKey>("all");
  const [peekingMap, setPeekingMap] = useState<Record<string, boolean>>({});

  const [modalOpen, setModalOpen] = useState(false);
  const [currentCaseIdx, setCurrentCaseIdx] = useState(0);
  const [modalSplit, setModalSplit] = useState(50);
  const [vectorsActive, setVectorsActive] = useState(false);

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [formStatus, setFormStatus] = useState("");

  const comparatorRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const visibleIndices = useMemo(() => {
    const indices: number[] = [];
    PORTFOLIO_CASES.forEach((item, idx) => {
      if (activeFilter === "all" || item.category === activeFilter) {
        indices.push(idx);
      }
    });
    return indices;
  }, [activeFilter]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rafId = requestAnimationFrame(() => {
      setAnimReady(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !animReady) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-inview");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );

    const targets = root.querySelectorAll<HTMLElement>(
      ".text-anime-2:not(.is-inview), .wow-up:not(.is-inview)"
    );
    targets.forEach((el) => {
      if (!el.hasAttribute("hidden")) {
        revealObserver.observe(el);
      }
    });

    return () => revealObserver.disconnect();
  }, [activeFilter, animReady]);

  const activeCase = PORTFOLIO_CASES[currentCaseIdx] ?? PORTFOLIO_CASES[0];

  const toggleCardPeek = useCallback((slug: string) => {
    setPeekingMap((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  }, []);

  const openCaseModal = useCallback((idx: number) => {
    setCurrentCaseIdx(idx);
    setVectorsActive(false);
    setModalSplit(50);
    setModalOpen(true);
  }, []);

  const closeCaseModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const toggleVectors = useCallback(() => {
    setVectorsActive((prev) => {
      const next = !prev;
      setModalSplit(next ? 0 : 50);
      return next;
    });
  }, []);

  const stepModalCase = useCallback(
    (delta: number) => {
      const pool =
        visibleIndices.length > 0
          ? visibleIndices
          : PORTFOLIO_CASES.map((_, idx) => idx);
      const curPos = Math.max(0, pool.indexOf(currentCaseIdx));
      const nextPos = (curPos + delta + pool.length) % pool.length;
      const nextIdx = pool[nextPos] ?? 0;
      setCurrentCaseIdx(nextIdx);
      setModalSplit(vectorsActive ? 0 : 50);
    },
    [currentCaseIdx, vectorsActive, visibleIndices]
  );

  const updateComparatorFromClientX = useCallback((clientX: number) => {
    const el = comparatorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = clampPercent(((clientX - rect.left) / rect.width) * 100);
    setVectorsActive(false);
    setModalSplit(pct);
  }, []);

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = patientName.trim();
    const cleanPhone = patientPhone.trim();
    const message =
      "Buen día Dra. Gabriela, revisé su Portafolio de casos clínicos y deseo agendar una evaluación." +
      (cleanName ? ` Soy ${cleanName}.` : "") +
      (cleanPhone ? ` Mi contacto: ${cleanPhone}.` : "");
    setFormStatus("Abriendo WhatsApp con tu solicitud personalizada...");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const posInVisible = visibleIndices.indexOf(currentCaseIdx);
  const modalCounterLabel =
    posInVisible >= 0
      ? `Caso ${posInVisible + 1} de ${visibleIndices.length}`
      : `Caso ${currentCaseIdx + 1} de ${PORTFOLIO_CASES.length}`;

  const modalWaHref = buildWhatsAppUrl(
    `Buen día Dra. Gabriela, vi el caso clínico de ${activeCase.modalTitle} en su Portafolio y me gustaría consultar una evaluación personalizada.`
  );

  const floatingWaHref = buildWhatsAppUrl(
    "Buen día Dra. Gabriela, vi su Portafolio de casos clínicos y deseo agendar una evaluación."
  );

  return (
    <div
      ref={rootRef}
      data-anim-ready={animReady ? "true" : "false"}
      className="portfolio-ref-root"
    >
      <SiteHeader
        activeNav="portafolio"
        ctaHref="#evaluacion"
        contactHref="#footer-contacto"
      />

      <main id="portafolio-main">
        {/* Bloque 1: Cabecera compacta */}
        <section
          id="portafolio-inicio"
          aria-label="Presentación del portafolio clínico"
          className="portfolio-hero"
        >
          <div className="ref-container">
            <nav
              aria-label="Ruta de navegación"
              className="portfolio-breadcrumb mb-3 wow-up"
            >
              <Link href="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <span>Portafolio</span>
            </nav>

            <div className="flex flex-col gap-3 max-w-[44rem]">
              <h1 className="portfolio-h1 text-anime-2">
                Portafolio de Casos Clínicos
              </h1>
              <p className="m-0 text-base sm:text-lg txt-muted-light wow-up">
                Resultados reales en cirugía maxilofacial, armonización facial y
                contorno corporal en Arequipa.
              </p>
            </div>
          </div>
        </section>

        {/* Bloque 2: Barra de filtros por especialidad */}
        <div id="catalogo-casos" className="portfolio-toolbar-band">
          <div className="ref-container">
            <div className="portfolio-toolbar wow-up">
              <div
                role="group"
                aria-label="Filtrar casos por especialidad"
                className="filter-pills-row"
              >
                {PORTFOLIO_FILTER_CATEGORIES.map((cat) => {
                  const isSelected = activeFilter === cat.id;
                  return (
                    <Button
                      key={cat.id}
                      type="button"
                      variant="ghost"
                      data-filter-btn={cat.id}
                      aria-pressed={isSelected}
                      onClick={() => setActiveFilter(cat.id)}
                      className="filter-pill-btn"
                    >
                      <span className="filter-pill-check" aria-hidden="true">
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
                  );
                })}
              </div>

              <div className="toolbar-right-controls">
                <span
                  id="portfolio-count-top"
                  aria-live="polite"
                  className="text-sm font-semibold txt-body"
                >
                  Mostrando {visibleIndices.length} de {PORTFOLIO_CASES.length}{" "}
                  casos
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bloque 3: Grilla curada de 16 casos en formato nativo 4:5 */}
        <section
          aria-label="Galería de casos clínicos antes y después"
          className="sec-soft py-12 sm:py-16"
        >
          <div className="ref-container">
            <div id="cases-grid" className="cases-grid">
              {PORTFOLIO_CASES.map((item, idx) => {
                const isVisible =
                  activeFilter === "all" || item.category === activeFilter;
                const isPeeking = Boolean(peekingMap[item.slug]);
                const visibleOrder = Math.max(0, visibleIndices.indexOf(idx));
                const cardDelayMs = (visibleOrder % 3) * 140;

                return (
                  <article
                    key={item.slug}
                    data-case-card={item.slug}
                    data-case-index={idx}
                    data-category={item.category}
                    data-peek-before={isPeeking ? "true" : "false"}
                    hidden={!isVisible}
                    inert={!isVisible}
                    style={
                      {
                        "--wow-delay": `${cardDelayMs}ms`,
                      } as React.CSSProperties
                    }
                    className="case-card cut-80 wow-up"
                  >
                    <div className="case-media-stage">
                      <Image
                        src={item.afterSrc}
                        alt={`Resultado después de ${item.modalTitle} · Dra. Gabriela Delgado`}
                        fill
                        priority={idx < 3}
                        sizes="(min-width: 1088px) 31vw, (min-width: 768px) 46vw, 94vw"
                        className="case-img"
                      />
                      <div className="case-before-layer" aria-hidden="true">
                        <Image
                          src={item.beforeSrc}
                          alt=""
                          fill
                          sizes="(min-width: 1088px) 31vw, (min-width: 768px) 46vw, 94vw"
                          className="case-img"
                        />
                      </div>

                      <div className="case-top-bar">
                        <Button
                          type="button"
                          variant="ghost"
                          data-peek-btn={item.slug}
                          aria-pressed={isPeeking}
                          aria-label={`Ver ${isPeeking ? "después" : "antes"} en ${item.cardTitle}`}
                          onClick={() => toggleCardPeek(item.slug)}
                          className="case-peek-btn"
                        >
                          <span>{isPeeking ? "Ver Después" : "Ver Antes"}</span>
                        </Button>
                      </div>
                    </div>

                    <div className="case-card-body">
                      <div className="case-card-meta">
                        <span>{item.categoryLabel}</span>
                        <span className="case-dot-sep" aria-hidden="true" />
                        <span className="case-meta-time">{item.recovery}</span>
                      </div>
                      <h3 className="case-card-title">{item.cardTitle}</h3>
                      <p className="case-card-goal">{item.cardGoal}</p>
                      <div className="case-card-actions">
                        <Button
                          type="button"
                          variant="ghost"
                          data-open-case={idx}
                          onClick={() => openCaseModal(idx)}
                          className="case-open-btn"
                        >
                          <span>Estudio del caso</span>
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
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="catalog-end-banner cut-50 wow-up">
              <div className="flex flex-col gap-1">
                <div
                  id="portfolio-count-bottom"
                  className="text-sm font-bold txt-sapphire"
                >
                  {visibleIndices.length} de {PORTFOLIO_CASES.length} casos
                  clínicos visibles
                </div>
                <p className="m-0 text-base txt-body">
                  ¿Dudas sobre qué técnica elegir? Evaluamos tu caso frente al
                  espejo en consulta.
                </p>
              </div>
              <div className="shrink-0">
                <a href="#evaluacion" className="ref-btn ref-btn--gold">
                  <span>Orientación En Consulta</span>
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
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Bloque de cierre: Evaluación médica personalizada */}
        <section
          aria-label="Agendar evaluación médica en Arequipa"
          className="sec-white py-12 sm:py-16"
        >
          <div className="ref-container">
            <div className="booking-two-col">
              <div className="flex flex-col gap-4">
                <h2 className="sec-title txt-ink text-anime-2">
                  Cada Rostro Tiene Su Propia Proporción
                </h2>
                <p className="m-0 text-base sm:text-lg txt-body wow-up">
                  Tu plan médico se define evaluando tu estructura ósea, piel e
                  historial en consultorio.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div
                    style={{ "--wow-delay": "0ms" } as React.CSSProperties}
                    className="p-6 rounded-xl sec-soft wow-up"
                  >
                    <div className="text-lg font-extrabold txt-ink">
                      +18 años
                    </div>
                    <div className="text-sm txt-body">
                      Experiencia quirúrgica
                    </div>
                  </div>
                  <div
                    style={{ "--wow-delay": "160ms" } as React.CSSProperties}
                    className="p-6 rounded-xl sec-soft wow-up"
                  >
                    <div className="text-lg font-extrabold txt-ink">
                      8000+ casos
                    </div>
                    <div className="text-sm txt-body">
                      Procedimientos exitosos
                    </div>
                  </div>
                </div>
              </div>

              <div
                id="evaluacion"
                style={{ "--wow-delay": "120ms" } as React.CSSProperties}
                className="sec-navy cut-100 p-6 sm:p-8 flex flex-col gap-4 wow-up"
              >
                <h2 className="m-0 text-2xl sm:text-3xl font-extrabold uppercase txt-white">
                  Agenda Tu Evaluación
                </h2>
                <p className="m-0 text-sm sm:text-base txt-muted-light">
                  Urb. León XIII K-8, Cayma, Arequipa · Atención previa cita
                </p>
                <form
                  id="portfolio-booking-form"
                  onSubmit={handleBookingSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pf-name" className="detail-form-label">
                        Nombre completo
                      </Label>
                      <Input
                        id="pf-name"
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Ej. Valeria Paredes"
                        className="detail-form-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pf-phone" className="detail-form-label">
                        WhatsApp o teléfono
                      </Label>
                      <Input
                        id="pf-phone"
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="Ej. +51 960 928 384"
                        className="detail-form-input"
                      />
                    </div>
                  </div>
                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="ghost"
                      className="ref-btn ref-btn--gold"
                    >
                      <span>Agendar Por WhatsApp</span>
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
                    </Button>
                  </div>
                  {formStatus ? (
                    <p
                      id="pf-form-status"
                      role="status"
                      className="m-0 text-xs font-semibold txt-white"
                    >
                      {formStatus}
                    </p>
                  ) : null}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer de 4 columnas idéntico a Home */}
      <footer id="footer-contacto" className="ref-main-footer">
        <div className="ref-container">
          <div className="ref-footer-grid">
            <div className="ref-footer-brand-col">
              <Link
                href="/"
                className="inline-flex flex-col items-center gap-3 text-center no-underline txt-white"
              >
                <Image
                  src="/brand/isotipo-dra-gabriela-blanco-dorado.png"
                  alt="Emblema Dra. Gabriela Delgado Clínica Multiestética"
                  width={96}
                  height={96}
                  className="size-24 object-contain select-none"
                />
                <span className="w-full flex flex-col items-center gap-1 text-center">
                  <span className="w-full text-center text-xl font-bold leading-tight txt-white">
                    DRA. GABRIELA DELGADO
                  </span>
                  <span className="w-full text-center text-sm font-medium uppercase txt-muted-light">
                    Clínica Multiestética
                  </span>
                </span>
              </Link>

              <ul
                aria-label="Redes sociales"
                className="m-0 mt-7 p-0 list-none flex items-center gap-2"
              >
                <li>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Dra. Gabriela Delgado"
                    className="ref-social-btn"
                  >
                    <svg
                      className="size-6 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Dra. Gabriela Delgado"
                    className="ref-social-btn"
                  >
                    <svg
                      className="size-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle
                        cx="17.5"
                        cy="6.5"
                        r="1"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok Dra. Gabriela Delgado"
                    className="ref-social-btn"
                  >
                    <svg
                      className="size-6 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M16.6 5.8A4.3 4.3 0 0 1 15.2 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4c-1.1 0-2.2-.6-3-1.6Z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Dra. Gabriela Delgado"
                    className="ref-social-btn"
                  >
                    <svg
                      className="size-6 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M6.9 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM5.2 10h3.4v10H5.2V10Zm5.5 0h3.2v1.4h.1c.5-.9 1.6-1.7 3.3-1.7 3.5 0 4.2 2.3 4.2 5.3V20h-3.4v-4.4c0-1.1 0-2.4-1.5-2.4s-1.7 1.2-1.7 2.3V20h-3.4V10Z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="ref-footer-heading font-bold">Menú</h3>
              <ul className="m-0 p-0 list-none space-y-1">
                <li>
                  <Link
                    href={SERVICE_CATALOGS.facial.href}
                    className="ref-footer-link"
                  >
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link href="/quien-soy" className="ref-footer-link">
                    ¿Quién soy?
                  </Link>
                </li>
                <li>
                  <a href="#portafolio-inicio" className="ref-footer-link">
                    Portafolio
                  </a>
                </li>
                <li>
                  <Link href="/faqs" className="ref-footer-link min-w-11">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/contactanos" className="ref-footer-link">
                    Contáctanos
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="ref-footer-heading font-bold">Servicios</h3>
              <ul className="m-0 p-0 list-none space-y-1">
                {PORTFOLIO_FOOTER_SERVICES.map((svc) => (
                  <li key={svc.href}>
                    <Link href={svc.href} className="ref-footer-link">
                      {svc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="ref-footer-heading font-bold">Contáctanos</h3>
              <ul className="m-0 p-0 list-none space-y-6 text-base txt-white">
                <li className="flex items-start gap-4">
                  <svg
                    className="size-6 mt-0.5 shrink-0 txt-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.2a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="leading-relaxed">
                    {SITE_CONFIG.whatsappDisplay}
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <svg
                    className="size-6 mt-0.5 shrink-0 txt-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 7L2 7" />
                  </svg>
                  <span className="leading-relaxed break-all">
                    {SITE_CONFIG.contactEmail}
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <svg
                    className="size-6 mt-0.5 shrink-0 txt-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0c0 4.9 6.5 10.5 6.5 10.5Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span className="leading-relaxed">
                    Urb. León XIII K-8, Cayma - Arequipa, Perú
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="ref-footer-copy">
            <p className="m-0">
              Copyright 2026 Dra. Gabriela Delgado · Clínica Multiestética.
              Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Barra rápida inferior móvil */}
      <nav aria-label="Barra rápida móvil" className="ref-bottom-nav">
        <a
          href="#catalogo-casos"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          <span>Casos</span>
        </a>
        <Link
          href={SERVICE_CATALOGS.facial.href}
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z" />
          </svg>
          <span>Servicios</span>
        </Link>
        <a
          href={floatingWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.2a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>WhatsApp</span>
        </a>
        <a
          href="#evaluacion"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-gold"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span>Agendar</span>
        </a>
      </nav>

      {/* Botón flotante WhatsApp */}
      <a
        id="wa-float-btn"
        href={floatingWaHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Clínica Multiestética"
        className="ref-wa-floating"
      >
        <svg
          className="size-7 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.53 0 .21 5.32.21 11.86c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.83 11.83 0 0 0 5.7 1.45h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.42-8.44ZM12.08 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.78.99 1.01-3.68-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.44 9.91-9.89 9.91Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>

      {/* Bloque 4: Modal inmersivo "Estudio Anatómico del Caso" */}
      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          if (!open) closeCaseModal();
        }}
      >
        <DialogPortal>
          <DialogOverlay className="portfolio-modal-overlay" />
          <DialogPrimitive.Popup
            id="case-modal-panel"
            aria-labelledby="modal-case-title"
            onKeyDown={(e) => {
              const activeId = (document.activeElement as HTMLElement | null)
                ?.id;
              if (activeId === "modal-slider-handle") return;
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                stepModalCase(-1);
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                stepModalCase(1);
              }
            }}
            className="portfolio-modal-root case-modal-panel cut-80"
          >
            <div className="case-modal-topbar">
              <div className="flex items-center gap-2">
                <Button
                  id="modal-prev-btn"
                  type="button"
                  variant="ghost"
                  aria-label="Caso clínico anterior"
                  onClick={() => stepModalCase(-1)}
                  className="modal-nav-btn"
                >
                  <svg
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                  <span>Anterior</span>
                </Button>
                <Button
                  id="modal-next-btn"
                  type="button"
                  variant="ghost"
                  aria-label="Siguiente caso clínico"
                  onClick={() => stepModalCase(1)}
                  className="modal-nav-btn"
                >
                  <span>Siguiente</span>
                  <svg
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Button>
                <span
                  id="modal-counter"
                  className="hidden sm:inline-block pl-2 text-xs font-semibold txt-muted-light"
                >
                  {modalCounterLabel}
                </span>
              </div>

              <Button
                id="modal-close-btn"
                type="button"
                variant="ghost"
                aria-label="Cerrar estudio del caso"
                onClick={closeCaseModal}
                className="modal-close-btn"
              >
                <span>Cerrar</span>
                <svg
                  className="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </Button>
            </div>

            <div className="case-modal-scroll">
              <div className="case-modal-body">
              <div>
                <div
                  id="modal-comparator"
                  ref={comparatorRef}
                  data-vectors={vectorsActive ? "true" : "false"}
                  style={{ ["--modal-split" as string]: `${modalSplit}%` }}
                  onPointerDown={(e) => {
                    draggingRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateComparatorFromClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (draggingRef.current) {
                      updateComparatorFromClientX(e.clientX);
                    }
                  }}
                  onPointerUp={() => {
                    draggingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    draggingRef.current = false;
                  }}
                  className="modal-comparator-wrap cut-80"
                >
                  <Image
                    key={`${activeCase.slug}-after`}
                    src={activeCase.afterSrc}
                    alt={`Resultado clínico después de ${activeCase.modalTitle}`}
                    fill
                    sizes="(min-width: 900px) 460px, 92vw"
                    className="modal-comp-img"
                  />
                  <div className="modal-comp-before" aria-hidden="true">
                    <Image
                      key={`${activeCase.slug}-before`}
                      src={activeCase.beforeSrc}
                      alt=""
                      fill
                      sizes="(min-width: 900px) 460px, 92vw"
                      className="modal-comp-img"
                    />
                  </div>

                  <div
                    id="modal-vectors-layer"
                    className="modal-vectors-layer"
                    aria-hidden="true"
                  >
                    <div
                      id="modal-vector-box"
                      className="vector-bracket-box"
                      style={
                        {
                          "--bx": `${activeCase.box.x}%`,
                          "--by": `${activeCase.box.y}%`,
                          "--bw": `${activeCase.box.w}%`,
                          "--bh": `${activeCase.box.h}%`,
                        } as React.CSSProperties
                      }
                    >
                      <span className="vector-corner vector-corner--tl" />
                      <span className="vector-corner vector-corner--tr" />
                      <span className="vector-corner vector-corner--bl" />
                      <span className="vector-corner vector-corner--br" />
                      <span className="vector-midline" />
                    </div>
                    <span
                      id="modal-pin-1"
                      className="vector-pin"
                      style={{
                        left: `${activeCase.pins[0].x}%`,
                        top: `${activeCase.pins[0].y}%`,
                      }}
                    >
                      1
                    </span>
                    <span
                      id="modal-pin-2"
                      className="vector-pin"
                      style={{
                        left: `${activeCase.pins[1].x}%`,
                        top: `${activeCase.pins[1].y}%`,
                      }}
                    >
                      2
                    </span>
                  </div>

                  <div className="modal-corner-labels" aria-hidden="true">
                    <span className="case-pill modal-before-badge">Antes</span>
                    <span className="case-pill case-pill--gold">Después</span>
                  </div>

                  <div className="modal-slider-divider" aria-hidden="true" />

                  <Button
                    id="modal-slider-handle"
                    type="button"
                    variant="ghost"
                    role="slider"
                    tabIndex={vectorsActive ? -1 : 0}
                    aria-label="Deslizar para comparar antes y después"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={modalSplit}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        setVectorsActive(false);
                        setModalSplit((prev) => clampPercent(prev - 5));
                      } else if (e.key === "ArrowRight") {
                        e.preventDefault();
                        setVectorsActive(false);
                        setModalSplit((prev) => clampPercent(prev + 5));
                      } else if (e.key === "Home") {
                        e.preventDefault();
                        setVectorsActive(false);
                        setModalSplit(0);
                      } else if (e.key === "End") {
                        e.preventDefault();
                        setVectorsActive(false);
                        setModalSplit(100);
                      }
                    }}
                    className="modal-slider-knob"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      aria-hidden="true"
                    >
                      <path d="m9 18-6-6 6-6" />
                      <path d="m15 6 6 6-6 6" />
                    </svg>
                  </Button>
                </div>

                <div className="modal-vector-bar">
                  <Button
                    id="modal-vectors-btn"
                    type="button"
                    variant="ghost"
                    role="switch"
                    aria-checked={vectorsActive}
                    onClick={toggleVectors}
                    className="vector-toggle-btn"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      aria-hidden="true"
                    >
                      <path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
                    </svg>
                    <span>
                      {vectorsActive
                        ? "Ocultar vectores"
                        : "Vectores de armonía"}
                    </span>
                  </Button>
                  <span className="text-xs font-medium txt-body">
                    Desliza para comparar
                  </span>
                </div>

                <ul
                  id="modal-vector-callouts"
                  hidden={!vectorsActive}
                  className="vector-callouts-list"
                >
                  <li className="vector-callout-item">
                    <span className="vector-callout-num">1</span>
                    <span>{activeCase.pins[0].label}</span>
                  </li>
                  <li className="vector-callout-item">
                    <span className="vector-callout-num">2</span>
                    <span>{activeCase.pins[1].label}</span>
                  </li>
                </ul>
              </div>

              <div className="modal-sheet">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold txt-sapphire">
                    <span>{activeCase.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCase.milestone}</span>
                  </div>
                  <DialogTitle
                    id="modal-case-title"
                    className="m-0 text-2xl sm:text-3xl font-extrabold leading-tight tracking-normal txt-ink"
                  >
                    {activeCase.modalTitle}
                  </DialogTitle>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-xs font-bold txt-sapphire">Objetivo</div>
                  <p className="m-0 text-base txt-ink font-medium">
                    {activeCase.patientGoal}
                  </p>
                </div>

                <div className="modal-spec-grid">
                  <div className="modal-spec-chip">
                    <span className="text-xs font-semibold txt-body">
                      Modalidad
                    </span>
                    <span className="text-sm font-bold txt-ink">
                      {activeCase.modality}
                    </span>
                  </div>
                  <div className="modal-spec-chip">
                    <span className="text-xs font-semibold txt-body">
                      Duración
                    </span>
                    <span className="text-sm font-bold txt-ink">
                      {activeCase.duration}
                    </span>
                  </div>
                  <div className="modal-spec-chip">
                    <span className="text-xs font-semibold txt-body">
                      Retorno
                    </span>
                    <span className="text-sm font-bold txt-ink">
                      {activeCase.recovery}
                    </span>
                  </div>
                </div>

                <div className="modal-note-box">
                  <div className="text-xs font-bold txt-sapphire">
                    Criterio anatómico
                  </div>
                  <p className="m-0 text-sm sm:text-base txt-body">
                    {activeCase.doctorNote}
                  </p>
                  <p className="m-0 pt-1 text-sm font-semibold txt-ink">
                    «{activeCase.patientQuote}»
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    id="modal-wa-cta"
                    href={modalWaHref}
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

                  <Link
                    id="modal-service-link"
                    href={activeCase.serviceHref}
                    onClick={closeCaseModal}
                    className="modal-secondary-link"
                  >
                    <span>Ver servicio</span>
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </DialogPrimitive.Popup>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
