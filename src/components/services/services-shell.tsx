"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_CATALOGS, type ServiceCatalogId } from "./services-data";
import "./services-prototype.css";

interface ServicesShellProps {
  children: React.ReactNode;
  activeCatalogId?: ServiceCatalogId;
  activeServiceSlug?: string;
}

const FOOTER_FEATURED_SERVICES = [
  { label: "Lifting facial", href: "/servicios/lifting-facial" },
  {
    label: "Blefaroplastia superior e inferior",
    href: "/servicios/blefaroplastia",
  },
  {
    label: "Lipopapada y marcación mandibular",
    href: "/servicios/lipopapada-marcacion-mandibular",
  },
  { label: "Ácido hialurónico", href: "/servicios/acido-hialuronico" },
  { label: "Liposucción 360", href: "/servicios/liposuccion-360" },
] as const;

export function ServicesShell({
  children,
  activeCatalogId,
  activeServiceSlug,
}: ServicesShellProps) {
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursorEl = cursorDotRef.current;
    if (
      !cursorEl ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let tx = -40;
    let ty = -40;
    let cx = -40;
    let cy = -40;
    let active = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        cx = tx;
        cy = ty;
        active = true;
        cursorEl.style.opacity = "0.85";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = () => {
      if (active) {
        cx += (tx - cx) * 0.15;
        cy += (ty - cy) * 0.15;
        cursorEl.style.transform = `translate3d(${(cx - 4) / 16}rem, ${(cy - 4) / 16}rem, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const headerCtaHref = activeServiceSlug
    ? "#evaluacion"
    : "/contactanos#formulario-contacto";
  const directWaFloatUrl =
    "https://wa.me/51960928384?text=Buen%20d%C3%ADa,%20deseo%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20la%20Dra.%20Gabriela%20Delgado.";

  return (
    <div id="ref-stage" className="services-ref-root">
      <SiteHeader
        activeNav="servicios"
        activeCatalogId={activeCatalogId}
        activeServiceSlug={activeServiceSlug}
        ctaHref={headerCtaHref}
        contactHref="#footer-contacto"
      />

      <main>{children}</main>

      {/* FOOTER DE 4 COLUMNAS */}
      <footer id="footer-contacto" className="ref-main-footer">
        <div className="ref-container">
          <div className="ref-footer-grid">
            <div className="max-w-[19rem]">
              <Link
                href="/"
                className="inline-flex flex-col items-center gap-3 text-center no-underline txt-white"
              >
                <Image
                  src="/brand/isotipo-dra-gabriela-blanco-dorado.png"
                  alt="Emblema Dra. Gabriela Delgado Clínica Multiestética"
                  width={96}
                  height={96}
                  className="w-24 h-24 object-contain select-none"
                />
                <span className="w-full flex flex-col items-center gap-1 text-center">
                  <span className="w-full text-center text-xl font-bold uppercase leading-tight txt-white">
                    Dra. Gabriela Delgado
                  </span>
                  <span className="w-full text-center text-sm font-medium uppercase txt-muted-light">
                    Clínica Multiestética
                  </span>
                </span>
              </Link>

              <ul
                aria-label="Redes sociales"
                className="m-0 mt-6 p-0 list-none flex items-center gap-2"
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
              <ul className="m-0 p-0 list-none flex flex-col gap-1">
                <li>
                  <Link href="/" className="ref-footer-link">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    href={SERVICE_CATALOGS.facial.href}
                    className="ref-footer-link"
                  >
                    Catálogo Facial
                  </Link>
                </li>
                <li>
                  <Link
                    href={SERVICE_CATALOGS.corporal.href}
                    className="ref-footer-link"
                  >
                    Catálogo Corporal
                  </Link>
                </li>
                <li>
                  <Link href="/quien-soy" className="ref-footer-link">
                    ¿Quién soy?
                  </Link>
                </li>
                <li>
                  <Link href="/portafolio" className="ref-footer-link">
                    Portafolio
                  </Link>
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
              <ul className="m-0 p-0 list-none flex flex-col gap-1">
                {FOOTER_FEATURED_SERVICES.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="ref-footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="ref-footer-heading font-bold">Contáctanos</h3>
              <ul className="m-0 p-0 list-none flex flex-col gap-6 text-base txt-white">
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

      {/* BARRA RÁPIDA INFERIOR MÓVIL */}
      <nav aria-label="Barra rápida móvil" className="ref-bottom-nav">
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
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
          </svg>
          <span>Facial</span>
        </Link>
        <Link
          href={SERVICE_CATALOGS.corporal.href}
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
            <path d="M9 3c0 4-2 6-2 10s2 6 2 8" />
            <path d="M15 3c0 4 2 6 2 10s-2 6-2 8" />
          </svg>
          <span>Corporal</span>
        </Link>
        <a
          href="https://wa.me/51960928384"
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
          <span>Llamar</span>
        </a>
        <a
          href={headerCtaHref}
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
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>Cita</span>
        </a>
      </nav>

      <a
        id="wa-float-btn"
        href={directWaFloatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp (+51 960 928 384)"
        className="ref-wa-floating"
      >
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3.6 20.4 5.05 15.85A8.45 8.45 0 1 1 8.55 19.1L3.6 20.4Z" />
          <path
            d="M9.5 8.5c.3 2 2.2 3.9 4.2 4.2l1.3-1c.3-.2.7-.2 1 0l1.5.8c.4.2.5.7.3 1.1-.5 1-1.6 1.5-2.7 1.3-3.6-.7-6.6-3.7-7.3-7.3-.2-1.1.3-2.2 1.3-2.7.4-.2.9-.1 1.1.3l.8 1.5c.2.3.2.7 0 1l-.5.8Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>

      <div
        ref={cursorDotRef}
        id="magic-cursor-dot"
        className="magic-cursor-dot"
        aria-hidden="true"
      />
    </div>
  );
}
