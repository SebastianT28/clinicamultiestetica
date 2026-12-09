"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { DeferredMapFrame } from "@/components/ui/deferred-map-frame";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { ClinicPageFooter } from "./clinic-page-footer";
import {
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_SATELLITE_EMBED_URL,
} from "./clinic-pages-data";
import "./clinic-pages.css";

export function ContactanosView() {
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientMsg, setPatientMsg] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const [mapMode, setMapMode] = useState<"street" | "sat">("street");

  const streetBtnRef = useRef<HTMLButtonElement | null>(null);
  const satBtnRef = useRef<HTMLButtonElement | null>(null);

  const directChannelWaHref = buildWhatsAppUrl(
    "Buen día Dra. Gabriela, deseo agendar una cita de valoración."
  );

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = patientName.trim();
    const cleanPhone = patientPhone.trim();
    const cleanMsg = patientMsg.trim();

    const message =
      "Buen día Dra. Gabriela, deseo solicitar una evaluación en Clínica Multiestética." +
      (cleanName ? ` Soy ${cleanName}.` : "") +
      (cleanPhone ? ` Mi teléfono: ${cleanPhone}.` : "") +
      (cleanMsg ? ` Consulta: ${cleanMsg}` : "");

    setFormStatus("Redirigiendo a WhatsApp con los datos de tu consulta...");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleMapTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = mapMode === "street" ? "sat" : "street";
      setMapMode(next);
      if (next === "street") streetBtnRef.current?.focus();
      else satBtnRef.current?.focus();
    }
  };

  const activeMapSrc =
    mapMode === "sat"
      ? GOOGLE_MAPS_SATELLITE_EMBED_URL
      : SITE_CONFIG.address.googleMapsEmbedUrl;

  return (
    <div className="clinic-pages-root">
      <SiteHeader activeNav="contactanos" ctaHref="#formulario-contacto" />

      <main id="contactanos-main">
        {/* Bloque 1: Portada oscura elegante */}
        <section
          id="inicio-pagina"
          aria-label="Encabezado de contacto"
          className="ref-page-hero ref-page-hero--contact"
        >
          <Image
            src="/images/paginas/portada-contactanos.webp"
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
              <h1 className="ref-page-h1">Contáctanos</h1>
              <nav aria-label="Ruta de navegación" className="ref-crumb-pill">
                <Link href="/">Inicio</Link>
                <span aria-hidden="true">/</span>
                <span className="ref-crumb-current">Contáctanos</span>
              </nav>
            </div>
          </div>
        </section>

        {/* Bloque 2: Canales directos sobre blanco + Formulario en azul noche (--c-night) */}
        <section
          id="canales-contacto"
          aria-label="Canales de atención y formulario de reserva"
          className="sec-white sec-pad"
        >
          <div className="ref-container">
            <div className="contact-main-grid">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h2 className="sec-title txt-ink">
                    Atención Personalizada En Arequipa
                  </h2>
                  <p className="sec-lead txt-body">
                    Si deseas agendar tu valoración o resolver dudas puntuales,
                    nuestro equipo te atiende directamente.
                  </p>
                </div>

                <div className="contact-cards-list">
                  <a
                    href={directChannelWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel-card"
                  >
                    <span className="contact-icon-badge" aria-hidden="true">
                      <svg
                        className="size-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.2a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-sm font-semibold txt-body">
                        WhatsApp y Citas
                      </span>
                      <span className="text-lg font-extrabold txt-ink">
                        {SITE_CONFIG.whatsappDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="contact-channel-card"
                  >
                    <span className="contact-icon-badge" aria-hidden="true">
                      <svg
                        className="size-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-10 7L2 7" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-sm font-semibold txt-body">
                        Envíanos un mensaje
                      </span>
                      <span className="text-lg font-extrabold txt-ink break-all">
                        {SITE_CONFIG.contactEmail}
                      </span>
                    </span>
                  </a>

                  <a
                    href={SITE_CONFIG.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel-card"
                  >
                    <span className="contact-icon-badge" aria-hidden="true">
                      <svg
                        className="size-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0c0 4.9 6.5 10.5 6.5 10.5Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-sm font-semibold txt-body">
                        Visita nuestra sede (previa cita)
                      </span>
                      <span className="text-lg font-extrabold txt-ink">
                        Urb. León XIII K-8, Cayma · Arequipa
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              <div
                id="formulario-contacto"
                className="contact-form-panel cut-100 flex flex-col gap-5"
              >
                <div className="flex flex-col gap-1">
                  <h2 className="contact-form-title">Solicitar Evaluación</h2>
                  <p className="contact-form-sub">
                    Completa tus datos y coordinaremos tu horario por WhatsApp.
                  </p>
                </div>

                <form
                  id="contact-proto-form"
                  onSubmit={handleFormSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="contact-form-row">
                    <div>
                      <Label htmlFor="ct-name" className="contact-field-label">
                        Nombre completo
                      </Label>
                      <Input
                        id="ct-name"
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Ej. Valeria Paredes"
                        required
                        className="contact-field-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="ct-phone" className="contact-field-label">
                        WhatsApp o teléfono
                      </Label>
                      <Input
                        id="ct-phone"
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="Ej. +51 960 928 384"
                        required
                        className="contact-field-input"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="ct-msg" className="contact-field-label">
                      Procedimiento o consulta
                    </Label>
                    <Textarea
                      id="ct-msg"
                      rows={3}
                      value={patientMsg}
                      onChange={(e) => setPatientMsg(e.target.value)}
                      placeholder="Ej. Deseo información para evaluación de blefaroplastia o armonización facial"
                      className="contact-field-textarea"
                    />
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="ghost"
                      className="ref-btn ref-btn--gold"
                    >
                      <span>Enviar Solicitud</span>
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
                      id="ct-form-status"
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

        {/* Bloque 3: Mapa interactivo en juego bicolor oscuro-blanco idéntico a Especialidades */}
        <section
          id="mapa-consultorio"
          aria-label="Ubicación del consultorio en Arequipa"
          className="sec-bicolor-night-white sec-pad"
        >
          <div className="ref-container">
            <div className="contact-map-header">
              <div className="flex flex-col gap-2">
                <h2 className="sec-title txt-white">
                  Ubicación Del Consultorio
                </h2>
                <p className="m-0 text-base txt-muted-light">
                  Clínica Multiestética · Urb. León XIII K-8, Cayma, Arequipa
                </p>
              </div>

              <div className="contact-map-actions">
                <div
                  role="tablist"
                  aria-label="Modo de mapa"
                  onKeyDown={handleMapTabKeyDown}
                  className="map-seg-bar"
                >
                  <Button
                    ref={streetBtnRef}
                    id="map-btn-street"
                    type="button"
                    variant="ghost"
                    role="tab"
                    tabIndex={mapMode === "street" ? 0 : -1}
                    aria-selected={mapMode === "street"}
                    onClick={() => setMapMode("street")}
                    className="map-seg-btn"
                  >
                    Mapa
                  </Button>
                  <Button
                    ref={satBtnRef}
                    id="map-btn-sat"
                    type="button"
                    variant="ghost"
                    role="tab"
                    tabIndex={mapMode === "sat" ? 0 : -1}
                    aria-selected={mapMode === "sat"}
                    onClick={() => setMapMode("sat")}
                    className="map-seg-btn"
                  >
                    Satélite
                  </Button>
                </div>

                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-btn ref-btn--gold"
                >
                  <span>Cómo Llegar</span>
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

            <DeferredMapFrame
              id="contact-gmap-frame"
              wrapperClassName="contact-map-shell cut-100"
              title="Mapa interactivo de Clínica Multiestética en Urb. León XIII K-8, Cayma, Arequipa"
              src={activeMapSrc}
              className="contact-map-iframe"
            />
          </div>
        </section>
      </main>

      <ClinicPageFooter activePage="contactanos" />
    </div>
  );
}
