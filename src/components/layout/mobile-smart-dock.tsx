"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Button } from "@/components/ui/button";
import {
  CORPORAL_SERVICES_LIST,
  FACIAL_SERVICES_LIST,
  SERVICE_CATALOGS,
  type ServiceCatalogId,
} from "@/components/services/services-data";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import "./mobile-smart-dock.css";

export type MobileDockSection =
  | "home"
  | "servicios"
  | "quien-soy"
  | "portafolio"
  | "faqs"
  | "contactanos";

type OpenSheetKind = "servicios" | "sede" | null;

export interface MobileSmartDockProps {
  activeSection?: MobileDockSection;
  activeCatalogId?: ServiceCatalogId;
  activeServiceSlug?: string;
  activeServiceName?: string;
  bookingFormHref?: string;
  whatsappMessage?: string;
  forceHidden?: boolean;
}

const GMAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=-16.39118,-71.54727";
const CLINIC_TEL_HREF = "tel:+51960928384";

function computeContextualWhatsAppMessage({
  activeSection,
  activeCatalogId,
  activeServiceName,
  whatsappMessage,
}: Pick<
  MobileSmartDockProps,
  "activeSection" | "activeCatalogId" | "activeServiceName" | "whatsappMessage"
>): string {
  if (whatsappMessage) return whatsappMessage;

  if (activeServiceName) {
    return `Buen día Dra. Gabriela, estoy revisando información sobre ${activeServiceName} y deseo consultar una evaluación en Arequipa.`;
  }

  switch (activeSection) {
    case "servicios":
      return activeCatalogId === "corporal"
        ? "Buen día Dra. Gabriela, revisé el catálogo de Cirugía Estética Corporal y deseo información para una valoración."
        : "Buen día Dra. Gabriela, revisé el catálogo de Cirugía Facial y Armonización y deseo agendar una valoración.";
    case "portafolio":
      return "Buen día Dra. Gabriela, acabo de ver sus casos clínicos Antes y Después y me gustaría una valoración personalizada.";
    case "quien-soy":
      return "Buen día Dra. Gabriela, conocí su trayectoria profesional y deseo agendar una consulta presencial en Cayma.";
    case "faqs":
      return "Buen día Dra. Gabriela, revisé las preguntas frecuentes de su web y tengo una consulta puntual.";
    case "contactanos":
      return "Buen día Dra. Gabriela, me comunico desde la página de contacto para coordinar una cita en Clínica Multiestética.";
    case "home":
    default:
      return "Buen día Dra. Gabriela, visito su web y deseo agendar una cita de valoración en Clínica Multiestética (Arequipa).";
  }
}

interface DraggableSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  labelledBy: string;
  describedBy: string;
  headerContent: React.ReactNode;
  children: React.ReactNode;
  footerContent?: React.ReactNode;
}

