"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/icons/clinic-icons";
import type { HomeDictionary } from "@/data/home-content";

interface HeroFacialIntroProps {
  content: HomeDictionary["hero"]["intro"];
}

/*
 * Persiste en memoria durante la navegación SPA interna (ej. Inicio -> Servicios -> Inicio)
 * para que el video inicial solo aparezca al ingresar por primera vez al sitio (y también si
 * el visitante recarga explícitamente la página con F5).
 */
let hasPlayedIntroInCurrentSession = false;

function easeInOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function HeroFacialIntro({ content }: HeroFacialIntroProps) {
  const [mountedVisible, setMountedVisible] = useState(
    () => !hasPlayedIntroInCurrentSession
  );

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const afterLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const badgesRef = useRef<HTMLDivElement | null>(null);
  const beforeScaleRef = useRef<HTMLDivElement | null>(null);
  const afterScaleRef = useRef<HTMLDivElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const dismissedRef = useRef(false);
  const loadedStateRef = useRef({
    dAntes: false,
    dDesp: false,
    mAntes: false,
    mDesp: false,
  });
  const sequenceStartedRef = useRef(false);
  const startChoreographyRef = useRef<(() => void) | null>(null);

  const syncHeaderOffset = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const header = document.getElementById("site-header");
    if (!header) return;
    const rootFontPx =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const bottomRem = Math.max(0, header.getBoundingClientRect().bottom) / rootFontPx;
    overlay.style.setProperty("--cm-intro-top", `${bottomRem.toFixed(4)}rem`);
  }, []);

  const finishAndUnmount = useCallback(() => {
    hasPlayedIntroInCurrentSession = true;
    delete document.documentElement.dataset.introActive;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setMountedVisible(false);
  }, []);

  const dismissSmoothly = useCallback(
    (durationMs = 420) => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;
      hasPlayedIntroInCurrentSession = true;
      delete document.documentElement.dataset.introActive;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      const overlay = overlayRef.current;
      if (!overlay) {
        finishAndUnmount();
        return;
      }

      overlay.style.pointerEvents = "none";
      const startOpacity = parseFloat(overlay.style.opacity || "1") || 1;
      const startTime = performance.now();

      const stepFade = (now: number) => {
        const p = Math.min(1, (now - startTime) / durationMs);
        const nextOpacity = startOpacity * (1 - easeInOutCubic(p));
        overlay.style.opacity = nextOpacity.toFixed(4);
        if (p < 1) {
          rafRef.current = requestAnimationFrame(stepFade);
        } else {
          finishAndUnmount();
        }
      };

      rafRef.current = requestAnimationFrame(stepFade);
    },
    [finishAndUnmount]
  );

  const startChoreography = useCallback(() => {
    if (sequenceStartedRef.current || dismissedRef.current) return;
    sequenceStartedRef.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startTime = performance.now();
    // Tiempos aprobados:
    // 0.00s - 0.65s: Rostro Antes completo en primer plano
    // 0.65s - 2.55s: Barrido dorado derecha (100%) -> centro exacto (50%)
    // 2.55s - 5.05s: Pausa central 50/50 (mitad izquierda imperfección | mitad derecha corrección)
    // 5.05s - 6.20s: Desvanecimiento suave revelando intacta la portada Home actual
    const SWEEP_START_MS = 650;
    const SWEEP_END_MS = 2550;
    const BADGES_START_MS = 2400;
    const FADE_START_MS = 5050;
    const FADE_END_MS = 6200;

    const tick = (now: number) => {
      if (dismissedRef.current) return;

      const elapsed = now - startTime;
      const overlay = overlayRef.current;
      const afterLayer = afterLayerRef.current;
      const divider = dividerRef.current;
      const badges = badgesRef.current;
      const beforeScale = beforeScaleRef.current;
      const afterScale = afterScaleRef.current;

      // Zoom respiratorio sutil solo si el usuario no solicitó reducir movimiento vestibular
      if (!prefersReducedMotion && beforeScale && afterScale) {
        const zoomProgress = easeOutCubic(Math.min(1, elapsed / 5200));
        const scale = 1.042 - 0.042 * zoomProgress;
        const scaleTransform = `scale(${scale.toFixed(4)})`;
        beforeScale.style.transform = scaleTransform;
        afterScale.style.transform = scaleTransform;
      }

      // Cálculo de posición de la cortina (100% derecha -> 50% centro exacto)
      let splitPct = 100;
      if (elapsed >= SWEEP_START_MS && elapsed < SWEEP_END_MS) {
        const sweepP = easeInOutCubic(
          (elapsed - SWEEP_START_MS) / (SWEEP_END_MS - SWEEP_START_MS)
        );
        splitPct = 100 - 50 * sweepP;
      } else if (elapsed >= SWEEP_END_MS) {
        splitPct = 50;
      }

      if (afterLayer) {
        afterLayer.style.clipPath = `inset(0 0 0 ${splitPct.toFixed(3)}%)`;
      }

      if (divider) {
        divider.style.left = `${splitPct.toFixed(3)}%`;
        divider.style.opacity = splitPct < 99.6 ? "1" : "0";
      }

      if (badges) {
        if (elapsed >= BADGES_START_MS) {
          const badgeAlpha = easeOutCubic(
            Math.min(1, (elapsed - BADGES_START_MS) / 350)
          );
          badges.style.opacity = badgeAlpha.toFixed(3);
        } else {
          badges.style.opacity = "0";
        }
      }

      // Fase final: disolución suave hacia la portada Home actual
      if (elapsed >= FADE_START_MS) {
        delete document.documentElement.dataset.introActive;
        if (overlay) {
          overlay.style.pointerEvents = "none";
          const fadeP = easeInOutCubic(
            Math.min(1, (elapsed - FADE_START_MS) / (FADE_END_MS - FADE_START_MS))
          );
          overlay.style.opacity = (1 - fadeP).toFixed(4);
        }
      }

      if (elapsed < FADE_END_MS) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finishAndUnmount();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [finishAndUnmount]);

  useEffect(() => {
    startChoreographyRef.current = startChoreography;
  }, [startChoreography]);

  const markImageReady = useCallback(
    (slot: "dAntes" | "dDesp" | "mAntes" | "mDesp") => {
      loadedStateRef.current[slot] = true;
      const isLandscape =
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 640px) and (orientation: landscape)")
          .matches;
      const { dAntes, dDesp, mAntes, mDesp } = loadedStateRef.current;
      if (isLandscape ? dAntes && dDesp : mAntes && mDesp) {
        startChoreographyRef.current?.();
      }
    },
    []
  );

  useEffect(() => {
    if (!mountedVisible) return;

    document.documentElement.dataset.introActive = "true";
    syncHeaderOffset();

    // Respaldo por si las imágenes ya estaban en caché o la red móvil tarda más de 750ms
    const fallbackTimer = window.setTimeout(() => {
      startChoreographyRef.current?.();
    }, 750);

    const handleResize = () => syncHeaderOffset();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismissSmoothly(320);
      }
    };
    const handleScroll = () => {
      syncHeaderOffset();
      if (window.scrollY > 56) {
        dismissSmoothly(360);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
      delete document.documentElement.dataset.introActive;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [mountedVisible, syncHeaderOffset, dismissSmoothly]);

  if (!mountedVisible) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="region"
      aria-label={content.regionLabel}
      className="cm-hero-intro-overlay"
    >
      {/* Capa base completa: Rostro ANTES (con imperfecciones faciales) */}
      <div ref={beforeScaleRef} className="cm-hero-intro-scale-layer">
        <div className="cm-hero-intro-media cm-hero-intro-media--landscape">
          <Image
            src="/images/intro/rostro-antes-desktop.jpg"
            alt={content.beforeAlt}
            fill
            priority
            sizes="100vw"
            onLoad={() => markImageReady("dAntes")}
            className="cm-hero-intro-img cm-hero-intro-img--landscape"
          />
        </div>
        <div className="cm-hero-intro-media cm-hero-intro-media--portrait">
          <Image
            src="/images/intro/rostro-antes-movil.jpg"
            alt={content.beforeAlt}
            fill
            priority
            sizes="100vw"
            onLoad={() => markImageReady("mAntes")}
            className="cm-hero-intro-img cm-hero-intro-img--portrait"
          />
        </div>
      </div>

      {/* Capa revelada de derecha (100%) al centro (50%): Rostro DESPUÉS (corrección facial) */}
      <div
        ref={afterLayerRef}
        className="cm-hero-intro-after-clip"
      >
        <div ref={afterScaleRef} className="cm-hero-intro-scale-layer">
          <div className="cm-hero-intro-media cm-hero-intro-media--landscape">
            <Image
              src="/images/intro/rostro-despues-desktop.jpg"
              alt={content.afterAlt}
              fill
              priority
              sizes="100vw"
              onLoad={() => markImageReady("dDesp")}
              className="cm-hero-intro-img cm-hero-intro-img--landscape"
            />
          </div>
          <div className="cm-hero-intro-media cm-hero-intro-media--portrait">
            <Image
              src="/images/intro/rostro-despues-movil.jpg"
              alt={content.afterAlt}
              fill
              priority
              sizes="100vw"
              onLoad={() => markImageReady("mDesp")}
              className="cm-hero-intro-img cm-hero-intro-img--portrait"
            />
          </div>
        </div>
      </div>

      {/* Línea divisoria dorada vertical con ícono doble flecha centrado */}
      <div
        ref={dividerRef}
        aria-hidden="true"
        className="cm-hero-intro-divider"
      >
        <span className="cm-hero-intro-handle">
          <ChevronLeftIcon className="cm-hero-intro-handle-chevron" />
          <ChevronRightIcon className="cm-hero-intro-handle-chevron" />
        </span>
      </div>

      {/* Etiquetas simétricas al detenerse exactamente a la mitad (50% Antes | 50% Después) */}
      <div
        ref={badgesRef}
        aria-hidden="true"
        className="cm-hero-intro-badges"
      >
        <span className="cm-hero-intro-pill cm-hero-intro-pill--before">
          {content.beforeBadge}
        </span>
        <span className="cm-hero-intro-pill cm-hero-intro-pill--after">
          {content.afterBadge}
        </span>
      </div>

      {/* Control accesible para saltar la intro en cualquier momento */}
      <div className="cm-hero-intro-skip-dock">
        <Button
          type="button"
          variant="ghost"
          onClick={() => dismissSmoothly(360)}
          className="cm-hero-intro-skip-btn"
        >
          <span>{content.skipLabel}</span>
          <ArrowRightIcon className="size-4" />
        </Button>
      </div>
    </div>
  );
}
