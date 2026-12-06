"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  getServiceHrefByName,
  SERVICE_CATALOGS,
} from "@/components/services/services-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import {
  BODY_DROPDOWN_SERVICES,
  FACIAL_DROPDOWN_SERVICES,
  HOME_ABOUT_BADGES,
  HOME_CLINICAL_CASES,
  HOME_COUNTERS,
  HOME_FOOTER_MENU,
  HOME_FOOTER_SERVICES,
  HOME_INFRA_ROWS,
  HOME_NAV_LINKS,
  HOME_PILLARS,
  HOME_PROTOTYPE_FAQS,
  HOME_SPECIALTY_SLIDES,
  HOME_TESTIMONIAL_QUOTES,
  type HomePillarItem,
} from "@/components/home/home-data";
import "./home-prototype.css";

interface SplitSegment {
  text: string;
  className?: string;
}

function SplitTitle({
  as: Tag = "h2",
  className = "",
  segments,
}: {
  as?: "h1" | "h2";
  className?: string;
  segments: readonly SplitSegment[];
}) {
  return (
    <Tag className={`text-anime-2 ${className}`.trim()}>
      {segments.map((seg, segIdx) =>
        seg.className ? (
          <span key={`${segIdx}-${seg.text}`} className={seg.className}>
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={`${segIdx}-${seg.text}`}>
            {seg.text}
          </React.Fragment>
        )
      )}
    </Tag>
  );
}

