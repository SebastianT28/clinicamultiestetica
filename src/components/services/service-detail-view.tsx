"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import {
  getRelatedServices,
  SERVICE_CATALOGS,
  type ServiceDetailItem,
} from "./services-data";
import { ServicesShell } from "./services-shell";

type ClinicalTabKey = "candidato" | "pasos" | "recuperacion";

interface ServiceDetailViewProps {
  service: ServiceDetailItem;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const catMeta = SERVICE_CATALOGS[service.catalog];
  const related = getRelatedServices(service.slug, 3);

  const baWidgetRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const [baPos, setBaPos] = useState<number>(50);
  const [activeTab, setActiveTab] = useState<ClinicalTabKey>("candidato");
  const [recoveryIdx, setRecoveryIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const clampBa = (pct: number) => Math.max(10, Math.min(90, Math.round(pct)));

  const updateFromClientX = (clientX: number) => {
    const widget = baWidgetRef.current;
    if (!widget) return;
    const rect = widget.getBoundingClientRect();
    if (rect.width <= 0) return;
    setBaPos(clampBa(((clientX - rect.left) / rect.width) * 100));
  };

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = patientName.trim() || "Paciente";
    const cleanPhone = patientPhone.trim();
    const phonePart = cleanPhone ? ` (${cleanPhone})` : "";
    const msg = `Buen día, soy ${cleanName}${phonePart} y deseo agendar una evaluación para ${service.name} con la Dra. Gabriela Delgado.`;
    setFormStatus(
      `Listo para enviar a WhatsApp (${SITE_CONFIG.whatsappDisplay}): ${msg}`
    );
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const activeRecovery = service.recovery[recoveryIdx] ?? service.recovery[0];

  return (
    <ServicesShell
      activeCatalogId={service.catalog}
      activeServiceSlug={service.slug}
      activeServiceName={service.name}
    >
      {/* 1. CABECERA DE SUBPÁGINA CON MIGAS DE PAN CLICABLES AL CATÁLOGO */}
      <section aria-label={service.name} className="ref-page-header">
        <Image
          src={catMeta.bannerSrc}
          alt={service.name}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="ref-page-header-img"
        />
        <div className="ref-page-header-veil" aria-hidden="true" />
        <div className="ref-container">
          <div className="ref-page-header-box">
            <h1 className="ref-page-h1">{service.name}</h1>
            <nav aria-label="Ruta de navegación">
              <ol className="ref-breadcrumb">
                <li>
                  <Link href={catMeta.href} className="ref-breadcrumb-btn">
                    {catMeta.title}
                  </Link>
                </li>
                <li aria-hidden="true" className="txt-ink">
                  /
                </li>
                <li>
                  <span aria-current="page" className="ref-breadcrumb-current">
                    {service.name}
                  </span>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 2. RESUMEN EDITORIAL CONCISO + CINTA MINIMALISTA DE 4 DATOS CLAVE */}
      <section className="sec-white py-12 sm:py-16">
        <div className="ref-container">
          <div className="detail-two-col">
            <div className="flex flex-col items-start gap-6">
              <h2 className="sec-title txt-ink">{service.focusTitle}</h2>
              <p className="m-0 text-base sm:text-lg leading-relaxed txt-body">
                {service.summary}
              </p>
              <div className="pt-1">
                <a href="#evaluacion" className="ref-btn">
                  <span>Evaluar Mi Caso</span>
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

            <div className="detail-hero-photo cut-100 img-sheen">
              <Image
                src={service.imageSrc}
                alt={`${service.name} en Clínica Multiestética`}
                fill
                loading="eager"
                sizes="(min-width: 1280px) 580px, (min-width: 992px) 48vw, 94vw"
                className="catalog-card-img"
              />
            </div>
          </div>

          <div
            aria-label="Ficha rápida del procedimiento"
            className="specs-strip cut-50"
          >
            {service.specs.map((sp) => (
              <div key={sp.label} className="spec-cell">
                <div className="text-xs font-bold uppercase txt-sapphire mb-1">
                  {sp.label}
                </div>
                <div className="text-base font-bold txt-ink">{sp.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPARADOR INTERACTIVO DESLIZABLE 50/50 ANTES / DESPUÉS */}
      <section
        aria-label="Resultado clínico antes y después"
        className="sec-navy py-12 sm:py-16"
      >
        <div className="ref-container">
          <div className="detail-two-col">
            <div
              id="ba-widget"
              ref={baWidgetRef}
              className="ba-comparator cut-80"
              style={{ ["--ba-pos" as string]: `${baPos}%` }}
              onPointerDown={(e) => {
                draggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) {
                  updateFromClientX(e.clientX);
                }
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
            >
              <Image
                src={service.beforeSrc}
                alt={`Antes de ${service.name}`}
                fill
                sizes="(min-width: 992px) 50vw, 100vw"
                className="catalog-card-img select-none pointer-events-none"
              />
              <div className="ba-after-layer">
                <Image
                  src={service.afterSrc}
                  alt={`Después de ${service.name}`}
                  fill
                  sizes="(min-width: 992px) 50vw, 100vw"
                  className="catalog-card-img select-none pointer-events-none"
                />
              </div>
              <span className="ba-pill-tag ba-pill-before">Antes</span>
              <span className="ba-pill-tag ba-pill-after">Después</span>
              <div className="ba-divider-line" aria-hidden="true" />
              <Button
                id="ba-slider-handle"
                type="button"
                variant="ghost"
                role="slider"
                aria-label="Deslizar para comparar antes y después"
                aria-valuemin={10}
                aria-valuemax={90}
                aria-valuenow={baPos}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    setBaPos((prev) => clampBa(prev - 5));
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    setBaPos((prev) => clampBa(prev + 5));
                  }
                }}
                className="ba-handle-btn"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="m9 7-5 5 5 5" />
                  <path d="m15 7 5 5-5 5" />
                </svg>
              </Button>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="sec-title txt-white">Cambios Clínicos Naturales</h2>
              <ul className="m-0 p-0 list-none flex flex-col gap-4">
                {service.baResults.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="ba-check-badge">
                      <svg
                        className="size-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        aria-hidden="true"
                      >
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    </span>
                    <span className="text-base leading-relaxed txt-white">
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="m-0 text-sm txt-muted-light">
                Desliza el control central hacia los lados para comparar la
                evolución anatómica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPLORADOR CLÍNICO INTERACTIVO EN 3 PESTAÑAS MINIMALISTAS */}
      <section
        aria-label="Guía interactiva del servicio"
        className="sec-white py-12 sm:py-16"
      >
        <div className="ref-container">
          <div className="text-center max-w-[44rem] mx-auto mb-8 flex flex-col items-center gap-4">
            <h2 className="sec-title txt-ink">Guía Del Procedimiento</h2>
            <div
              role="tablist"
              aria-label="Información clínica por pestañas"
              className="clinical-tabs-bar"
            >
              <Button
                type="button"
                variant="ghost"
                role="tab"
                data-ctab="candidato"
                aria-selected={activeTab === "candidato"}
                onClick={() => setActiveTab("candidato")}
                className="clinical-tab-btn"
              >
                ¿Soy candidato(a)?
              </Button>
              <Button
                type="button"
                variant="ghost"
                role="tab"
                data-ctab="pasos"
                aria-selected={activeTab === "pasos"}
                onClick={() => setActiveTab("pasos")}
                className="clinical-tab-btn"
              >
                ¿Cómo se realiza?
              </Button>
              <Button
                type="button"
                variant="ghost"
                role="tab"
                data-ctab="recuperacion"
                aria-selected={activeTab === "recuperacion"}
                onClick={() => setActiveTab("recuperacion")}
                className="clinical-tab-btn"
              >
                Recuperación
              </Button>
            </div>
          </div>

          <div
            id="ctab-panel-candidato"
            role="tabpanel"
            hidden={activeTab !== "candidato"}
            inert={activeTab !== "candidato"}
          >
            <div className="candidates-grid">
              {service.candidates.map((c) => (
                <div key={c} className="candidate-card cut-36">
                  <span className="candidate-check-badge">
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <p className="m-0 text-base font-medium leading-relaxed txt-ink">
                    {c}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="ctab-panel-pasos"
            role="tabpanel"
            hidden={activeTab !== "pasos"}
            inert={activeTab !== "pasos"}
          >
            <div className="steps-3col">
              {service.steps.map((st, idx) => (
                <article key={st.title} className="step-card cut-50">
                  <span className="step-stage-pill">Etapa {idx + 1}</span>
                  <h3 className="m-0 text-xl font-bold txt-ink">{st.title}</h3>
                  <p className="m-0 text-base leading-relaxed txt-body">
                    {st.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div
            id="ctab-panel-recuperacion"
            role="tabpanel"
            hidden={activeTab !== "recuperacion"}
            inert={activeTab !== "recuperacion"}
          >
            <div className="recovery-layout">
              <div
                role="tablist"
                aria-label="Fases de recuperación"
                className="flex flex-col gap-2"
              >
                {service.recovery.map((rc, idx) => (
                  <Button
                    key={rc.phase}
                    type="button"
                    variant="ghost"
                    role="tab"
                    data-rec-idx={idx}
                    aria-selected={recoveryIdx === idx}
                    onClick={() => setRecoveryIdx(idx)}
                    className="rec-phase-btn"
                  >
                    <span>{rc.phase}</span>
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  </Button>
                ))}
              </div>
              <div className="rec-detail-card cut-50 flex flex-col gap-4">
                <div>
                  <div className="text-xs font-bold uppercase txt-sapphire mb-1">
                    Qué esperar en esta fase
                  </div>
                  <p
                    id="rec-expect-txt"
                    className="m-0 text-lg font-semibold leading-relaxed txt-ink"
                  >
                    {activeRecovery.expect}
                  </p>
                </div>
                <div className="pt-4 rec-care-divider">
                  <div className="text-xs font-bold uppercase txt-sapphire mb-1">
                    Cuidado clave recomendado
                  </div>
                  <p
                    id="rec-care-txt"
                    className="m-0 text-base leading-relaxed txt-body"
                  >
                    {activeRecovery.care}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONSULTAS FRECUENTES DEL SERVICIO + RESERVA DIRECTA */}
      <section className="sec-white py-12 sm:py-16 detail-faq-section">
        <div className="ref-container">
          <div className="detail-two-col detail-two-col--top">
            <div className="flex flex-col gap-6">
              <h2 className="sec-title sec-title--compact txt-ink">
                Consultas De Este Servicio
              </h2>
              <div
                id="detail-faq-list"
                role="region"
                aria-label="Consultas frecuentes del servicio"
                className="flex flex-col gap-2"
              >
                {service.faqs.map((fq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={fq.q}
                      className="min-faq-item"
                      data-open={isOpen ? "true" : "false"}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        id={`sfaq-btn-${idx}`}
                        aria-expanded={isOpen}
                        aria-controls={`sfaq-pan-${idx}`}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="min-faq-trigger"
                      >
                        <span>{fq.q}</span>
                        <svg
                          className="min-faq-plus"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M12 5v14" />
                          <path d="M5 12h14" />
                        </svg>
                      </Button>
                      <div
                        id={`sfaq-pan-${idx}`}
                        role="region"
                        aria-labelledby={`sfaq-btn-${idx}`}
                        inert={!isOpen}
                        className="min-faq-panel"
                      >
                        <div className="min-faq-inner">
                          <p className="m-0 px-4 pb-4 text-base leading-relaxed txt-body">
                            {fq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              id="evaluacion"
              className="sec-navy cut-100 p-6 sm:p-8 flex flex-col gap-4"
            >
              <h2 className="m-0 text-2xl sm:text-3xl font-extrabold uppercase txt-white">
                Agenda Tu Evaluación
              </h2>
              <p className="m-0 text-sm sm:text-base txt-muted-light">
                Urb. León XIII K-8, Cayma, Arequipa · Atención previa cita
              </p>
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="det-name"
                      className="detail-form-label"
                    >
                      Nombre completo
                    </Label>
                    <Input
                      id="det-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Ej. Valeria Paredes"
                      className="detail-form-input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="det-phone"
                      className="detail-form-label"
                    >
                      WhatsApp o teléfono
                    </Label>
                    <Input
                      id="det-phone"
                      type="tel"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="Ej. +51 960 928 384"
                      className="detail-form-input"
                    />
                  </div>
                </div>
                <div className="pt-1">
                  <Button type="submit" variant="ghost" className="ref-btn ref-btn--gold">
                    <span>Enviar Por WhatsApp</span>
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
                {formStatus && (
                  <p role="status" className="m-0 text-xs font-semibold txt-white">
                    {formStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OTROS PROCEDIMIENTOS DEL MISMO CATÁLOGO */}
      <section
        aria-label="Otros procedimientos relacionados"
        className="py-12 sm:py-16 related-section"
      >
        <div className="ref-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="sec-title sec-title--compact txt-ink">
              Más En {catMeta.title}
            </h2>
            <Link href={catMeta.href} className="ref-btn self-start sm:self-auto">
              <span>Ver Catálogo Completo</span>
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
          <div className="catalog-grid">
            {related.map((rel) => (
              <article key={rel.slug}>
                <Link
                  href={rel.href}
                  aria-label={`Ver ${rel.name}`}
                  className="catalog-card-btn cut-80 img-sheen"
                >
                  <Image
                    src={rel.imageSrc}
                    alt={rel.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 704px) 50vw, 100vw"
                    className="catalog-card-img"
                  />
                  <div className="catalog-card-wash">
                    <h3 className="catalog-card-title">{rel.name}</h3>
                    <div className="flex justify-end">
                      <span className="ref-circle-btn" aria-hidden="true">
                        <svg
                          className="w-4 h-4"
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
