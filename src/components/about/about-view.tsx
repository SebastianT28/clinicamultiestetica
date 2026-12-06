"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CORPORAL_SERVICES_LIST,
  FACIAL_SERVICES_LIST,
  SERVICE_CATALOGS,
} from "@/components/services/services-data";
import { SITE_CONFIG } from "@/config/site";
import "./about-prototype.css";

const ABOUT_HERO_SPLIT_TIME = 5.44;

const BIO_CHAPTERS_META = [
  {
    id: "bio-chap-0",
    pill: "Origen y propósito",
    caption: "Origen y propósito humano",
    imageSrc: "/images/doctora/dra-quien-soy.jpg",
    imageAlt:
      "Dra. Gabriela Delgado Silva en su consultorio de Clínica Multiestética",
  },
  {
    id: "bio-chap-1",
    pill: "Criterio maxilofacial",
    caption: "Precisión anatómica y formación internacional",
    imageSrc: "/images/doctora/dra-historia.jpg",
    imageAlt:
      "Dra. Gabriela Delgado Silva especialista en cirugía facial y maxilofacial",
  },
  {
    id: "bio-chap-2",
    pill: "Clínica Multiestética",
    caption: "Dirección médica · Clínica Multiestética",
    imageSrc: "/images/doctora/dra-especializacion.jpg",
    imageAlt:
      "Dra. Gabriela Delgado evaluando de forma personalizada a una paciente",
  },
] as const;

const ANATOMY_ZONES = [
  {
    idx: 0,
    pinLabel: "Zona 1: Mirada y tercio superior",
    tabTitle: "1. Mirada y tercio superior",
    pinLeft: "38%",
    pinTop: "31%",
    bx: "53%",
    by: "37%",
    bw: "44%",
    bh: "20%",
    imageSrc: "/images/quien-soy/peachy-calidad-piel.jpg",
    imageAlt: "Evaluación anatómica de mirada y tercio superior",
    heading: "Mirada descansada conservando tu expresión",
    description:
      "Evalúo el exceso real de piel palpebral, las bolsas inferiores y la fuerza del entrecejo. Así despejamos tu mirada con blefaroplastia o neuromodulación precisa, sin gestos rígidos.",
    ctaLabel: "Ver Catálogo Facial",
    ctaHref: SERVICE_CATALOGS.facial.href,
  },
  {
    idx: 1,
    pinLabel: "Zona 2: Tercio medio y labios",
    tabTitle: "2. Tercio medio y armonización labial",
    pinLeft: "67%",
    pinTop: "49%",
    bx: "54%",
    by: "54%",
    bw: "42%",
    bh: "24%",
    imageSrc: "/images/quien-soy/peachy-armonizacion.jpg",
    imageAlt: "Evaluación anatómica de tercio medio facial y labios",
    heading: "Soporte malar, ojeras y labios sin sobrevolumen",
    description:
      "En el tercio medio repongo puntos estratégicos de soporte profundo con ácido hialurónico. Suavizamos surcos, iluminamos ojeras e hidratamos labios respetando tus facciones.",
    ctaLabel: "Explorar Armonización",
    ctaHref: SERVICE_CATALOGS.facial.href,
  },
  {
    idx: 2,
    pinLabel: "Zona 3: Contorno mandibular y cuello",
    tabTitle: "3. Cirugía maxilofacial y borde mandibular",
    pinLeft: "38%",
    pinTop: "66%",
    bx: "52%",
    by: "68%",
    bw: "44%",
    bh: "22%",
    imageSrc: "/images/quien-soy/peachy-maxilofacial.jpg",
    imageAlt: "Evaluación anatómica de contorno mandibular y cuello",
    heading: "Definición mandibular y rejuvenecimiento profundo SMAS",
    description:
      "Diferencio si la pérdida de contorno nace de laxitud muscular, grasa submentoniana o maseteros. Indico lifting facial, lipopapada o bichectomía solo cuando tu anatomía lo requiere.",
    ctaLabel: "Ver Cirugía Facial",
    ctaHref: SERVICE_CATALOGS.facial.href,
  },
  {
    idx: 3,
    pinLabel: "Zona 4: Calidad de piel y equipo corporal",
    tabTitle: "4. Bioestimulación dérmica y equipo corporal",
    pinLeft: "65%",
    pinTop: "82%",
    bx: "51%",
    by: "82%",
    bw: "50%",
    bh: "22%",
    imageSrc: "/images/quien-soy/peachy-corporal.jpg",
    imageAlt: "Evaluación de calidad dérmica y contorno corporal",
    heading: "Calidad de piel firme y respaldo quirúrgico corporal",
    description:
      "Fortalezco tu piel con bioestimuladores de colágeno, enzimas y manejo especializado de cicatrices. Nuestro equipo de cirujanos plásticos realiza liposucción 360, implantes y abdominoplastia en quirófano acreditado.",
    ctaLabel: "Ver Catálogo Corporal",
    ctaHref: SERVICE_CATALOGS.corporal.href,
  },
] as const;