function ArrowUpRightSvg({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function renderAboutBadgeIcon(
  kind: "maxillofacial" | "shield" | "globe" | "artistic"
) {
  switch (kind) {
    case "maxillofacial":
      return (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M6.5 5.5c0 6.5 1.8 11.2 5.5 14 3.7-2.8 5.5-7.5 5.5-14" />
          <circle cx="12" cy="9.5" r="2.25" />
        </svg>
      );
    case "shield":
      return (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M12 3 5 6v5.5c0 4.5 3 8.6 7 9.8 4-1.2 7-5.3 7-9.8V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "globe":
      return (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8" />
          <path d="M3.6 15h16.8" />
          <path d="M12 3a14 14 0 0 1 0 18" />
        </svg>
      );
    case "artistic":
      return (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M12 3.5c-4 0-6.8 3-6.8 7.4 0 4.7 3.1 9.2 6.8 9.2s6.8-4.5 6.8-9.2c0-4.4-2.8-7.4-6.8-7.4Z" />
          <path d="M9.5 15c.8.6 1.6.9 2.5.9s1.7-.3 2.5-.9" />
        </svg>
      );
  }
}

function renderPillarIcon(kind: HomePillarItem["iconKind"]) {
  switch (kind) {
    case "clinic":
      return (
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 11h6" />
          <path d="M12 8v6" />
        </svg>
      );
    case "shield":
      return (
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M12 3 5 6v5.5c0 4.5 3 8.6 7 9.8 4-1.2 7-5.3 7-9.8V6l-7-3Z" />
          <path d="M12 8v5" />
          <path d="M9.5 10.5h5" />
        </svg>
      );
    case "chat":
      return (
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8 10h8" />
          <path d="M8 13h5" />
        </svg>
      );
    case "heart":
      return (
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
        </svg>
      );
  }
}

const SPLIT_VIDEO_TIME = 8.37;
const GMAP_BASE_QUERY =
  "-16.39118,-71.54727+(Cl%C3%ADnica%20Multiest%C3%A9tica%20%C2%B7%20Urb.%20Le%C3%B3n%20XIII%20K-8)";

export function HomeView() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const navSubWrapRef = useRef<HTMLDivElement | null>(null);
  const navSubBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobBurgerRef = useRef<HTMLButtonElement | null>(null);
  const mobNavPanelRef = useRef<HTMLDivElement | null>(null);
  const navCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const svcViewportRef = useRef<HTMLDivElement | null>(null);
  const svcTrackRef = useRef<HTMLDivElement | null>(null);
  const parallaxSectionRef = useRef<HTMLElement | null>(null);
  const parallaxImgWrapRef = useRef<HTMLDivElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  const [animReady, setAnimReady] = useState(false);
  const [headerState, setHeaderState] = useState<"top" | "hide" | "active">(
    "top"
  );
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobServicesOpen, setMobServicesOpen] = useState(false);

  const [heroChapter, setHeroChapter] = useState<"1 / 2" | "2 / 2">("1 / 2");
  const [heroVideoOpacity, setHeroVideoOpacity] = useState(1);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const [counterValues, setCounterValues] = useState<number[]>(() =>
    HOME_COUNTERS.map((c) => c.target)
  );
  const countersAnimatedRef = useRef(false);

  const [pressedPillarId, setPressedPillarId] = useState<string | null>(null);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [quoteFading, setQuoteFading] = useState(false);
  const quoteAnimatingRef = useRef(false);

  const [mapMode, setMapMode] = useState<"street" | "sat">("street");
  const [mapFading, setMapFading] = useState(false);

  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [selectedService, setSelectedService] = useState<string>(
    FACIAL_DROPDOWN_SERVICES[0]
  );
  const [formStatus, setFormStatus] = useState("");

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

  const pickService = useCallback(
    (svcName: string) => {
      setSelectedService(svcName);
      closeDesktopMenu();
      setMobileMenuOpen(false);
    },
    [closeDesktopMenu]
  );

  // Cerrar menús al hacer clic afuera o pulsar Escape
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        navSubWrapRef.current &&
        !navSubWrapRef.current.contains(e.target as Node)
      ) {
        closeDesktopMenu();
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

  // Header inteligente al hacer scroll + efecto parallax en el banner de video
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handleScrollAndResize = () => {
      const y = window.scrollY;
      if (y <= 210) {
        setHeaderState("top");
      } else if (y < 560) {
        setHeaderState("hide");
      } else {
        setHeaderState("active");
      }

      const sec = parallaxSectionRef.current;
      const wrap = parallaxImgWrapRef.current;
      if (sec && wrap) {
        if (reduced || window.innerWidth < 768) {
          wrap.style.transform = "";
        } else {
          const rect = sec.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const progress =
              (window.innerHeight - rect.top) /
              (window.innerHeight + rect.height);
            wrap.style.transform = `scale(1.12) translateY(${(progress - 0.5) * 40}px)`;
          } else {
            wrap.style.transform = "";
          }
        }
      }
    };

    const raf = requestAnimationFrame(handleScrollAndResize);
    window.addEventListener("scroll", handleScrollAndResize, { passive: true });
    window.addEventListener("resize", handleScrollAndResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScrollAndResize);
      window.removeEventListener("resize", handleScrollAndResize);
    };
  }, []);

  // Medición responsiva y desplazamiento suave del carrusel de Especialidades
  const scrollToSlide = useCallback((slideIdx: number, smooth: boolean) => {
    const w = window.innerWidth;
    const vis = w >= 1056 ? 3 : w >= 736 ? 2 : 1;
    const maxIdx = Math.max(0, HOME_SPECIALTY_SLIDES.length - vis);
    const clampedIdx = slideIdx > maxIdx ? 0 : slideIdx < 0 ? maxIdx : slideIdx;

    const viewport = svcViewportRef.current;
    const track = svcTrackRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".carousel-card");
    if (viewport && track && firstCard) {
      const gapPx =
        parseFloat(
          getComputedStyle(track).columnGap || getComputedStyle(track).gap || "24"
        ) || 24;
      const stepPx = firstCard.getBoundingClientRect().width + gapPx;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      viewport.scrollTo({
        left: Math.round(clampedIdx * stepPx),
        behavior: smooth && !reduced ? "smooth" : "auto",
      });
    }
    return clampedIdx;
  }, []);

  useEffect(() => {
    const onResize = () => {
      setCurrentSlide((prev) => scrollToSlide(prev, false));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [scrollToSlide]);

  const advanceCarousel = useCallback(
    (delta: number) => {
      setCurrentSlide((prev) => scrollToSlide(prev + delta, true));
    },
    [scrollToSlide]
  );

  useEffect(() => {
    if (carouselPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => advanceCarousel(1), 5400);
    return () => clearInterval(id);
  }, [advanceCarousel, carouselPaused]);

  // Motor de apariciones (.text-anime-2, .wow-up, .img-curtain), conteo de métricas y cursor puntual
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      heroVideoRef.current?.pause();
      return;
    }

    const readyRaf = requestAnimationFrame(() => {
      setAnimReady(true);
    });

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

    root
      .querySelectorAll(".text-anime-2, .wow-up, .img-curtain")
      .forEach((el) => revealObserver.observe(el));

    const counterBox = root.querySelector(".counter-unified-box");
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || countersAnimatedRef.current) return;
          countersAnimatedRef.current = true;
          obs.unobserve(entry.target);

          const duration = 2800;
          const tStart = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - tStart) / duration);
            const eased = 1 - Math.pow(1 - p, 4);
            setCounterValues(
              HOME_COUNTERS.map((c) => Math.round(c.target * eased))
            );
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );

    if (counterBox) counterObserver.observe(counterBox);

    let cursorRaf = 0;
    const cursorEl = cursorDotRef.current;
    let cleanupPointer: (() => void) | null = null;

    if (
      cursorEl &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      let targetX = -40;
      let targetY = -40;
      let curX = -40;
      let curY = -40;
      let active = false;

      const onMove = (e: PointerEvent) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!active) {
          curX = targetX;
          curY = targetY;
          active = true;
          cursorEl.style.opacity = "0.85";
        }
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      cleanupPointer = () => window.removeEventListener("pointermove", onMove);

      const renderCursor = () => {
        if (active) {
          curX += (targetX - curX) * 0.15;
          curY += (targetY - curY) * 0.15;
          cursorEl.style.transform = `translate3d(${curX - 4}px, ${curY - 4}px, 0)`;
        }
        cursorRaf = requestAnimationFrame(renderCursor);
      };
      cursorRaf = requestAnimationFrame(renderCursor);
    }

    return () => {
      cancelAnimationFrame(readyRaf);
      cancelAnimationFrame(cursorRaf);
      cleanupPointer?.();
      revealObserver.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  const toggleHeroChapter = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    const nextTime =
      vid.currentTime < SPLIT_VIDEO_TIME ? SPLIT_VIDEO_TIME + 0.08 : 0.05;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vid.currentTime = nextTime;
      vid.play().catch(() => {});
      return;
    }
    setHeroVideoOpacity(0.32);
    setTimeout(() => {
      vid.currentTime = nextTime;
      vid.play().catch(() => {});
      requestAnimationFrame(() => setHeroVideoOpacity(1));
    }, 220);
  };

  const handleNextQuote = () => {
    if (quoteAnimatingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setQuoteIdx((prev) => (prev + 1) % HOME_TESTIMONIAL_QUOTES.length);
      return;
    }
    quoteAnimatingRef.current = true;
    setQuoteFading(true);
    setTimeout(() => {
      setQuoteIdx((prev) => (prev + 1) % HOME_TESTIMONIAL_QUOTES.length);
      setQuoteFading(false);
      setTimeout(() => {
        quoteAnimatingRef.current = false;
      }, 380);
    }, 260);
  };

  const handleMapModeChange = (mode: "street" | "sat") => {
    if (mode === mapMode) return;
    setMapFading(true);
    setMapMode(mode);
    setTimeout(() => setMapFading(false), 240);
  };

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = formName.trim() || "Paciente";
    const cleanPhone = formPhone.trim();
    const phoneNote = cleanPhone ? ` (${cleanPhone})` : "";
    const msg = `Buen día, soy ${cleanName}${phoneNote} y deseo evaluar ${selectedService} con la Dra. Gabriela Delgado.`;
    setFormStatus(
      `Listo para enviar a WhatsApp (${SITE_CONFIG.whatsappDisplay}): ${msg}`
    );
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const gmapEmbedSrc =
    mapMode === "sat"
      ? `https://maps.google.com/maps?q=${GMAP_BASE_QUERY}&t=k&z=18&hl=es&ie=UTF8&iwloc=&output=embed`
      : `https://maps.google.com/maps?q=${GMAP_BASE_QUERY}&t=&z=17&hl=es&ie=UTF8&iwloc=&output=embed`;

  const directWaFloatUrl =
    "https://wa.me/51960928384?text=Hola%20Dra.%20Gabriela%20Delgado,%20deseo%20agendar%20una%20evaluaci%C3%B3n";

  return (
    <div
      ref={rootRef}
      data-anim-ready={animReady ? "true" : "false"}
      className="home-ref-root"
    >
      {/* 0. HEADER FLOTANTE E INTELIGENTE + SUBMENÚ DE CRISTAL TRANSLÚCIDO */}
      <header id="ref-header" className="ref-header" data-state={headerState}>
        <div className="ref-header-backdrop" aria-hidden="true" />
        <div className="ref-container">
          <div className="ref-header-bar">
            <a
              href="#inicio"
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
            </a>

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
                    ref={navSubBtnRef}
                    id="nav-sub-btn"
                    type="button"
                    variant="ghost"
                    aria-haspopup="true"
                    aria-expanded={desktopSubmenuOpen}
                    aria-controls="nav-sub-menu"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (desktopSubmenuOpen) {
                        closeDesktopMenu();
                      } else {
                        openDesktopMenu();
                      }
                    }}
                    className="nav-top-link"
                  >
                    <span>Servicios</span>
                    <svg
                      id="nav-sub-chevron"
                      className="nav-chevron w-4 h-4"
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
                      {/* Categoría 1: Cirugía Maxilofacial y Armonización Facial (11 servicios) */}
                      <div className="col-span-8 pr-6 svc-col-divider">
                        <Link
                          href={SERVICE_CATALOGS.facial.href}
                          onClick={closeDesktopMenu}
                          className="svc-cat-head svc-cat-head--link"
                        >
                          <span className="inline-flex items-center gap-2">
                            <span className="svc-cat-dot" aria-hidden="true" />
                            <span>
                              Cirugía Maxilofacial y Armonización Facial
                            </span>
                          </span>
                          <span className="text-xs font-semibold txt-gold">
                            Ver catálogo ↗
                          </span>
                        </Link>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                          {FACIAL_DROPDOWN_SERVICES.map((svc) => (
                            <Link
                              key={svc}
                              href={getServiceHrefByName(svc)}
                              onClick={closeDesktopMenu}
                              className="svc-drop-link"
                            >
                              <span>{svc}</span>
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

                      {/* Categoría 2: Cirugía Estética Corporal (5 servicios) */}
                      <div className="col-span-4">
                        <Link
                          href={SERVICE_CATALOGS.corporal.href}
                          onClick={closeDesktopMenu}
                          className="svc-cat-head svc-cat-head--link"
                        >
                          <span className="inline-flex items-center gap-2">
                            <span className="svc-cat-dot" aria-hidden="true" />
                            <span>Cirugía Estética Corporal</span>
                          </span>
                          <span className="text-xs font-semibold txt-gold">
                            Ver ↗
                          </span>
                        </Link>
                        <div className="space-y-1">
                          {BODY_DROPDOWN_SERVICES.map((svc) => (
                            <Link
                              key={svc}
                              href={getServiceHrefByName(svc)}
                              onClick={closeDesktopMenu}
                              className="svc-drop-link"
                            >
                              <span>{svc}</span>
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

                {HOME_NAV_LINKS.map((item) =>
                  item.href.startsWith("/") ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="nav-top-link"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a key={item.href} href={item.href} className="nav-top-link">
                      {item.label}
                    </a>
                  )
                )}
              </div>

              <a
                href="#contacto"
                className="ref-btn ref-btn--header shrink-0"
              >
                <span>AGENDAR CITA</span>
                <span className="ref-btn-circle" aria-hidden="true">
                  <ArrowUpRightSvg />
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
            className="ref-mobile-menu space-y-1 text-base"
          >
            <div
              data-open={mobServicesOpen ? "true" : "false"}
              className="mob-svc-group"
            >
              <Button
                type="button"
                variant="ghost"
                aria-expanded={mobServicesOpen}
                aria-controls="mob-svc-subpanel"
                onClick={() => setMobServicesOpen((v) => !v)}
                className="mob-svc-summary"
              >
                <span>Servicios</span>
                <svg
                  className="nav-chevron w-4 h-4"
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
                className="mob-svc-panel"
              >
                <div className="mob-svc-inner">
                  <div className="px-2 pb-3 pt-1 space-y-3">
                    <div>
                      <Link
                        href={SERVICE_CATALOGS.facial.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="svc-cat-head svc-cat-head--link"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="svc-cat-dot" aria-hidden="true" />
                          <span>Cirugía Maxilofacial y Armonización Facial</span>
                        </span>
                      </Link>
                      <div className="space-y-1">
                        {FACIAL_DROPDOWN_SERVICES.map((svc) => (
                          <Link
                            key={svc}
                            href={getServiceHrefByName(svc)}
                            onClick={() => setMobileMenuOpen(false)}
                            className="mob-svc-link"
                          >
                            {svc}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Link
                        href={SERVICE_CATALOGS.corporal.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="svc-cat-head svc-cat-head--link"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="svc-cat-dot" aria-hidden="true" />
                          <span>Cirugía Estética Corporal</span>
                        </span>
                      </Link>
                      <div className="space-y-1">
                        {BODY_DROPDOWN_SERVICES.map((svc) => (
                          <Link
                            key={svc}
                            href={getServiceHrefByName(svc)}
                            onClick={() => setMobileMenuOpen(false)}
                            className="mob-svc-link"
                          >
                            {svc}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {HOME_NAV_LINKS.map((item, idx) =>
              item.href.startsWith("/") ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`mob-nav-link ${idx === HOME_NAV_LINKS.length - 1 ? "font-semibold" : ""}`.trim()}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`mob-nav-link ${idx === HOME_NAV_LINKS.length - 1 ? "font-semibold" : ""}`.trim()}
                >
                  {item.label}
                </a>
              )
            )}
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO CON VIDEO CINEMATOGRÁFICO EN BUCLE A PANTALLA COMPLETA */}
        <section
          id="inicio"
          aria-label="Portada clínica Dra. Gabriela Delgado"
          className="ref-hero"
        >
          <Image
            src="/images/doctora/dra-hero-1.jpg"
            alt="Dra. Gabriela Delgado Silva, cirujana facial y maxilofacial en Arequipa"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top select-none"
          />
          <video
            ref={heroVideoRef}
            id="hero-bg-video"
            src="/videos/video-portada-bucle-01-05.mp4"
            poster="/images/doctora/dra-hero-1.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              const nextChap =
                e.currentTarget.currentTime < SPLIT_VIDEO_TIME
                  ? "1 / 2"
                  : "2 / 2";
              setHeroChapter((prev) => (prev === nextChap ? prev : nextChap));
            }}
            style={{ opacity: heroVideoOpacity }}
            className="hero-video-fade absolute inset-0 w-full h-full object-cover select-none"
          />
          <div className="ref-hero-veil absolute inset-0 pointer-events-none" />

          <div className="hero-scene-dock hidden sm:inline-flex absolute left-8 top-1/2 -translate-y-1/2 z-20 items-center gap-1 p-1 rounded-full">
            <Button
              id="hero-prev-btn"
              type="button"
              variant="ghost"
              aria-label="Escena anterior de portada"
              onClick={toggleHeroChapter}
              className="hero-step-btn"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="m15 6-6 6 6 6" />
              </svg>
            </Button>
            <span
              id="hero-slide-count"
              className="px-2 text-xs font-semibold txt-white"
            >
              {heroChapter}
            </span>
            <Button
              id="hero-next-btn"
              type="button"
              variant="ghost"
              aria-label="Siguiente escena de portada"
              onClick={toggleHeroChapter}
              className="hero-step-btn"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </Button>
          </div>

          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20">
            <a
              href="#home-about"
              aria-label="Bajar a conocer a la Dra. Gabriela Delgado"
              className="down-bounce min-w-11 min-h-12 inline-flex items-center justify-center no-underline"
            >
              <span className="scroll-mouse-pill">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="m17 14-5 5-5-5" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        {/* 2. ESPECIALIDADES / EXPERIENCIAS EXCLUSIVAS */}
        <section id="especialidades" className="ref-specialties">
          <div className="ref-container">
            <div className="sec-intro-center">
              <span className="sec-kicker sec-kicker--white wow-up">
                Especialidades
              </span>
              <SplitTitle
                className="sec-title sec-title--white"
                segments={[{ text: "Experiencias Exclusivas" }]}
              />
            </div>

            <div
              className="carousel-shell"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
              onFocus={() => setCarouselPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setCarouselPaused(false);
                }
              }}
              onTouchStart={() => setCarouselPaused(true)}
            >
              <Button
                id="svc-prev"
                type="button"
                variant="ghost"
                aria-label="Anterior especialidad"
                onClick={() => advanceCarousel(-1)}
                className="carousel-arrow left-0"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </Button>

              <div ref={svcViewportRef} className="carousel-viewport">
                <div
                  ref={svcTrackRef}
                  id="svc-track"
                  className="carousel-track"
                >
                  {HOME_SPECIALTY_SLIDES.map((slide) => (
                    <article key={slide.id} className="carousel-card">
                      <div className="cut-100 img-sheen specialty-card-media">
                        <Image
                          src={slide.imageSrc}
                          alt={slide.imageAlt}
                          fill
                          sizes="(min-width: 1056px) 33vw, (min-width: 736px) 50vw, 100vw"
                          className="object-cover"
                        />
                        <div className="specialty-card-wash absolute inset-0 p-5 flex flex-col justify-between">
                          <h3 className="specialty-card-title font-bold">
                            {slide.title}
                          </h3>
                          <div className="flex justify-end">
                            <Link
                              href={getServiceHrefByName(slide.servicePick)}
                              aria-label={slide.actionAriaLabel}
                              className="ref-circle-btn"
                            >
                              <ArrowUpRightSvg className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <Button
                id="svc-next"
                type="button"
                variant="ghost"
                aria-label="Siguiente especialidad"
                onClick={() => advanceCarousel(1)}
                className="carousel-arrow right-0"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </Button>
            </div>

            <div className="mt-4 flex justify-center">
              <span
                id="svc-count"
                className="svc-count-pill px-4 py-1.5 rounded-full text-sm font-semibold"
              >
                {currentSlide + 1} / {HOME_SPECIALTY_SLIDES.length}{" "}
                especialidades
              </span>
            </div>
          </div>
        </section>

        {/* 3. DRA. GABRIELA DELGADO SILVA — RETRATOS ESCALONADOS */}
        <section id="home-about" className="sec-white py-14 sm:py-20">
          <div className="ref-container">
            <div className="ref-two-col">
              <div className="staggered-portraits">
                <div className="portrait-lower-left cut-100 img-curtain img-sheen">
                  <Image
                    src="/images/doctora/dra-quien-soy.jpg"
                    alt="Dra. Gabriela Delgado Silva en su consultorio de Arequipa"
                    fill
                    sizes="(min-width: 992px) 28vw, 58vw"
                    className="object-cover block"
                  />
                </div>
                <div className="portrait-upper-right cut-100 img-curtain img-sheen">
                  <Image
                    src="/images/doctora/dra-especializacion.jpg"
                    alt="Dra. Gabriela Delgado en evaluación maxilofacial"
                    fill
                    sizes="(min-width: 992px) 26vw, 54vw"
                    className="object-cover block"
                  />
                </div>
              </div>

              <div className="space-y-5">
                <SplitTitle
                  as="h1"
                  className="sec-title sec-title--ink"
                  segments={[{ text: "Dra. Gabriela Delgado Silva" }]}
                />
                <p className="m-0 text-base font-bold uppercase txt-sapphire wow-up">
                  Cirugía Facial, Maxilofacial y Armonización Facial en Cayma,
                  Arequipa
                </p>
                <p className="m-0 text-base leading-relaxed txt-body wow-up">
                  La Dra. Gabriela Delgado une precisión anatómica, ciencia y
                  sensibilidad humana en cada valoración facial. Realza tus
                  proporciones y tu seguridad personal sin moldes artificiales.
                </p>
                <p className="m-0 text-base leading-relaxed txt-body wow-up">
                  Suma más de 18 años de experiencia médica y constante
                  preparación internacional en Clínica Multiestética.
                </p>

                <div className="about-badges-grid pt-4">
                  {HOME_ABOUT_BADGES.map((badge, idx) => (
                    <div
                      key={badge.id}
                      style={
                        {
                          "--wow-delay": `${Math.min(idx * 200, 600)}ms`,
                        } as React.CSSProperties
                      }
                      className="wow-up flex items-center gap-3.5"
                    >
                      <span className="gold-soft-icon w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                        {renderAboutBadgeIcon(badge.icon)}
                      </span>
                      <h3 className="m-0 text-base font-bold txt-ink">
                        {badge.label}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INFRAESTRUCTURA MODERNA EN CAYMA */}
        <section className="sec-navy py-14 sm:py-20">
          <div className="ref-container">
            <div className="sec-intro-center mb-12">
              <span className="sec-kicker sec-kicker--white wow-up">
                Nuestra clínica en Cayma cuenta con
              </span>
              <SplitTitle
                className="sec-title sec-title--white"
                segments={[{ text: "Infraestructura Moderna" }]}
              />
            </div>

            <div className="ref-two-col">
              <article className="cut-100 img-sheen wow-up infra-big-card">
                <Image
                  src="/images/doctora/dra-hero-2.jpg"
                  alt="Consultorio exclusivo Clínica Multiestética en Cayma"
                  fill
                  sizes="(min-width: 992px) 48vw, 100vw"
                  className="object-cover"
                />
                <div className="infra-floating-box cut-50 absolute left-4 right-4 bottom-4 sm:left-6 sm:right-6 sm:bottom-6 p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="m-0 text-xl sm:text-2xl font-bold txt-ink">
                      Clínica Multiestética · Cayma
                    </h3>
                    <p className="mt-1.5 mb-0 text-sm sm:text-base txt-body">
                      Tecnología, diseño y privacidad en Urb. León XIII K-8,
                      Arequipa.
                    </p>
                  </div>
                  <a
                    href="#contacto"
                    aria-label="Agendar visita al consultorio"
                    className="ref-circle-btn"
                  >
                    <ArrowUpRightSvg className="w-4 h-4" />
                  </a>
                </div>
              </article>

              <div className="space-y-6">
                {HOME_INFRA_ROWS.map((row, idx) => (
                  <article
                    key={row.id}
                    style={
                      {
                        "--wow-delay": `${idx * 200}ms`,
                      } as React.CSSProperties
                    }
                    className={`wow-up flex items-center gap-4 ${idx > 0 ? "pt-6 infra-row-divider" : ""}`.trim()}
                  >
                    <div className="infra-thumb cut-36 img-sheen">
                      <Image
                        src={row.imageSrc}
                        alt={row.imageAlt}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="m-0 text-xl font-bold txt-white">
                        {row.title}
                      </h3>
                      <p className="mt-1.5 mb-0 text-base txt-muted-light">
                        {row.description}
                      </p>
                    </div>
                    <a
                      href={row.href}
                      aria-label={row.actionAriaLabel}
                      className="ref-circle-btn ref-circle-btn--gold"
                    >
                      <ArrowUpRightSvg className="w-4 h-4" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. BLOQUE UNIFICADO OSCURO DE 4 CONTADORES */}
        <section
          aria-label="Indicadores de trayectoria"
          className="ref-counter-band"
        >
          <div className="ref-container">
            <div className="counter-unified-box cut-100">
              {HOME_COUNTERS.map((cnt, idx) => (
                <div
                  key={cnt.id}
                  style={
                    {
                      "--wow-delay": `${Math.min(idx * 200, 600)}ms`,
                    } as React.CSSProperties
                  }
                  className="counter-cell wow-up"
                >
                  <div className="counter-num">
                    {counterValues[idx]}
                    {cnt.suffix}
                  </div>
                  <h3 className="counter-label font-bold">{cnt.title}</h3>
                  <p className="counter-desc text-sm sm:text-base leading-relaxed txt-muted-light">
                    {cnt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. NUESTRA IDENTIDAD CORPORATIVA + MEDALLÓN GIRATORIO */}
        <section id="identidad" className="sec-white py-14 sm:py-20">
          <div className="ref-container">
            <div className="ref-two-col">
              <div className="space-y-5">
                <SplitTitle
                  className="sec-title sec-title--ink"
                  segments={[
                    { text: "Nuestra Identidad " },
                    { text: "Corporativa", className: "txt-sapphire" },
                  ]}
                />
                <h3 className="m-0 text-xl font-bold txt-ink">
                  Clínica Multiestética · Dra. Gabriela Delgado
                </h3>
                <p className="m-0 text-base leading-relaxed txt-body wow-up">
                  Clínica Multiestética nació en Cayma, Arequipa, para brindar
                  cirugía facial, maxilofacial, armonización y contorno corporal
                  junto a especialistas acreditados.
                </p>
                <p className="m-0 text-base leading-relaxed txt-body wow-up">
                  Más de 18 años de experiencia respaldan procedimientos
                  seguros, resultados armónicos y calidez humana en cada etapa.
                </p>
                <div className="pt-2">
                  <a href="#contacto" className="ref-btn wow-up">
                    <span>Conocer La Clínica</span>
                    <span className="ref-btn-circle" aria-hidden="true">
                      <ArrowUpRightSvg />
                    </span>
                  </a>
                </div>
              </div>

              <div className="mission-frame-wrap">
                <div className="mission-photo cut-100 img-curtain img-sheen">
                  <Image
                    src="/images/doctora/dra-historia.jpg"
                    alt="Dra. Gabriela Delgado en Clínica Multiestética"
                    fill
                    sizes="(min-width: 992px) 42vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="mission-medallion absolute left-0 bottom-0 w-36 h-36 sm:w-40 sm:h-40 rounded-full flex items-center justify-center"
                >
                  <svg
                    className="w-28 h-28 medallion-spin"
                    viewBox="0 0 120 120"
                  >
                    <defs>
                      <path
                        id="homeSealPath"
                        d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <text fontSize="9.2" fontWeight="800" fill="currentColor">
                      <textPath href="#homeSealPath">
                        EXCELENCIA MÉDICA · +18 AÑOS · AREQUIPA ·
                      </textPath>
                    </text>
                    <path
                      d="m60 40 5.2 10.6 11.7 1.7-8.5 8.2 2 11.6L60 66.6 49.6 72.1l2-11.6-8.5-8.2 11.7-1.7L60 40Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. NUESTROS PILARES (4 TARJETAS CON ONDA ASCENDENTE) */}
        <section className="sec-navy py-14 sm:py-20">
          <div className="ref-container">
            <div className="sec-intro-center mb-12">
              <span className="sec-kicker sec-kicker--white wow-up">
                Dra. Gabriela Delgado · Clínica Multiestética
              </span>
              <SplitTitle
                className="sec-title sec-title--white"
                segments={[{ text: "Nuestros Pilares" }]}
              />
            </div>

            <div className="pillars-4col">
              {HOME_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.id}
                  tabIndex={0}
                  data-pressed={
                    pressedPillarId === pillar.id ? "true" : undefined
                  }
                  onClick={() =>
                    setPressedPillarId((prev) =>
                      prev === pillar.id ? null : pillar.id
                    )
                  }
                  style={
                    {
                      "--wow-delay": `${Math.min(idx * 200, 600)}ms`,
                    } as React.CSSProperties
                  }
                  className="pillar-box cut-50 wow-up"
                >
                  <div>
                    <span className="pillar-icon-circle w-16 h-16 rounded-full inline-flex items-center justify-center mb-6">
                      {renderPillarIcon(pillar.iconKind)}
                    </span>
                    <p className="pillar-p m-0 text-base leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pillar-foot pt-5 mt-6">
                    <h3 className="pillar-title m-0 text-xl font-bold">
                      {pillar.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. RESULTADOS: NUESTRAS OBRAS DE ARTE FACIAL */}
        <section id="resultados" className="sec-white py-14 sm:py-20">
          <div className="ref-container">
            <div className="sec-intro-center mb-12">
              <span className="sec-kicker sec-kicker--sapphire wow-up">
                Resultados en Arequipa
              </span>
              <SplitTitle
                className="sec-title sec-title--ink"
                segments={[
                  { text: "Nuestras Obras " },
                  { text: "De Arte Facial", className: "txt-sapphire" },
                ]}
              />
            </div>

            <div className="results-3col">
              {HOME_CLINICAL_CASES.map((item, idx) => (
                <article
                  key={item.id}
                  style={
                    {
                      "--wow-delay": `${Math.min(idx * 200, 600)}ms`,
                    } as React.CSSProperties
                  }
                  className="wow-up space-y-3"
                >
                  <div className="cut-80 img-sheen case-card-media">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 32vw, (min-width: 736px) 48vw, 100vw"
                      className="object-cover"
                    />
                    <span className="case-card-badge absolute left-3 bottom-3 px-3 py-1.5 rounded text-sm font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <a
                    href="#contacto"
                    onClick={() => pickService(item.servicePick)}
                    className="min-h-12 inline-flex items-center gap-3 text-lg font-bold no-underline txt-ink"
                  >
                    <span>Ver Caso Clínico</span>
                    <span className="case-link-circle w-8 h-8 rounded-full inline-flex items-center justify-center">
                      <ArrowUpRightSvg />
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9A. ESCENA OSCURA DE TESTIMONIOS */}
        <section id="testimonios" className="verse-section py-16 sm:py-20">
          <div className="ref-container">
            <div className="ref-two-col">
              <div className="space-y-5">
                <SplitTitle
                  className="sec-title sec-title--white"
                  segments={[{ text: "Testimonios De Nuestros Pacientes" }]}
                />
                <p
                  id="verse-quote-text"
                  style={{
                    opacity: quoteFading ? 0 : 1,
                    transform: quoteFading
                      ? "translateY(0.5rem)"
                      : "translateY(0)",
                  }}
                  className="verse-quote-fade m-0 text-base sm:text-lg leading-relaxed txt-white"
                >
                  {HOME_TESTIMONIAL_QUOTES[quoteIdx]}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a href="#contacto" className="ref-btn ref-btn--gold">
                    <span>Evaluar Mi Caso</span>
                    <span className="ref-btn-circle" aria-hidden="true">
                      <ArrowUpRightSvg />
                    </span>
                  </a>
                  <Button
                    id="next-quote-btn"
                    type="button"
                    variant="ghost"
                    onClick={handleNextQuote}
                    className="next-quote-btn"
                  >
                    Siguiente testimonio
                  </Button>
                </div>
              </div>

              <div className="verse-portrait-frame cut-80 img-sheen">
                <Image
                  src="/images/quien-soy/peachy-armonizacion.jpg"
                  alt="Retrato editorial de paciente en Clínica Multiestética"
                  fill
                  sizes="(min-width: 992px) 34vw, 85vw"
                  className="object-cover object-top block select-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9B. BANDA CTA CON FLECHA EN ESPIRAL Y BOTÓN BLANCO */}
        <section
          aria-label="Respaldo de especialistas"
          className="sec-night py-12"
        >
          <div className="ref-container">
            <div className="cta-strip-row">
              <SplitTitle
                className="sec-title sec-title--white cta-strip-title"
                segments={[
                  {
                    text: "Descubre La Atención Integral Junto A Especialistas Acreditados En Arequipa",
                  },
                ]}
              />

              <div className="flex items-center gap-6">
                <svg
                  className="spiral-float hidden sm:block w-24 h-14 shrink-0 txt-gold"
                  viewBox="0 0 120 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path
                    d="M8 38c18 18 42 14 46-4 3-12-10-16-14-5-4 12 18 28 66 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="m98 28 10 5-6 10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <a
                  href="#contacto"
                  className="ref-btn ref-btn--white shrink-0"
                >
                  <span>Agendar Valoración</span>
                  <span className="ref-btn-circle" aria-hidden="true">
                    <ArrowUpRightSvg />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 10. TURISMO MÉDICO Y QUIRÚRGICO EN AREQUIPA */}
        <section id="turismo" className="sec-white py-14 sm:py-20">
          <div className="ref-container">
            <div className="ref-two-col">
              <div className="turismo-photo cut-100 img-curtain img-sheen">
                <Image
                  src="/images/quien-soy/peachy-maxilofacial.jpg"
                  alt="Atención a pacientes viajeros en Arequipa"
                  fill
                  sizes="(min-width: 992px) 44vw, 92vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-5">
                <div>
                  <span className="sec-kicker sec-kicker--sapphire wow-up">
                    Perú · Arequipa
                  </span>
                  <SplitTitle
                    className="sec-title sec-title--ink"
                    segments={[
                      { text: "Turismo " },
                      { text: "Médico Facial", className: "txt-sapphire" },
                    ]}
                  />
                </div>

                <div className="space-y-3 pt-1">
                  <div className="wow-up flex items-center gap-3.5">
                    <span className="gold-soft-icon w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4" />
                        <path d="M8 2v4" />
                        <path d="M3 10h18" />
                      </svg>
                    </span>
                    <span className="text-base font-semibold txt-ink">
                      Fechas programadas previa coordinación
                    </span>
                  </div>

                  <div className="wow-up flex items-center gap-3.5">
                    <span className="gold-soft-icon w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0c0 4.9 6.5 10.5 6.5 10.5Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </span>
                    <span className="text-base font-semibold txt-ink">
                      Ubicación exclusiva en Urb. León XIII K-8, Cayma
                    </span>
                  </div>
                </div>

                <p className="m-0 text-base leading-relaxed txt-body wow-up">
                  Recibimos en Cayma, Arequipa, a pacientes de Cusco, Puno,
                  Tacna, Moquegua, Lima y el extranjero. Planificamos cada
                  cirugía o armonización según tus tiempos y días de estadía.
                </p>
                <p className="m-0 text-base leading-relaxed txt-body wow-up">
                  Accede a seguimiento personalizado, total discreción y
                  valoración bilingüe en español e inglés.
                </p>

                <div className="pt-2">
                  <a href="#contacto" className="ref-btn wow-up">
                    <span>Asegura Tu Evaluación</span>
                    <span className="ref-btn-circle" aria-hidden="true">
                      <ArrowUpRightSvg />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. BANNER PARALLAX DE VIDEO CON BOTÓN PLAY CENTRAL */}
        <section
          ref={parallaxSectionRef}
          aria-label="Presentación en video de la clínica"
          className="relative h-72 sm:h-96 flex items-center justify-center overflow-clip"
        >
          <div
            ref={parallaxImgWrapRef}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/images/especialidades/esp-cirugia-corporal.jpg"
              alt="Práctica quirúrgica y estética en Clínica Multiestética"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="parallax-banner-veil absolute inset-0" />
          <Button
            id="banner-play-btn"
            type="button"
            variant="ghost"
            aria-label="Reproducir presentación de cambio facial"
            onClick={() => {
              document
                .getElementById("inicio")
                ?.scrollIntoView({ behavior: "smooth" });
              if (heroVideoRef.current) {
                heroVideoRef.current.currentTime = 0.05;
                heroVideoRef.current.play().catch(() => {});
              }
            }}
            className="play-ripple-btn"
          >
            <svg
              className="w-7 h-7 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7 5.5v13l10-6.5-10-6.5Z" />
            </svg>
          </Button>
        </section>

        {/* 12. MAPA INTERACTIVO MINIMALISTA GOOGLE MAPS + FAQS MINIMALISTAS + EVALUACIÓN */}
        <section id="ubicacion" className="sec-white py-16">
          <div className="ref-container">
            <div className="mb-16 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <SplitTitle
                    className="sec-title sec-title--ink"
                    segments={[
                      { text: "Nuestra ", className: "txt-body" },
                      { text: "Ubicación" },
                    ]}
                  />
                  <p className="m-0 text-base font-medium txt-body wow-up">
                    Clínica Multiestética · Urb. León XIII K-8, Cayma, Arequipa
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div
                    role="tablist"
                    aria-label="Vista de Google Maps"
                    className="map-seg-control"
                  >
                    <Button
                      type="button"
                      variant="ghost"
                      role="tab"
                      aria-selected={mapMode === "street"}
                      onClick={() => handleMapModeChange("street")}
                      className="map-seg-btn"
                    >
                      Mapa
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      role="tab"
                      aria-selected={mapMode === "sat"}
                      onClick={() => handleMapModeChange("sat")}
                      className="map-seg-btn"
                    >
                      Satélite
                    </Button>
                  </div>

                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=-16.39118,-71.54727"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ref-btn"
                  >
                    <span>Cómo Llegar</span>
                    <span className="ref-btn-circle" aria-hidden="true">
                      <ArrowUpRightSvg />
                    </span>
                  </a>
                </div>
              </div>

              <div className="clinic-map-minimal cut-100 wow-up">
                <iframe
                  id="clinic-gmap-iframe"
                  style={{ opacity: mapFading ? 0.45 : 1 }}
                  className="clinic-gmap-frame"
                  title="Mapa interactivo de Google Maps de Clínica Multiestética en Urb. León XIII K-8, Cayma, Arequipa"
                  src={gmapEmbedSrc}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div id="faqs" className="ref-two-col pt-12 faqs-top-border">
              <div className="space-y-6">
                <SplitTitle
                  className="sec-title sec-title--ink sec-title--faq"
                  segments={[
                    { text: "Consultas ", className: "txt-body" },
                    { text: "Frecuentes" },
                  ]}
                />

                <div
                  role="region"
                  aria-label="Consultas frecuentes"
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && openFaqId) {
                      const prevId = openFaqId;
                      setOpenFaqId(null);
                      document.getElementById(`faq-btn-${prevId}`)?.focus();
                    }
                  }}
                  className="min-faq-list space-y-2"
                >
                  {HOME_PROTOTYPE_FAQS.map((faq, idx) => {
                    const isOpen = openFaqId === faq.id;
                    const btnId = `faq-btn-${faq.id}`;
                    const panId = `faq-pan-${faq.id}`;
                    return (
                      <div
                        key={faq.id}
                        data-open={isOpen ? "true" : "false"}
                        style={
                          {
                            "--wow-delay": `${Math.min(idx * 70, 280)}ms`,
                          } as React.CSSProperties
                        }
                        className="min-faq-item wow-up"
                      >
                        <Button
                          id={btnId}
                          type="button"
                          variant="ghost"
                          aria-expanded={isOpen}
                          aria-controls={panId}
                          onClick={() =>
                            setOpenFaqId((prev) =>
                              prev === faq.id ? null : faq.id
                            )
                          }
                          className="min-faq-trigger"
                        >
                          <span>{faq.question}</span>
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
                          id={panId}
                          role="region"
                          aria-labelledby={btnId}
                          inert={!isOpen}
                          className="min-faq-panel"
                        >
                          <div className="min-faq-inner">
                            <p className="m-0 px-4 pb-4 text-base leading-relaxed txt-body">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                id="contacto"
                className="sec-navy cut-100 p-6 sm:p-8 space-y-4 wow-up"
              >
                <h3 className="m-0 text-2xl sm:text-3xl font-extrabold uppercase txt-white">
                  Agenda Tu Evaluación
                </h3>
                <p className="m-0 text-sm sm:text-base txt-muted-light">
                  Urb. León XIII K-8, Cayma, Arequipa · WhatsApp directo +51 960
                  928 384
                </p>
                <form
                  id="booking-form"
                  onSubmit={handleBookingSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="in-name" className="ref-form-label">
                        Nombre completo
                      </Label>
                      <Input
                        id="in-name"
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Ej. Valeria Paredes"
                        className="ref-form-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="in-phone" className="ref-form-label">
                        WhatsApp o teléfono
                      </Label>
                      <Input
                        id="in-phone"
                        type="tel"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="Ej. +51 960 928 384"
                        className="ref-form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="in-proc" className="ref-form-label">
                      Servicio de interés
                    </Label>
                    <Select
                      id="in-proc"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="ref-form-input"
                    >
                      <optgroup label="Cirugía Maxilofacial y Armonización Facial">
                        {FACIAL_DROPDOWN_SERVICES.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Cirugía Estética Corporal">
                        {BODY_DROPDOWN_SERVICES.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </optgroup>
                    </Select>
                  </div>
                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="ghost"
                      className="ref-btn ref-btn--gold"
                    >
                      <span>Enviar Por WhatsApp</span>
                      <span className="ref-btn-circle" aria-hidden="true">
                        <ArrowUpRightSvg />
                      </span>
                    </Button>
                  </div>
                  {formStatus && (
                    <p
                      id="form-status"
                      role="status"
                      className="m-0 text-xs font-semibold txt-white"
                    >
                      {formStatus}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 13. FOOTER DE 4 COLUMNAS CON MENÚ Y SERVICIOS EN SEMINEGRITA SIN PUNTOS */}
      <footer className="ref-main-footer">
        <div className="ref-container">
          <div className="ref-footer-grid">
            <div className="ref-footer-brand-col">
              <a
                href="#inicio"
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
                  <span className="w-full text-center text-xl font-bold leading-tight txt-white">
                    DRA. GABRIELA DELGADO
                  </span>
                  <span className="w-full text-center text-sm font-medium uppercase txt-muted-light">
                    Clínica Multiestética
                  </span>
                </span>
              </a>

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
                      className="w-6 h-6 fill-current"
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
                      className="w-6 h-6"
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
                      className="w-6 h-6 fill-current"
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
                      className="w-6 h-6 fill-current"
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
                {HOME_FOOTER_MENU.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("/") ? (
                      <Link
                        href={item.href}
                        className={`ref-footer-link ${item.label === "FAQs" ? "min-w-11" : ""}`.trim()}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className={`ref-footer-link ${item.label === "FAQs" ? "min-w-11" : ""}`.trim()}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="ref-footer-heading font-bold">Servicios</h3>
              <ul className="m-0 p-0 list-none space-y-1">
                {HOME_FOOTER_SERVICES.map((svc) => (
                  <li key={svc.label}>
                    <Link
                      href={getServiceHrefByName(svc.servicePick)}
                      className="ref-footer-link"
                    >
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
                    className="w-6 h-6 mt-0.5 shrink-0 txt-white"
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
                    className="w-6 h-6 mt-0.5 shrink-0 txt-white"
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
                    className="w-6 h-6 mt-0.5 shrink-0 txt-white"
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

      {/* BARRA RÁPIDA INFERIOR MÓVIL DE 4 ÍCONOS */}
      <nav aria-label="Barra rápida móvil" className="ref-bottom-nav">
        <a
          href="#resultados"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
          <span>GALERÍA</span>
        </a>
        <a
          href="#contacto"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.46-1.2a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>LLAMAR</span>
        </a>
        <a
          href="#contacto"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4" />
            <path d="M8 2v4" />
            <path d="M3 10h18" />
            <path d="m9 16 2 2 4-4" />
          </svg>
          <span>CRONOGRAMA</span>
        </a>
        <a
          href="#contacto"
          className="min-h-12 flex flex-col items-center justify-center gap-1 text-xs font-semibold uppercase no-underline txt-white"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>CONTÁCTANOS</span>
        </a>
      </nav>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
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
