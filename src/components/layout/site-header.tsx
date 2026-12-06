"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  CORPORAL_SERVICES_LIST,
  FACIAL_SERVICES_LIST,
  SERVICE_CATALOGS,
  type ServiceCatalogId,
} from "@/components/services/services-data";
import "./site-header.css";

export type ActiveHeaderItem =
  | "servicios"
  | "quien-soy"
  | "portafolio"
  | "faqs"
  | "contactanos";

interface SiteHeaderProps {
  activeNav?: ActiveHeaderItem;
  activeCatalogId?: ServiceCatalogId;
  activeServiceSlug?: string;
  isHome?: boolean;
  ctaHref?: string;
  contactHref?: string;
}

export function SiteHeader({
  activeNav,
  activeCatalogId,
  activeServiceSlug,
  isHome = false,
  ctaHref = "/contactanos#formulario-contacto",
}: SiteHeaderProps) {
  const navSubWrapRef = useRef<HTMLDivElement | null>(null);
  const navSubBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobBurgerRef = useRef<HTMLButtonElement | null>(null);
  const mobNavPanelRef = useRef<HTMLDivElement | null>(null);
  const navCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [headerState, setHeaderState] = useState<"top" | "hide" | "active">(
    "top"
  );
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobServicesOpen, setMobServicesOpen] = useState(false);

  const closeDesktopMenu = useCallback(() => {
    if (navCloseTimerRef.current) {
      clearTimeout(navCloseTimerRef.current);
      navCloseTimerRef.current = null;
    }
    setDesktopSubmenuOpen(false);
  }, []);

  const openDesktopMenu = useCallback(() => {
    if (navCloseTimerRef.current) {
      clearTimeout(navCloseTimerRef.current);
      navCloseTimerRef.current = null;
    }
    setDesktopSubmenuOpen(true);
  }, []);

  const closeAllMenus = useCallback(() => {
    closeDesktopMenu();
    setMobileMenuOpen(false);
  }, [closeDesktopMenu]);

  useEffect(() => {
    const syncScrollHeader = () => {
      const y = window.scrollY;
      if (y <= 210) setHeaderState("top");
      else if (y < 560) setHeaderState("hide");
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
        closeDesktopMenu();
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
        const activeEl = document.activeElement;
        if (desktopSubmenuOpen) {
          const focusInside = navSubWrapRef.current?.contains(activeEl);
          closeDesktopMenu();
          if (focusInside) navSubBtnRef.current?.focus();
        }
        if (mobileMenuOpen) {
          const focusInsideMob = mobNavPanelRef.current?.contains(activeEl);
          setMobileMenuOpen(false);
          if (focusInsideMob) mobBurgerRef.current?.focus();
        }
      }
    };

    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeDesktopMenu, desktopSubmenuOpen, mobileMenuOpen]);

  const logoElement = (
    <Image
      src="/brand/logo-horizontal-dra-gabriela-blanco-dorado.png"
      alt="Dra. Gabriela Delgado Clínica Multiestética"
      width={260}
      height={72}
      priority
      className="site-logo-img select-none"
    />
  );

  return (
    <header
      id="ref-header"
      className="ref-header site-ref-header"
      data-state={headerState}
    >
      <div className="site-header-backdrop" aria-hidden="true" />
      <div className="site-header-container">
        <div className="site-header-bar">
          {isHome ? (
            <a
              href="#inicio"
              onClick={closeAllMenus}
              className="inline-flex items-center min-w-0 shrink-0 no-underline"
            >
              {logoElement}
            </a>
          ) : (
            <Link
              href="/"
              onClick={closeAllMenus}
              className="inline-flex items-center min-w-0 shrink-0 no-underline"
            >
              {logoElement}
            </Link>
          )}

          <nav
            aria-label="Menú principal"
            className="site-nav-desktop flex-1 items-center justify-between pl-6 xl:pl-12 text-base font-medium"
          >
            <div className="flex items-center justify-center gap-2 xl:gap-5 mx-auto">
              <div
                id="nav-sub-wrap"
                ref={navSubWrapRef}
                data-submenu-open={desktopSubmenuOpen ? "true" : "false"}
                className="site-sub-wrap relative"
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
                  ref={navSubBtnRef}
                  id="nav-sub-btn"
                  type="button"
                  variant="ghost"
                  data-active={activeNav === "servicios" ? "true" : "false"}
                  aria-haspopup="true"
                  aria-expanded={desktopSubmenuOpen}
                  aria-controls="nav-sub-menu"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (desktopSubmenuOpen) closeDesktopMenu();
                    else openDesktopMenu();
                  }}
                  className="site-nav-link"
                >
                  <span>Servicios</span>
                  <svg
                    id="nav-sub-chevron"
                    className="site-nav-chevron size-4"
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
                  className="site-dropdown-shell"
                >
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-8 pr-6 site-col-divider">
                      <Link
                        href={SERVICE_CATALOGS.facial.href}
                        onClick={closeAllMenus}
                        data-current={
                          activeCatalogId === "facial" ? "true" : "false"
                        }
                        className="site-cat-head"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="site-cat-dot" aria-hidden="true" />
                          <span>{SERVICE_CATALOGS.facial.title}</span>
                        </span>
                        <span className="text-xs font-semibold site-gold-tag">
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
                              activeServiceSlug === svc.slug ? "true" : "false"
                            }
                            className="site-drop-link"
                          >
                            <span>{svc.name}</span>
                            <svg
                              className="site-drop-arrow"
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
                        data-current={
                          activeCatalogId === "corporal" ? "true" : "false"
                        }
                        className="site-cat-head"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="site-cat-dot" aria-hidden="true" />
                          <span>{SERVICE_CATALOGS.corporal.title}</span>
                        </span>
                        <span className="text-xs font-semibold site-gold-tag">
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
                              activeServiceSlug === svc.slug ? "true" : "false"
                            }
                            className="site-drop-link"
                          >
                            <span>{svc.name}</span>
                            <svg
                              className="site-drop-arrow"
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

              <Link
                href="/quien-soy"
                aria-current={activeNav === "quien-soy" ? "page" : undefined}
                data-active={activeNav === "quien-soy" ? "true" : "false"}
                className="site-nav-link"
              >
                ¿Quién soy?
              </Link>

              <Link
                href="/portafolio"
                aria-current={activeNav === "portafolio" ? "page" : undefined}
                data-active={activeNav === "portafolio" ? "true" : "false"}
                className="site-nav-link"
              >
                Portafolio
              </Link>

              {activeNav === "faqs" ? (
                <a
                  href="#inicio-pagina"
                  aria-current="page"
                  data-active="true"
                  className="site-nav-link"
                >
                  FAQs
                </a>
              ) : (
                <Link
                  href="/faqs"
                  data-active="false"
                  className="site-nav-link"
                >
                  FAQs
                </Link>
              )}

              {activeNav === "contactanos" ? (
                <a
                  href="#inicio-pagina"
                  aria-current="page"
                  data-active="true"
                  className="site-nav-link"
                >
                  Contáctanos
                </a>
              ) : (
                <Link
                  href="/contactanos"
                  data-active="false"
                  className="site-nav-link"
                >
                  Contáctanos
                </Link>
              )}
            </div>

            {ctaHref.startsWith("/") ? (
              <Link id="hdr-cta-btn" href={ctaHref} className="site-header-cta">
                <span className="uppercase">Agendar Cita</span>
                <span className="site-cta-circle" aria-hidden="true">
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
            ) : (
              <a id="hdr-cta-btn" href={ctaHref} className="site-header-cta">
                <span className="uppercase">Agendar Cita</span>
                <span className="site-cta-circle" aria-hidden="true">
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
            )}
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
            className="site-burger-btn"
          >
            <span className="site-burger-line" aria-hidden="true" />
            <span className="site-burger-line" aria-hidden="true" />
            <span className="site-burger-line" aria-hidden="true" />
          </Button>
        </div>

        <div
          ref={mobNavPanelRef}
          id="mob-nav-panel"
          data-open={mobileMenuOpen ? "true" : "false"}
          inert={!mobileMenuOpen}
          className="site-mobile-menu flex flex-col gap-1 text-base"
        >
          <div
            data-open={mobServicesOpen ? "true" : "false"}
            className="site-mob-svc-group"
          >
            <Button
              type="button"
              variant="ghost"
              data-active={activeNav === "servicios" ? "true" : "false"}
              aria-expanded={mobServicesOpen}
              aria-controls="mob-svc-subpanel"
              onClick={() => setMobServicesOpen((v) => !v)}
              className="site-mob-svc-summary"
            >
              <span>Servicios</span>
              <svg
                className="site-nav-chevron size-4"
                style={{
                  transform: mobServicesOpen
                    ? "rotate(180deg)"
                    : "rotate(0deg)",
                }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Button>

            <div
              id="mob-svc-subpanel"
              inert={!mobServicesOpen}
              className="site-mob-svc-panel"
            >
              <div className="site-mob-svc-inner">
                <div className="px-2 pb-3 pt-1 flex flex-col gap-3">
                  <div>
                    <Link
                      href={SERVICE_CATALOGS.facial.href}
                      onClick={closeAllMenus}
                      data-current={
                        activeCatalogId === "facial" ? "true" : "false"
                      }
                      className="site-cat-head"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="site-cat-dot" aria-hidden="true" />
                        <span>{SERVICE_CATALOGS.facial.title}</span>
                      </span>
                    </Link>
                    <div className="flex flex-col gap-1">
                      {FACIAL_SERVICES_LIST.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={svc.href}
                          onClick={closeAllMenus}
                          data-current={
                            activeServiceSlug === svc.slug ? "true" : "false"
                          }
                          className="site-mob-svc-link"
                        >
                          {svc.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Link
                      href={SERVICE_CATALOGS.corporal.href}
                      onClick={closeAllMenus}
                      data-current={
                        activeCatalogId === "corporal" ? "true" : "false"
                      }
                      className="site-cat-head"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="site-cat-dot" aria-hidden="true" />
                        <span>{SERVICE_CATALOGS.corporal.title}</span>
                      </span>
                    </Link>
                    <div className="flex flex-col gap-1">
                      {CORPORAL_SERVICES_LIST.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={svc.href}
                          onClick={closeAllMenus}
                          data-current={
                            activeServiceSlug === svc.slug ? "true" : "false"
                          }
                          className="site-mob-svc-link"
                        >
                          {svc.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/quien-soy"
            onClick={closeAllMenus}
            aria-current={activeNav === "quien-soy" ? "page" : undefined}
            data-active={activeNav === "quien-soy" ? "true" : "false"}
            className="site-mob-nav-link"
          >
            ¿Quién soy?
          </Link>

          <Link
            href="/portafolio"
            onClick={closeAllMenus}
            aria-current={activeNav === "portafolio" ? "page" : undefined}
            data-active={activeNav === "portafolio" ? "true" : "false"}
            className="site-mob-nav-link"
          >
            Portafolio
          </Link>

          {activeNav === "faqs" ? (
            <a
              href="#inicio-pagina"
              onClick={closeAllMenus}
              aria-current="page"
              data-active="true"
              className="site-mob-nav-link"
            >
              FAQs
            </a>
          ) : (
            <Link
              href="/faqs"
              onClick={closeAllMenus}
              data-active="false"
              className="site-mob-nav-link"
            >
              FAQs
            </Link>
          )}

          {activeNav === "contactanos" ? (
            <a
              href="#inicio-pagina"
              onClick={closeAllMenus}
              aria-current="page"
              data-active="true"
              className="site-mob-nav-link font-semibold"
            >
              Contáctanos
            </a>
          ) : (
            <Link
              href="/contactanos"
              onClick={closeAllMenus}
              data-active="false"
              className="site-mob-nav-link font-semibold"
            >
              Contáctanos
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