function DraggableBottomSheet({
  open,
  onOpenChange,
  labelledBy,
  describedBy,
  headerContent,
  children,
  footerContent,
}: DraggableSheetProps) {
  const popupRef = useRef<HTMLDivElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startY: number;
    currentDy: number;
    dragging: boolean;
    startedInScroll: boolean;
    samples: Array<{ y: number; t: number }>;
  } | null>(null);
  const swallowClickRef = useRef(false);

  const resetInlineTransform = useCallback(() => {
    const popup = popupRef.current;
    if (!popup) return;
    popup.style.transition = "";
    popup.style.transform = "";
  }, []);

  const [fadeTop, setFadeTop] = useState(false);
  const [fadeBottom, setFadeBottom] = useState(false);

  const syncScrollFades = useCallback(() => {
    const el = scrollAreaRef.current;
    if (!el) {
      setFadeTop(false);
      setFadeBottom(false);
      return;
    }
    setFadeTop(el.scrollTop > 2);
    setFadeBottom(el.scrollTop + el.clientHeight < el.scrollHeight - 2);
  }, []);

  useEffect(() => {
    if (!open) {
      dragStateRef.current = null;
      swallowClickRef.current = false;
      setFadeTop(false);
      setFadeBottom(false);
      return;
    }
    const raf = requestAnimationFrame(syncScrollFades);
    const el = scrollAreaRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(raf);
    }
    const ro = new ResizeObserver(syncScrollFades);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [open, children, syncScrollFades]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const targetNode = e.target as Node | null;
      const scrollEl = scrollAreaRef.current;
      const startedInScroll = Boolean(
        scrollEl && targetNode && scrollEl.contains(targetNode)
      );

      if (startedInScroll && scrollEl && scrollEl.scrollTop > 0) {
        return;
      }

      const popup = popupRef.current;
      if (popup) {
        popup.style.transition = "none";
      }

      const now = performance.now();
      dragStateRef.current = {
        pointerId: e.pointerId,
        startY: e.clientY,
        currentDy: 0,
        dragging: false,
        startedInScroll,
        samples: [{ y: e.clientY, t: now }],
      };
    },
    []
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!state || state.pointerId !== e.pointerId) return;

      const dy = e.clientY - state.startY;
      const scrollEl = scrollAreaRef.current;

      if (!state.dragging) {
        if (Math.abs(dy) <= 4) return;
        if (state.startedInScroll) {
          if (dy < 0 || (scrollEl && scrollEl.scrollTop > 0)) {
            dragStateRef.current = null;
            resetInlineTransform();
            return;
          }
        }
        state.dragging = true;
        swallowClickRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture may fail on synthetic events; safe to ignore.
        }
      }

      state.currentDy = dy;
      const now = performance.now();
      state.samples.push({ y: e.clientY, t: now });
      while (state.samples.length > 2 && now - state.samples[0].t > 100) {
        state.samples.shift();
      }

      const popup = popupRef.current;
      if (!popup) return;

      const visualOffset =
        dy >= 0
          ? dy
          : -((1 - 1 / ((-dy * 0.55) / 32 + 1)) * 32);

      popup.style.transition = "none";
      popup.style.transform = `translate3d(0, ${visualOffset}px, 0)`;
    },
    [resetInlineTransform]
  );

  const finishPointerGesture = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
      const state = dragStateRef.current;
      if (!state || state.pointerId !== e.pointerId) return;
      dragStateRef.current = null;

      if (!state.dragging) {
        resetInlineTransform();
        return;
      }

      const popup = popupRef.current;
      if (!popup) {
        onOpenChange(false);
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const sheetHeight = popup.getBoundingClientRect().height || 360;
      const closeDist = Math.min(64, sheetHeight * 0.15);

      let velocityY = 0;
      if (state.samples.length >= 2) {
        const first = state.samples[0];
        const last = state.samples[state.samples.length - 1];
        const dt = Math.max(1, last.t - first.t);
        velocityY = (last.y - first.y) / dt;
      }

      const shouldDismiss =
        !cancelled && (state.currentDy >= closeDist || velocityY > 0.11);

      if (shouldDismiss) {
        if (reducedMotion) {
          resetInlineTransform();
          onOpenChange(false);
          return;
        }
        popup.style.transition =
          "transform 260ms cubic-bezier(0.32, 0.72, 0, 1)";
        popup.style.transform = "translate3d(0, 105%, 0)";
        window.setTimeout(() => {
          resetInlineTransform();
          onOpenChange(false);
        }, 250);
        return;
      }

      if (reducedMotion) {
        resetInlineTransform();
        return;
      }

      popup.style.transition =
        "transform 380ms cubic-bezier(0.32, 0.72, 0, 1)";
      popup.style.transform = "translate3d(0, 0, 0)";
      window.setTimeout(() => {
        resetInlineTransform();
      }, 390);
    },
    [onOpenChange, resetInlineTransform]
  );

  const handleClickCapture = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!swallowClickRef.current) return;
      swallowClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
    []
  );

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="msd-sheet-backdrop" />
        <DialogPrimitive.Popup
          ref={popupRef}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishPointerGesture(e, false)}
          onPointerCancel={(e) => finishPointerGesture(e, true)}
          onClickCapture={handleClickCapture}
          className="msd-sheet-popup"
        >
          <div className="msd-sheet-drag-zone">
            <Button
              type="button"
              variant="ghost"
              aria-label="Cerrar panel"
              onClick={() => onOpenChange(false)}
              className="msd-sheet-handle-btn"
            >
              <span className="msd-sheet-handle-pill" aria-hidden="true" />
            </Button>
            {headerContent}
          </div>

          <div
            ref={scrollAreaRef}
            onScroll={syncScrollFades}
            data-fade-top={fadeTop ? "true" : "false"}
            data-fade-bottom={fadeBottom ? "true" : "false"}
            className="msd-sheet-scroll"
          >
            {children}
          </div>

          {footerContent ? (
            <div className="msd-sheet-footer-actions">{footerContent}</div>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function MobileSmartDock({
  activeSection = "home",
  activeCatalogId,
  activeServiceSlug,
  activeServiceName,
  bookingFormHref = "/contactanos#formulario-contacto",
  whatsappMessage,
  forceHidden = false,
}: MobileSmartDockProps) {
  const [openSheet, setOpenSheet] = useState<OpenSheetKind>(null);
  const [selectedCatalog, setSelectedCatalog] = useState<ServiceCatalogId>(
    activeCatalogId ?? "facial"
  );

  const [inputFocused, setInputFocused] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [topMenuOpen, setTopMenuOpen] = useState(false);
  const [footerEndVisible, setFooterEndVisible] = useState(false);

  const openServiciosSheet = useCallback(() => {
    setSelectedCatalog(activeCatalogId ?? "facial");
    setOpenSheet("servicios");
  }, [activeCatalogId]);

  // 1. Auto-ocultado al enfocar campos de formulario o abrir teclado virtual
  useEffect(() => {
    let blurTimer: ReturnType<typeof setTimeout> | null = null;
    const isTextEntryField = (el: Element | null): boolean => {
      if (!el) return false;
      return el.matches(
        'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable="true"]'
      );
    };

    const onFocusIn = (e: FocusEvent) => {
      if (isTextEntryField(e.target as Element | null)) {
        if (blurTimer) {
          clearTimeout(blurTimer);
          blurTimer = null;
        }
        setInputFocused(true);
      }
    };

    const onFocusOut = () => {
      if (blurTimer) clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        setInputFocused(isTextEntryField(document.activeElement));
      }, 120);
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    const vv = window.visualViewport;
    const syncViewportKeyboard = () => {
      if (!vv) return;
      const heightDiff = window.innerHeight - vv.height;
      setKeyboardOpen(heightDiff > 140);
    };
    vv?.addEventListener("resize", syncViewportKeyboard);

    return () => {
      if (blurTimer) clearTimeout(blurTimer);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      vv?.removeEventListener("resize", syncViewportKeyboard);
    };
  }, []);

  // 2. Auto-ocultado cuando el menú superior móvil (#mob-nav-panel) está abierto
  useEffect(() => {
    const mobPanel = document.getElementById("mob-nav-panel");
    if (!mobPanel) return;

    const syncMenuState = () => {
      setTopMenuOpen(mobPanel.getAttribute("data-open") === "true");
    };
    syncMenuState();

    const observer = new MutationObserver(syncMenuState);
    observer.observe(mobPanel, {
      attributes: true,
      attributeFilter: ["data-open"],
    });

    return () => observer.disconnect();
  }, []);

  // 3. Auto-ocultado suave al llegar al cierre del footer (.ref-main-footer .ref-footer-copy)
  useEffect(() => {
    const footerCopy = document.querySelector<HTMLElement>(
      ".ref-main-footer .ref-footer-copy"
    );
    if (!footerCopy) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const pageIsScrollable =
          document.documentElement.scrollHeight > window.innerHeight + 200;
        setFooterEndVisible(entry.isIntersecting && pageIsScrollable);
      },
      { threshold: 0.15 }
    );

    io.observe(footerCopy);
    return () => io.disconnect();
  }, []);

  const resolvedWaUrl = useMemo(() => {
    const msg = computeContextualWhatsAppMessage({
      activeSection,
      activeCatalogId,
      activeServiceName,
      whatsappMessage,
    });
    return buildWhatsAppUrl(msg);
  }, [activeSection, activeCatalogId, activeServiceName, whatsappMessage]);

  const isDockHidden =
    forceHidden ||
    openSheet !== null ||
    inputFocused ||
    keyboardOpen ||
    topMenuOpen ||
    footerEndVisible;

  const isServiciosActive =
    activeSection === "servicios" || openSheet === "servicios";
  const isCasosActive = activeSection === "portafolio";
  const isSedeActive =
    activeSection === "contactanos" || openSheet === "sede";

  const visibleServices =
    selectedCatalog === "corporal"
      ? CORPORAL_SERVICES_LIST
      : FACIAL_SERVICES_LIST;

  const scrollToLocalHash = useCallback((hashHref: string) => {
    const targetId = hashHref.replace(/^#/, "");
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    targetEl.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });

    const firstInput = targetEl.querySelector<HTMLElement>(
      "input:not([type='hidden']), textarea"
    );
    if (firstInput) {
      window.setTimeout(
        () => {
          firstInput.focus({ preventScroll: true });
        },
        reduced ? 40 : 480
      );
    }
  }, []);

  const handleContactanosAgendarClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!bookingFormHref.startsWith("#")) return;
      e.preventDefault();
      scrollToLocalHash(bookingFormHref);
    },
    [bookingFormHref, scrollToLocalHash]
  );

  const handleSedeBookingClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!bookingFormHref.startsWith("#")) {
        setOpenSheet(null);
        return;
      }
      e.preventDefault();
      setOpenSheet(null);
      window.setTimeout(() => {
        scrollToLocalHash(bookingFormHref);
      }, 180);
    },
    [bookingFormHref, scrollToLocalHash]
  );

  return (
    <>
      <nav
        id="mobile-smart-dock"
        aria-label="Accesos rápidos móviles"
        data-dock-hidden={isDockHidden ? "true" : "false"}
        inert={isDockHidden}
        className="msd-dock"
      >
        {/* 1. SERVICIOS (abre lámina rápida de 16 especialidades) */}
        <Button
          id="msd-btn-servicios"
          type="button"
          variant="ghost"
          data-active={isServiciosActive ? "true" : "false"}
          aria-haspopup="dialog"
          aria-expanded={openSheet === "servicios"}
          onClick={openServiciosSheet}
          className="msd-dock-item"
        >
          <svg
            className="msd-dock-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="7.5" height="7.5" rx="1.75" />
            <rect x="13.5" y="4" width="7.5" height="7.5" rx="1.75" />
            <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.75" />
            <path d="M17.25 14v6.5M14 17.25h6.5" strokeLinecap="round" />
          </svg>
          <span className="msd-dock-label">
            {activeSection === "servicios" ? (
              <span className="msd-active-dot" aria-hidden="true" />
            ) : null}
            <span>Servicios</span>
          </span>
        </Button>

        {/* 2. CASOS (lleva a /portafolio o a la galería de casos si ya estamos ahí) */}
        {isCasosActive ? (
          <a
            id="msd-link-casos"
            href="#catalogo-casos"
            aria-current="page"
            data-active="true"
            className="msd-dock-item"
          >
            <svg
              className="msd-dock-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <path d="M12 4v16" />
              <path d="m8.5 10-2 2 2 2M15.5 10l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="msd-dock-label">
              <span className="msd-active-dot" aria-hidden="true" />
              <span>Casos</span>
            </span>
          </a>
        ) : (
          <Link
            id="msd-link-casos"
            href="/portafolio"
            data-active="false"
            className="msd-dock-item"
          >
            <svg
              className="msd-dock-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <path d="M12 4v16" />
              <path d="m8.5 10-2 2 2 2M15.5 10l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="msd-dock-label">
              <span>Casos</span>
            </span>
          </Link>
        )}

        {/* 3. SEDE (abre lámina rápida de llamada real, Google Maps y formulario) */}
        <Button
          id="msd-btn-sede"
          type="button"
          variant="ghost"
          data-active={isSedeActive ? "true" : "false"}
          aria-haspopup="dialog"
          aria-expanded={openSheet === "sede"}
          onClick={() => setOpenSheet("sede")}
          className="msd-dock-item"
        >
          <svg
            className="msd-dock-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span className="msd-dock-label">
            {activeSection === "contactanos" ? (
              <span className="msd-active-dot" aria-hidden="true" />
            ) : null}
            <span>Sede</span>
          </span>
        </Button>

        {/* 4. PÍLDORA PRIMARIA CONTEXTUAL (WhatsApp o Agendar en /contactanos) */}
        {activeSection === "contactanos" ? (
          <a
            id="msd-cta-primary"
            href={bookingFormHref}
            onClick={handleContactanosAgendarClick}
            className="msd-dock-cta msd-dock-cta-gold"
          >
            <svg
              className="msd-dock-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2.5" />
              <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
              <path d="m9 15 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Agendar</span>
          </a>
        ) : (
          <a
            id="msd-cta-primary"
            href={resolvedWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="msd-dock-cta msd-dock-cta-wa"
          >
            <svg
              className="msd-dock-icon"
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
            <span>WhatsApp</span>
          </a>
        )}
      </nav>

      {/* BOTÓN FLOTANTE CONTEXTUAL DE WHATSAPP (SOLO TABLET Y ESCRITORIO >= 768PX) */}
      <a
        id="wa-float-btn"
        href={resolvedWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contactar por WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
        className="msd-wa-desktop"
      >
        <svg
          className="size-8"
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

      {/* LÁMINA RÁPIDA 1: SERVICIOS Y ESPECIALIDADES */}
      <DraggableBottomSheet
        open={openSheet === "servicios"}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setOpenSheet(null);
        }}
        labelledBy="msd-servicios-title"
        describedBy="msd-servicios-desc"
        headerContent={
          <>
            <div className="msd-sheet-header">
              <DialogPrimitive.Title
                id="msd-servicios-title"
                className="msd-sheet-title"
              >
                Especialidades médicas
              </DialogPrimitive.Title>
              <DialogPrimitive.Description
                id="msd-servicios-desc"
                className="msd-sheet-desc"
              >
                Elige un procedimiento para ver indicaciones y recuperación.
              </DialogPrimitive.Description>
            </div>

            <div
              role="group"
              aria-label="Categorías de especialidades"
              className="msd-cat-tabs"
            >
              <Button
                type="button"
                variant="ghost"
                aria-pressed={selectedCatalog === "facial"}
                onClick={() => setSelectedCatalog("facial")}
                className="msd-cat-tab"
              >
                Facial y Maxilofacial ({FACIAL_SERVICES_LIST.length})
              </Button>
              <Button
                type="button"
                variant="ghost"
                aria-pressed={selectedCatalog === "corporal"}
                onClick={() => setSelectedCatalog("corporal")}
                className="msd-cat-tab"
              >
                Cirugía Corporal ({CORPORAL_SERVICES_LIST.length})
              </Button>
            </div>
          </>
        }
      >
        {visibleServices.map((svc) => {
          const isCurrent = activeServiceSlug === svc.slug;
          return (
            <Link
              key={svc.slug}
              href={svc.href}
              aria-current={isCurrent ? "page" : undefined}
              data-current={isCurrent ? "true" : "false"}
              onClick={() => setOpenSheet(null)}
              className="msd-svc-row"
            >
              <span className="msd-svc-row-label">{svc.name}</span>
              <span className="msd-svc-row-trail" aria-hidden="true">
                {isCurrent ? <span className="msd-svc-current-dot" /> : null}
                <svg
                  className="msd-svc-chevron"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="m9 6 6 6-6 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          );
        })}

        <Link
          href={SERVICE_CATALOGS[selectedCatalog].href}
          onClick={() => setOpenSheet(null)}
          className="msd-action-btn msd-action-navy msd-catalog-all-btn"
        >
          <span>
            Ver catálogo{" "}
            {selectedCatalog === "facial"
              ? "Facial y Armonización"
              : "Corporal"}
          </span>
        </Link>
      </DraggableBottomSheet>

      {/* LÁMINA RÁPIDA 2: SEDE, LLAMADA DIRECTA Y CÓMO LLEGAR */}
      <DraggableBottomSheet
        open={openSheet === "sede"}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setOpenSheet(null);
        }}
        labelledBy="msd-sede-title"
        describedBy="msd-sede-desc"
        headerContent={
          <div className="msd-sheet-header">
            <DialogPrimitive.Title
              id="msd-sede-title"
              className="msd-sheet-title"
            >
              Clínica Multiestética
            </DialogPrimitive.Title>
            <DialogPrimitive.Description
              id="msd-sede-desc"
              className="msd-sheet-desc"
            >
              Atención personalizada previa cita en Arequipa
            </DialogPrimitive.Description>
          </div>
        }
        footerContent={
          <>
            <a href={CLINIC_TEL_HREF} className="msd-action-btn msd-action-navy">
              <svg
                className="msd-dock-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.2a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Llamar al {SITE_CONFIG.whatsappDisplay}</span>
            </a>

            <a
              href={GMAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenSheet(null)}
              className="msd-action-btn msd-action-soft"
            >
              <svg
                className="msd-dock-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>Abrir en Google Maps</span>
            </a>

            {bookingFormHref.startsWith("#") ? (
              <a
                href={bookingFormHref}
                onClick={handleSedeBookingClick}
                className="msd-action-btn msd-action-soft"
              >
                <svg
                  className="msd-dock-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2.5" />
                  <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                </svg>
                <span>Solicitar cita</span>
              </a>
            ) : (
              <Link
                href={bookingFormHref}
                onClick={() => setOpenSheet(null)}
                className="msd-action-btn msd-action-soft"
              >
                <svg
                  className="msd-dock-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2.5" />
                  <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                </svg>
                <span>Solicitar cita</span>
              </Link>
            )}
          </>
        }
      >
        <div className="msd-sede-card">
          <p className="msd-sede-card-title">
            {SITE_CONFIG.address.street}, {SITE_CONFIG.address.district} ·{" "}
            {SITE_CONFIG.address.city}
          </p>
          <p className="msd-sede-card-meta">
            Dra. Gabriela Delgado · {SITE_CONFIG.contactEmail}
          </p>
        </div>
      </DraggableBottomSheet>
    </>
  );
}
