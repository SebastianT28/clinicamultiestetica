"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";
import {
  CORPORAL_SERVICES_LIST,
  FACIAL_SERVICES_LIST,
  SERVICE_CATALOGS,
  type ServiceCatalogId,
} from "./services-data";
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
  activeServiceSlug,
}: ServicesShellProps) {
  const navSubWrapRef = useRef<HTMLDivElement | null>(null);
  const mobBurgerRef = useRef<HTMLButtonElement | null>(null);
  const mobNavPanelRef = useRef<HTMLDivElement | null>(null);
  const navCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  const [headerState, setHeaderState] = useState<"top" | "hide" | "active">(
    "top"
  );
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openDesktopMenu = () => {
    if (navCloseTimerRef.current) clearTimeout(navCloseTimerRef.current);
    setDesktopSubmenuOpen(true);
  };

  const closeDesktopMenu = () => {
    if (navCloseTimerRef.current) clearTimeout(navCloseTimerRef.current);
    setDesktopSubmenuOpen(false);
  };

  const closeAllMenus = () => {
    closeDesktopMenu();
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const syncScrollHeader = () => {
      const y = window.scrollY;
      if (y <= 180) setHeaderState("top");
      else if (y < 460) setHeaderState("hide");
      else setHeaderState("active");
    };

    syncScrollHeader();
    window.addEventListener("scroll", syncScrollHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncScrollHeader);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (navSubWrapRef.current && !navSubWrapRef.current.contains(target)) {
        setDesktopSubmenuOpen(false);
      }
      if (
        mobNavPanelRef.current &&
        mobBurgerRef.current &&
        !mobNavPanelRef.current.contains(target) &&
        !mobBurgerRef.current.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopSubmenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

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

  const headerCtaHref = activeServiceSlug ? "#evaluacion" : "/#contacto";
  const directWaFloatUrl =
    "https://wa.me/51960928384?text=Buen%20d%C3%ADa,%20deseo%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20la%20Dra.%20Gabriela%20Delgado.";

  return (
    <div id="ref-stage" className="services-ref-root">
      {/* HEADER COMPARTIDO CON SUBMENÚ TRANSLÚCIDO DE CRISTAL */}
      <header id="ref-header" className="ref-header" data-state={headerState}>
        <div className="ref-header-backdrop" aria-hidden="true" />
        <div className="ref-container">
          <div className="ref-header-bar">
            <Link
              href="/"
              onClick={closeAllMenus}
              className="inline-flex items-center min-w-0 shrink-0"
            >
              <Image
                src="/brand/logo-horizontal-dra-gabriela-blanco-dorado.png"
                alt="Dra. Gabriela Delgado Clínica Multiestética"
                width={260}
                height={72}
                priority
                className="ref-logo-img select-none"
              />
            </Link>

            <nav
              aria-label="Menú principal"
              className="ref-nav-desktop flex-1 items-center justify-between pl-6 xl:pl-12 text-base font-medium txt-white"
            >
              <div className="flex items-center justify-center gap-2 xl:gap-5 mx-auto">
                <div
                  id="nav-sub-wrap"
                  ref={navSubWrapRef}
                  data-submenu-open={desktopSubmenuOpen ? "true" : "false"}
                  className="nav-sub-wrap relative"
                  onMouseEnter={() => {
                    if (
                      window.matchMedia("(hover: hover) and (pointer: fine)")
                        .matches
                    ) {
                      openDesktopMenu();
                    }
                  }}
                  onMouseLeave={() => {
                    if (
                      window.matchMedia("(hover: hover) and (pointer: fine)")
                        .matches
                    ) {
                      navCloseTimerRef.current = setTimeout(
                        () => setDesktopSubmenuOpen(false),
                        140
                      );
                    }
                  }}
                  onBlur={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      closeDesktopMenu();
                    }
                  }}
                >
                  <Button
                    id="nav-sub-btn"
                    type="button"
                    variant="ghost"
                    aria-haspopup="true"
                    aria-expanded={desktopSubmenuOpen}
                    aria-controls="nav-sub-menu"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (desktopSubmenuOpen) closeDesktopMenu();
                      else openDesktopMenu();
                    }}
                    className="nav-top-link"
                  >
                    <span>Servicios</span>
                    <svg
                      id="nav-sub-chevron"
                      className="nav-chevron size-4"
                      style={{
                        transform: desktopSubmenuOpen
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </Button>

                  <div
                    id="nav-sub-menu"
                    data-open={desktopSubmenuOpen ? "true" : "false"}
                    inert={!desktopSubmenuOpen}
                    className="svc-dropdown-shell"
                  >
                    <div className="grid grid-cols-12 gap-8">
                      <div className="col-span-8 pr-6 svc-col-divider">
                        <Link
                          href={SERVICE_CATALOGS.facial.href}
                          onClick={closeAllMenus}
                          className="svc-cat-btn"
                        >
                          <span className="inline-flex items-center gap-2">
                            <span className="svc-cat-dot" aria-hidden="true" />
                            <span>{SERVICE_CATALOGS.facial.title}</span>
                          </span>
                          <span className="text-xs font-semibold txt-gold">
                            Ver catálogo ↗
                          </span>
                        </Link>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {FACIAL_SERVICES_LIST.map((svc) => (
                            <Link
                              key={svc.slug}
                              href={svc.href}
                              onClick={closeAllMenus}
                              data-current={
                                activeServiceSlug === svc.slug
                                  ? "true"
                                  : "false"
                              }
                              className="svc-drop-link"
                            >
                              <span>{svc.name}</span>
                              <svg
                                className="svc-drop-arrow"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                              >
                                <path d="M7 17 17 7" />
                                <path d="M8 7h9v9" />
                              </svg>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="col-span-4">
                        <Link
                          href={SERVICE_CATALOGS.corporal.href}
                          onClick={closeAllMenus}
                          className="svc-cat-btn"
                        >
                          <span className="inline-flex items-center gap-2">
                            <span className="svc-cat-dot" aria-hidden="true" />
                            <span>{SERVICE_CATALOGS.corporal.title}</span>
                          </span>
                          <span className="text-xs font-semibold txt-gold">
                            Ver ↗
                          </span>
                        </Link>
                        <div className="flex flex-col gap-1">
                          {CORPORAL_SERVICES_LIST.map((svc) => (
                            <Link
                              key={svc.slug}
                              href={svc.href}
                              onClick={closeAllMenus}
                              data-current={
                                activeServiceSlug === svc.slug
                                  ? "true"
                                  : "false"
                              }
                              className="svc-drop-link"
                            >
                              <span>{svc.name}</span>
                              <svg
                                className="svc-drop-arrow"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                              >
                                <path d="M7 17 17 7" />
                                <path d="M8 7h9v9" />
                              </svg>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Link href="/quien-soy" className="nav-top-link">
                  ¿Quién soy?
                </Link>
                <Link
                  href={SERVICE_CATALOGS.facial.href}
                  className="nav-top-link"
                >
                  Catálogo Facial
                </Link>
                <Link
                  href={SERVICE_CATALOGS.corporal.href}
                  className="nav-top-link"
                >
                  Catálogo Corporal
                </Link>
                <a href="#footer-contacto" className="nav-top-link">
                  Contáctanos
                </a>
              </div>

              <a
                id="hdr-cta-btn"
                href={headerCtaHref}
                className="ref-btn ref-btn--header shrink-0"
              >
                <span className="uppercase">Agendar Cita</span>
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
            </nav>

            <Button
              ref={mobBurgerRef}
              id="mob-burger"
              type="button"
              variant="ghost"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mob-nav-panel"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="ref-burger-btn"
            >
              <span className="burger-line" aria-hidden="true" />
              <span className="burger-line" aria-hidden="true" />
              <span className="burger-line" aria-hidden="true" />
            </Button>
          </div>

          <div
            ref={mobNavPanelRef}
            id="mob-nav-panel"
            data-open={mobileMenuOpen ? "true" : "false"}
            inert={!mobileMenuOpen}
            className="ref-mobile-menu flex flex-col gap-2 text-base"
          >
            <Link
              href="/quien-soy"
              onClick={closeAllMenus}
              className="svc-cat-btn"
            >
              ¿Quién soy?
            </Link>
            <Link
              href={SERVICE_CATALOGS.facial.href}
              onClick={closeAllMenus}
              className="svc-cat-btn"
            >
              <span className="inline-flex items-center gap-2">
                <span className="svc-cat-dot" aria-hidden="true" />
                <span>Catálogo · Cirugía Maxilofacial y Armonización</span>
              </span>
            </Link>
            <div className="flex flex-col gap-1 pl-2">
              {FACIAL_SERVICES_LIST.map((svc) => (
                <Link
                  key={svc.slug}
                  href={svc.href}
                  onClick={closeAllMenus}
                  data-current={
                    activeServiceSlug === svc.slug ? "true" : "false"
                  }
                  className="mob-svc-link"
                >
                  {svc.name}
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={SERVICE_CATALOGS.corporal.href}
                onClick={closeAllMenus}
                className="svc-cat-btn"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="svc-cat-dot" aria-hidden="true" />
                  <span>Catálogo · Cirugía Estética Corporal</span>
                </span>
              </Link>
              <div className="flex flex-col gap-1 pl-2">
                {CORPORAL_SERVICES_LIST.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={svc.href}
                    onClick={closeAllMenus}
                    data-current={
                      activeServiceSlug === svc.slug ? "true" : "false"
                    }
                    className="mob-svc-link"
                  >
                    {svc.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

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
                  <a href="#footer-contacto" className="ref-footer-link">
                    Contáctanos
                  </a>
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