const CONSULT_STEPS = [
  {
    idx: 0,
    stepLabel: "Escucha sin prisa",
    kicker: "Momento 1 en consultorio",
    heading: "Conversamos sobre tus expectativas e historial médico",
    description:
      "Nos tomamos el tiempo necesario para entender qué te gustaría armonizar, revisar tus antecedentes de salud y resolver cada duda sin presiones comerciales.",
  },
  {
    idx: 1,
    stepLabel: "Diagnóstico anatómico",
    kicker: "Momento 2 en consultorio",
    heading: "Análisis facial estructural frente al espejo",
    description:
      "Evaluamos juntos proporciones óseas, calidad de piel, simetría dinámica al gesticular y soporte profundo para determinar qué técnica realmente te favorece.",
  },
  {
    idx: 2,
    stepLabel: "Plan honesto a tu medida",
    kicker: "Momento 3 en consultorio",
    heading: "Propuesta médica transparente y tiempos reales",
    description:
      "Recibes un plan claro por escrito con alcances reales, preparación necesaria, tiempos de recuperación y presupuesto transparente para que decidas con total confianza.",
  },
] as const;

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

export function AboutView() {
  const navSubWrapRef = useRef<HTMLDivElement | null>(null);
  const mobBurgerRef = useRef<HTMLButtonElement | null>(null);
  const mobNavPanelRef = useRef<HTMLDivElement | null>(null);
  const navCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const bioTrackRef = useRef<HTMLDivElement | null>(null);
  const bioCardRefs = useRef<(HTMLElement | null)[]>([]);
  const sigPathRef = useRef<SVGPathElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  const [headerState, setHeaderState] = useState<"top" | "hide" | "active">(
    "top"
  );
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [heroScene, setHeroScene] = useState<"1 / 2" | "2 / 2">("1 / 2");
  const [activeBioIdx, setActiveBioIdx] = useState(0);
  const [signatureDrawn, setSignatureDrawn] = useState(true);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [activeConsultIdx, setActiveConsultIdx] = useState(0);

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [formStatus, setFormStatus] = useState("");

  const openDesktopMenu = useCallback(() => {
    if (navCloseTimerRef.current) clearTimeout(navCloseTimerRef.current);
    setDesktopSubmenuOpen(true);
  }, []);

  const closeDesktopMenu = useCallback(() => {
    if (navCloseTimerRef.current) clearTimeout(navCloseTimerRef.current);
    setDesktopSubmenuOpen(false);
  }, []);

  const closeAllMenus = useCallback(() => {
    closeDesktopMenu();
    setMobileMenuOpen(false);
  }, [closeDesktopMenu]);

  // Header inteligente al hacer scroll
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

  // Respeto a prefers-reduced-motion en el video de portada
  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vid.pause();
    }
  }, []);

  // Cerrar menús con clic exterior o Escape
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

  // Scrollytelling vertical en escritorio + firma caligráfica
  useEffect(() => {
    const cards = bioCardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (!cards.length) return;

    const bioObs = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 992) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(
              entry.target.getAttribute("data-chap-card") || "0"
            );
            setActiveBioIdx(idx);
          }
        });
      },
      { threshold: 0.55 }
    );
    cards.forEach((card) => bioObs.observe(card));

    let sigObs: IntersectionObserver | null = null;
    const sigEl = sigPathRef.current;
    if (
      sigEl &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setSignatureDrawn(false);
      sigObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              setSignatureDrawn(true);
              obs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      sigObs.observe(sigEl);
    }

    return () => {
      bioObs.disconnect();
      sigObs?.disconnect();
    };
  }, []);

  // Seguidor puntual sutil en escritorio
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

  const toggleHeroScene = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.currentTime < ABOUT_HERO_SPLIT_TIME) {
      vid.currentTime = ABOUT_HERO_SPLIT_TIME + 0.08;
    } else {
      vid.currentTime = 0.08;
    }
    vid.play().catch(() => {});
  };

  const selectBioChapter = (idx: number, scrollTarget = false) => {
    const clamped = Math.max(0, Math.min(2, idx));
    setActiveBioIdx(clamped);

    if (scrollTarget) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (window.innerWidth >= 992) {
        bioCardRefs.current[clamped]?.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "center",
        });
      } else if (bioTrackRef.current) {
        const w = bioTrackRef.current.clientWidth;
        bioTrackRef.current.scrollTo({
          left: clamped * (w + 16),
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
  };

  const handleBioTrackScroll = () => {
    if (window.innerWidth >= 992 || !bioTrackRef.current) return;
    const step = bioTrackRef.current.clientWidth + 16;
    if (step <= 0) return;
    const idx = Math.max(
      0,
      Math.min(2, Math.round(bioTrackRef.current.scrollLeft / step))
    );
    if (idx !== activeBioIdx) setActiveBioIdx(idx);
  };

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = patientName.trim() || "Paciente";
    const cleanPhone = patientPhone.trim();
    const phonePart = cleanPhone ? ` (${cleanPhone})` : "";
    const msg = `Buen día, soy ${cleanName}${phonePart} y deseo agendar una evaluación personalizada con la Dra. Gabriela Delgado Silva.`;
    setFormStatus(`Listo para enviar a WhatsApp (+51 960 928 384): ${msg}`);
    window.open(
      `https://wa.me/51960928384?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const activeZone = ANATOMY_ZONES[activeZoneIdx] ?? ANATOMY_ZONES[0];
  const activeBioMeta = BIO_CHAPTERS_META[activeBioIdx] ?? BIO_CHAPTERS_META[0];
  const directWaFloatUrl =
    "https://wa.me/51960928384?text=Buen%20d%C3%ADa,%20deseo%20agendar%20una%20evaluaci%C3%B3n%20con%20la%20Dra.%20Gabriela%20Delgado.";

  return (
    <div id="ref-stage" className="about-ref-root">
      {/* HEADER COMPARTIDO CON SUBMENÚ TRANSLÚCIDO DE CRISTAL */}
      <header id="ref-header" className="ref-header" data-state={headerState}>
        <div className="ref-header-backdrop" aria-hidden="true" />
        <div className="ref-container">
          <div className="ref-header-bar">
            <Link
              href="/"
              onClick={closeAllMenus}
              className="inline-flex items-center min-w-0 shrink-0 no-underline"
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

                <Link
                  href="/quien-soy"
                  aria-current="page"
                  className="nav-top-link"
                >
                  ¿Quién soy?
                </Link>
                <Link
                  href={SERVICE_CATALOGS.facial.href}
                  className="nav-top-link"
                >
                  Catálogos
                </Link>
                <a href="#footer-contacto" className="nav-top-link">
                  Contáctanos
                </a>
              </div>

              <a
                href="#evaluacion"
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
            <Link href="/" onClick={closeAllMenus} className="svc-cat-btn">
              Inicio
            </Link>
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

      <main>
        {/* 1. PORTADA CON VIDEO EN BUCLE DE 2 PACIENTES MAXILOFACIALES (MISMA CALIDAD Y OPACIDAD QUE HOME) */}
        <section
          aria-label="Presentación Dra. Gabriela Delgado Silva"
          className="ref-page-header"
        >
          <Image
            src="/images/quien-soy/portada-quien-soy-poster.jpg"
            alt="Resultado de armonía y cirugía maxilofacial en pacientes de la Dra. Gabriela Delgado Silva"
            width={1280}
            height={720}
            priority
            sizes="100vw"
            className="about-hero-media"
          />
          <video
            ref={heroVideoRef}
            id="about-hero-video"
            src="/videos/video-portada-quien-soy-maxilofacial.mp4"
            poster="/images/quien-soy/portada-quien-soy-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              const nextScene =
                e.currentTarget.currentTime < ABOUT_HERO_SPLIT_TIME
                  ? "1 / 2"
                  : "2 / 2";
              setHeroScene((prev) => (prev === nextScene ? prev : nextScene));
            }}
            className="about-hero-media"
          />
          <div className="ref-page-header-veil" aria-hidden="true" />

          <div className="hero-scene-dock">
            <Button
              id="about-hero-prev"
              type="button"
              variant="ghost"
              aria-label="Paciente anterior en portada"
              onClick={toggleHeroScene}
              className="hero-step-btn"
            >
              <svg
                className="size-4"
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
              id="about-hero-count"
              className="px-2 text-xs font-semibold txt-white"
            >
              {heroScene}
            </span>
            <Button
              id="about-hero-next"
              type="button"
              variant="ghost"
              aria-label="Siguiente paciente en portada"
              onClick={toggleHeroScene}
              className="hero-step-btn"
            >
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
          </div>

          <div className="ref-container">
            <div className="ref-page-header-box cut-50">
              <h1 className="ref-page-h1">Dra. Gabriela Delgado Silva</h1>
              <p className="ref-page-subtitle">
                Cirujana Facial, Maxilofacial y Especialista en Armonización
                Facial en Arequipa
              </p>
              <nav aria-label="Ruta de navegación">
                <ol className="ref-breadcrumb">
                  <li>
                    <Link href="/" className="ref-breadcrumb-btn">
                      Inicio
                    </Link>
                  </li>
                  <li aria-hidden="true" className="txt-ink">
                    /
                  </li>
                  <li>
                    <span
                      aria-current="page"
                      className="ref-breadcrumb-current"
                    >
                      ¿Quién soy?
                    </span>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        {/* 2. INTERACCIÓN DE AUTOR 1: NARRATIVA BIOGRÁFICA VIVA */}
        <section
          id="historia-viva"
          aria-label="Historia y trayectoria médica"
          className="sec-white py-12 sm:py-20"
        >
          <div className="ref-container">
            <div className="bio-grid">
              <div className="bio-portrait-col">
                <div
                  id="bio-portrait-stage"
                  className="bio-portrait-frame cut-100"
                  style={
                    {
                      "--bio-progress": `${(((activeBioIdx + 1) / 3) * 100).toFixed(2)}%`,
                    } as React.CSSProperties
                  }
                >
                  {BIO_CHAPTERS_META.map((chap, idx) => (
                    <Image
                      key={chap.id}
                      src={chap.imageSrc}
                      alt={chap.imageAlt}
                      fill
                      sizes="(min-width: 992px) 40vw, 100vw"
                      data-chap-img={idx}
                      data-active={activeBioIdx === idx ? "true" : "false"}
                      className="bio-stage-img"
                    />
                  ))}

                  <div className="bio-credential-overlay">
                    <div
                      id="bio-stage-caption"
                      className="text-xs font-bold uppercase txt-gold mb-1"
                    >
                      {activeBioMeta.caption}
                    </div>
                    <div className="text-sm sm:text-base font-bold leading-snug txt-white">
                      +18 años de trayectoria · Directora Médica en Cayma,
                      Arequipa
                    </div>
                    <div className="bio-progress-rail" aria-hidden="true">
                      <div id="bio-progress-fill" className="bio-progress-fill" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Capítulos de trayectoria"
                    className="bio-chapter-nav"
                  >
                    {BIO_CHAPTERS_META.map((chap, idx) => (
                      <Button
                        key={chap.id}
                        type="button"
                        variant="ghost"
                        role="tab"
                        data-bio-tab={idx}
                        aria-selected={activeBioIdx === idx}
                        onClick={() => selectBioChapter(idx, true)}
                        className="bio-chap-pill"
                      >
                        {chap.pill}
                      </Button>
                    ))}
                  </div>

                  <div className="bio-mobile-controls">
                    <Button
                      id="bio-prev-btn"
                      type="button"
                      variant="ghost"
                      aria-label="Capítulo anterior"
                      onClick={() =>
                        selectBioChapter((activeBioIdx + 2) % 3, true)
                      }
                      className="bio-step-arrow"
                    >
                      <svg
                        className="size-4"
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
                      id="bio-mob-counter"
                      className="text-sm font-bold txt-ink"
                    >
                      {activeBioIdx + 1} / 3
                    </span>
                    <Button
                      id="bio-next-btn"
                      type="button"
                      variant="ghost"
                      aria-label="Siguiente capítulo"
                      onClick={() =>
                        selectBioChapter((activeBioIdx + 1) % 3, true)
                      }
                      className="bio-step-arrow"
                    >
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
                  </div>
                </div>

                <div
                  id="bio-track"
                  ref={bioTrackRef}
                  onScroll={handleBioTrackScroll}
                  className="bio-chapters-track"
                >
                  {/* Capítulo 1 */}
                  <article
                    id="bio-chap-0"
                    ref={(el) => {
                      bioCardRefs.current[0] = el;
                    }}
                    data-chap-card="0"
                    className="bio-chapter-card cut-50 flex flex-col gap-5"
                  >
                    <h2 className="sec-title sec-title--compact txt-ink">
                      Vocación Médica y Propósito Humano
                    </h2>
                    <p className="m-0 text-base leading-relaxed txt-body">
                      Clínica Multiestética nació de transformar cada reto en un
                      nuevo comienzo. Inspirada por mis tres hijos, me
                      perfecciono internacionalmente para devolverte seguridad
                      frente al espejo.
                    </p>
                    <div className="bio-quote-box flex flex-col gap-3">
                      <p className="m-0 text-base font-semibold leading-relaxed txt-ink">
                        «Nacimos de un sueño. Crecimos con valentía. Existimos
                        para transformar vidas.»
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="text-sm font-bold txt-sapphire">
                          Dra. Gabriela Delgado Silva
                        </span>
                        <svg
                          className="w-36 h-11 txt-gold shrink-0"
                          viewBox="0 0 220 52"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            ref={sigPathRef}
                            id="signature-stroke"
                            pathLength={1}
                            data-drawn={signatureDrawn ? "true" : "false"}
                            className="signature-svg-path"
                            d="M28 14 C14 12, 8 26, 16 36 C24 44, 40 34, 42 22 C43 16, 36 28, 46 33 C54 37, 62 18, 66 12 C64 24, 62 35, 70 34 C78 33, 84 22, 92 28 C98 33, 108 18, 114 14 C111 26, 112 35, 122 31 C130 28, 138 23, 148 29 C158 34, 172 22, 196 20 C168 38, 92 44, 22 44"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </article>

                  {/* Capítulo 2 */}
                  <article
                    id="bio-chap-1"
                    ref={(el) => {
                      bioCardRefs.current[1] = el;
                    }}
                    data-chap-card="1"
                    className="bio-chapter-card cut-50 flex flex-col gap-5"
                  >
                    <h2 className="sec-title sec-title--compact txt-ink">
                      Precisión Anatómica y Criterio Clínico
                    </h2>
                    <p className="m-0 text-base leading-relaxed txt-body">
                      Mi especialidad maxilofacial me permite analizar tu rostro
                      desde sus cimientos óseos, musculares y ligamentos
                      profundos. Cada tratamiento quirúrgico o inyectable parte
                      de un diagnóstico real.
                    </p>
                    <ul className="m-0 p-0 list-none flex flex-col gap-3">
                      <li className="flex items-center gap-3">
                        <span className="eeat-check-badge">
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
                        <span className="text-base font-medium txt-ink">
                          Diagnóstico estructural de planos profundos (SMAS,
                          soporte malar y eje mandibular)
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="eeat-check-badge">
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
                        <span className="text-base font-medium txt-ink">
                          Actualización científica constante en técnicas de
                          rejuvenecimiento natural
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="eeat-check-badge">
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
                        <span className="text-base font-medium txt-ink">
                          Insumos biocompatibles certificados con registro
                          sanitario y trazabilidad de lote
                        </span>
                      </li>
                    </ul>
                  </article>

                  {/* Capítulo 3 */}
                  <article
                    id="bio-chap-2"
                    ref={(el) => {
                      bioCardRefs.current[2] = el;
                    }}
                    data-chap-card="2"
                    className="bio-chapter-card cut-50 flex flex-col gap-5"
                  >
                    <h2 className="sec-title sec-title--compact txt-ink">
                      Dirección de Clínica Multiestética
                    </h2>
                    <p className="m-0 text-base leading-relaxed txt-body">
                      En Urb. León XIII K-8 (Cayma, Arequipa), dirijo un equipo
                      de médicos especialistas colegiados. Nos une escucharte
                      con calma, hablarte con honestidad médica y acompañarte
                      siempre.
                    </p>
                    <ul className="m-0 p-0 list-none flex flex-col gap-3">
                      <li className="flex items-center gap-3">
                        <span className="eeat-check-badge">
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
                        <span className="text-base font-medium txt-ink">
                          Más de 8000 procedimientos faciales, dérmicos y
                          corporales realizados con seguridad
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="eeat-check-badge">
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
                        <span className="text-base font-medium txt-ink">
                          Quirófano acreditado y ambientes privados de
                          recuperación posoperatoria
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="eeat-check-badge">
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
                        <span className="text-base font-medium txt-ink">
                          Atención dedicada para pacientes de Arequipa, Cusco,
                          Puno, Tacna y Moquegua
                        </span>
                      </li>
                    </ul>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACCIÓN DE AUTOR 2: VISOR ANATÓMICO DE MANIPULACIÓN DIRECTA */}
        <section
          id="visor-anatomico"
          aria-label="Visor anatómico de especialización médica"
          className="sec-navy py-12 sm:py-20"
        >
          <div className="ref-container">
            <div className="max-w-[46rem] mb-10 flex flex-col gap-3">
              <h2 className="sec-title txt-white">Cómo Evalúo Cada Zona</h2>
              <p className="m-0 text-base sm:text-lg txt-muted-light">
                Toca directamente un punto numérico sobre la imagen o selecciona
                un área para conocer mi enfoque anatómico y explorar sus
                procedimientos.
              </p>
            </div>

            <div className="anatomy-grid">
              <div
                id="anatomy-stage"
                className="anatomy-stage cut-100"
                style={
                  {
                    "--bx": activeZone.bx,
                    "--by": activeZone.by,
                    "--bw": activeZone.bw,
                    "--bh": activeZone.bh,
                  } as React.CSSProperties
                }
              >
                {ANATOMY_ZONES.map((z) => (
                  <Image
                    key={z.idx}
                    src={z.imageSrc}
                    alt={z.imageAlt}
                    fill
                    sizes="(min-width: 992px) 46vw, 100vw"
                    data-zone-img={z.idx}
                    data-active={activeZoneIdx === z.idx ? "true" : "false"}
                    className="anatomy-stage-img"
                  />
                ))}

                <div
                  id="anatomy-bracket-box"
                  className="anatomy-bracket-box"
                  aria-hidden="true"
                >
                  <span className="anatomy-corner anatomy-corner--tl" />
                  <span className="anatomy-corner anatomy-corner--tr" />
                  <span className="anatomy-corner anatomy-corner--bl" />
                  <span className="anatomy-corner anatomy-corner--br" />
                </div>

                {ANATOMY_ZONES.map((z) => (
                  <Button
                    key={z.idx}
                    type="button"
                    variant="ghost"
                    role="tab"
                    data-zone-pin={z.idx}
                    aria-selected={activeZoneIdx === z.idx}
                    aria-label={z.pinLabel}
                    onPointerDown={() => setActiveZoneIdx(z.idx)}
                    onClick={() => setActiveZoneIdx(z.idx)}
                    className="anatomy-hotspot"
                    style={{ left: z.pinLeft, top: z.pinTop }}
                  >
                    {z.idx + 1}
                  </Button>
                ))}
              </div>

              <div className="flex flex-col gap-5">
                <div
                  role="tablist"
                  aria-label="Áreas de especialización anatómica"
                  className="flex flex-col gap-2"
                >
                  {ANATOMY_ZONES.map((z) => (
                    <Button
                      key={z.idx}
                      type="button"
                      variant="ghost"
                      role="tab"
                      data-zone-tab={z.idx}
                      aria-selected={activeZoneIdx === z.idx}
                      onPointerDown={() => setActiveZoneIdx(z.idx)}
                      onClick={() => setActiveZoneIdx(z.idx)}
                      className="anatomy-zone-btn"
                    >
                      <span>{z.tabTitle}</span>
                      <svg
                        className="size-4 shrink-0"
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

                {ANATOMY_ZONES.map((z) => {
                  const isActive = activeZoneIdx === z.idx;
                  return (
                    <div
                      key={z.idx}
                      data-zone-panel={z.idx}
                      role="tabpanel"
                      hidden={!isActive}
                      inert={!isActive}
                      className="anatomy-detail-card cut-50 flex flex-col items-start gap-4"
                    >
                      <h3 className="m-0 text-xl font-bold txt-white">
                        {z.heading}
                      </h3>
                      <p className="m-0 text-base leading-relaxed txt-muted-light">
                        {z.description}
                      </p>
                      <Link href={z.ctaHref} className="ref-btn ref-btn--gold">
                        <span>{z.ctaLabel}</span>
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
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTERACCIÓN DE AUTOR 3: ASÍ ES TU PRIMERA EVALUACIÓN CONMIGO + RESERVA DIRECTA */}
        <section
          id="primera-evaluacion"
          aria-label="Cómo es tu primera consulta y agendamiento"
          className="sec-soft py-12 sm:py-20"
        >
          <div className="ref-container">
            <div className="max-w-[46rem] mb-8 flex flex-col gap-3">
              <h2 className="sec-title txt-ink">
                Así Es Tu Primera Evaluación Conmigo
              </h2>
              <p className="m-0 text-base sm:text-lg txt-body">
                Conoce paso a paso qué vivimos en consultorio para que asistas
                con total tranquilidad y claridad médica.
              </p>
            </div>

            <div className="mb-10">
              <div
                role="tablist"
                aria-label="Etapas de tu primera consulta"
                className="consult-stepper"
              >
                {CONSULT_STEPS.map((step) => (
                  <Button
                    key={step.idx}
                    type="button"
                    variant="ghost"
                    role="tab"
                    data-cstep={step.idx}
                    aria-selected={activeConsultIdx === step.idx}
                    onClick={() => setActiveConsultIdx(step.idx)}
                    className="consult-step-btn"
                  >
                    <span className="consult-step-num">{step.idx + 1}</span>
                    <span className="text-sm sm:text-base font-bold">
                      {step.stepLabel}
                    </span>
                  </Button>
                ))}
              </div>
              <div
                id="consult-progress-wrap"
                className="consult-progress-bar"
                style={
                  {
                    "--consult-progress": `${(((activeConsultIdx + 1) / 3) * 100).toFixed(2)}%`,
                  } as React.CSSProperties
                }
                aria-hidden="true"
              >
                <div className="consult-progress-fill" />
              </div>
            </div>

            <div className="consult-two-col">
              <div className="flex flex-col gap-5">
                {CONSULT_STEPS.map((step) => {
                  const isActive = activeConsultIdx === step.idx;
                  return (
                    <div
                      key={step.idx}
                      data-cstep-panel={step.idx}
                      role="tabpanel"
                      hidden={!isActive}
                      inert={!isActive}
                      className="consult-card cut-50 flex flex-col gap-3"
                    >
                      <div className="text-xs font-bold uppercase txt-sapphire">
                        {step.kicker}
                      </div>
                      <h3 className="m-0 text-xl font-bold txt-ink">
                        {step.heading}
                      </h3>
                      <p className="m-0 text-base leading-relaxed txt-body">
                        {step.description}
                      </p>
                    </div>
                  );
                })}

                <div className="consult-photo-frame cut-80 img-sheen">
                  <Image
                    src="/images/doctora/dra-hero-2.jpg"
                    alt="Dra. Gabriela Delgado conversando en consulta personalizada con una paciente"
                    fill
                    sizes="(min-width: 992px) 46vw, 100vw"
                    className="object-cover"
                  />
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
                  Urb. León XIII K-8, Cayma, Arequipa · Atención personalizada
                  previa cita
                </p>
                <form
                  id="about-booking-form"
                  onSubmit={handleBookingSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="ab-name" className="detail-form-label">
                        Nombre completo
                      </Label>
                      <Input
                        id="ab-name"
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Ej. Valeria Paredes"
                        className="detail-form-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="ab-phone" className="detail-form-label">
                        WhatsApp o teléfono
                      </Label>
                      <Input
                        id="ab-phone"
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
                  {formStatus && (
                    <p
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
              <h3 className="ref-footer-heading">Menú</h3>
              <ul className="m-0 p-0 list-none flex flex-col gap-1">
                <li>
                  <Link href="/" className="ref-footer-link">
                    Inicio
                  </Link>
                </li>
                <li>
                  <a href="#historia-viva" className="ref-footer-link">
                    ¿Quién soy?
                  </a>
                </li>
                <li>
                  <Link
                    href={SERVICE_CATALOGS.facial.href}
                    className="ref-footer-link"
                  >
                    Catálogos de Servicios
                  </Link>
                </li>
                <li>
                  <a href="#visor-anatomico" className="ref-footer-link">
                    Especialización
                  </a>
                </li>
                <li>
                  <a href="#evaluacion" className="ref-footer-link">
                    Agendar Cita
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="ref-footer-heading">Servicios</h3>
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
              <h3 className="ref-footer-heading">Contáctanos</h3>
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
        <a
          href="#historia-viva"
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
          <span>Doctora</span>
        </a>
        <a
          href="#visor-anatomico"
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
            <path d="M4 8V4h4" />
            <path d="M20 8V4h-4" />
            <path d="M4 16v4h4" />
            <path d="M20 16v4h-4" />
          </svg>
          <span>Zonas</span>
        </a>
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
          href="#evaluacion"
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
