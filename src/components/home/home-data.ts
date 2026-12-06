export interface HomeSpecialtySlide {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  actionAriaLabel: string;
  servicePick: string;
}

export interface HomeInfraRow {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  actionAriaLabel: string;
}

export interface HomeCounterMetric {
  id: string;
  target: number;
  suffix: string;
  title: string;
  description: string;
}

export interface HomePillarItem {
  id: string;
  iconKind: "clinic" | "shield" | "chat" | "heart";
  title: string;
  description: string;
}

export interface HomeClinicalCaseItem {
  id: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  servicePick: string;
}

export interface HomeFaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FACIAL_DROPDOWN_SERVICES: readonly string[] = [
  "Lifting facial",
  "Blefaroplastia superior e inferior",
  "Afinamiento facial",
  "Liposucción de papada y marcación mandibular",
  "Bichectomía",
  "Tratamientos de reducción con enzimas",
  "Toxina botulínica",
  "Ácido hialurónico",
  "Bioestimulador de colágeno",
  "Tratamientos de piel",
  "Retiro de cicatrices",
];

export const BODY_DROPDOWN_SERVICES: readonly string[] = [
  "Liposucción 360",
  "Lipotransferencia",
  "Implantes de mamas",
  "Ginecomastia",
  "Abdominoplastia",
];

export const HOME_NAV_LINKS: readonly { href: string; label: string }[] = [
  { href: "/quien-soy", label: "¿Quién soy?" },
  { href: "#resultados", label: "Portafolio" },
  { href: "#faqs", label: "FAQs" },
  { href: "#contacto", label: "Contáctanos" },
];

export const HOME_SPECIALTY_SLIDES: readonly HomeSpecialtySlide[] = [
  {
    id: "svc-lifting",
    title: "Armonía y Lifting Facial Quirúrgico",
    imageSrc: "/images/servicios/lifting-facial.jpg",
    imageAlt: "Lifting y Contorno Facial Quirúrgico",
    actionAriaLabel: "Ver Armonía y Lifting Facial",
    servicePick: "Lifting facial",
  },
  {
    id: "svc-blefaroplastia",
    title: "Blefaroplastia y Mirada Luminosa",
    imageSrc: "/images/servicios/blefaroplastia.jpg",
    imageAlt: "Blefaroplastia Superior e Inferior",
    actionAriaLabel: "Ver Blefaroplastia",
    servicePick: "Blefaroplastia superior e inferior",
  },
  {
    id: "svc-lipopapada",
    title: "Lipopapada y Perfilamiento Mandibular",
    imageSrc: "/images/servicios/lipopapada-marcacion-mandibular.jpg",
    imageAlt: "Lipopapada y Marcación Mandibular",
    actionAriaLabel: "Ver Lipopapada y Perfilamiento Mandibular",
    servicePick: "Liposucción de papada y marcación mandibular",
  },
  {
    id: "svc-armonizacion",
    title: "Armonización Facial y Bioestimulación",
    imageSrc: "/images/servicios/acido-hialuronico.jpg",
    imageAlt: "Armonización Facial sin Cirugía",
    actionAriaLabel: "Ver Armonización Facial",
    servicePick: "Ácido hialurónico",
  },
  {
    id: "svc-corporal",
    title: "Cirugía de Contorno Corporal 360",
    imageSrc: "/images/servicios/liposuccion-360.jpg",
    imageAlt: "Cirugía de Contorno Corporal 360",
    actionAriaLabel: "Ver Contorno Corporal",
    servicePick: "Liposucción 360",
  },
];

export const HOME_ABOUT_BADGES: readonly {
  id: string;
  icon: "maxillofacial" | "shield" | "globe" | "artistic";
  label: string;
}[] = [
  {
    id: "badge-maxilo",
    icon: "maxillofacial",
    label: "Cirujana Facial y Maxilofacial",
  },
  {
    id: "badge-seguridad",
    icon: "shield",
    label: "Seguridad Profesional",
  },
  {
    id: "badge-internacional",
    icon: "globe",
    label: "Preparación Internacional",
  },
  {
    id: "badge-artistica",
    icon: "artistic",
    label: "Visión Artística y Natural",
  },
];

export const HOME_INFRA_ROWS: readonly HomeInfraRow[] = [
  {
    id: "infra-precision",
    title: "Evaluación facial de alta precisión",
    description: "Donde el criterio anatómico y la seguridad se encuentran.",
    imageSrc: "/images/especialidades/esp-cirugia-facial.jpg",
    imageAlt: "Ambientes clínicos de alta precisión",
    href: "#contacto",
    actionAriaLabel: "Consultar evaluación facial",
  },
  {
    id: "infra-insumos",
    title: "Insumos certificados de última generación",
    description:
      "Ácido hialurónico, toxina y bioestimuladores con trazabilidad total.",
    imageSrc: "/images/especialidades/esp-armonizacion.jpg",
    imageAlt: "Insumos certificados para armonización",
    href: "#especialidades",
    actionAriaLabel: "Ver insumos y armonización",
  },
  {
    id: "infra-recuperacion",
    title: "Espacios exclusivos de recuperación",
    description:
      "Recupérate con calma, seguimiento cercano y total privacidad.",
    imageSrc: "/images/especialidades/esp-calidad-piel.jpg",
    imageAlt: "Espacios privados de recuperación",
    href: "#testimonios",
    actionAriaLabel: "Ver experiencias de pacientes",
  },
];

export const HOME_COUNTERS: readonly HomeCounterMetric[] = [
  {
    id: "cnt-exp",
    target: 18,
    suffix: "+",
    title: "Años De Experiencia",
    description:
      "Trayectoria médica en cirugía facial, maxilofacial y armonización.",
  },
  {
    id: "cnt-proc",
    target: 8000,
    suffix: "+",
    title: "Procedimientos Realizados",
    description:
      "Cirugías faciales, tratamientos dérmicos y corporales realizados.",
  },
  {
    id: "cnt-cities",
    target: 6,
    suffix: "+",
    title: "Ciudades Del Perú",
    description:
      "Pacientes de Arequipa, Cusco, Puno, Tacna, Moquegua y Lima.",
  },
  {
    id: "cnt-care",
    target: 100,
    suffix: "%",
    title: "Atención Personalizada",
    description: "Valoración honesta y seguimiento directo con la doctora.",
  },
];

export const HOME_PILLARS: readonly HomePillarItem[] = [
  {
    id: "pillar-entorno",
    iconKind: "clinic",
    title: "Entorno Moderno y Confortable",
    description:
      "Contamos con un consultorio exclusivo en Cayma equipado para brindarte comodidad, privacidad y una experiencia de alta calidad desde tu primera evaluación facial hasta el alta médica.",
  },
  {
    id: "pillar-seguridad",
    iconKind: "shield",
    title: "Seguridad Ante Todo",
    description:
      "Tu salud y bienestar son nuestra máxima prioridad. Aplicamos protocolos quirúrgicos rigurosos, insumos certificados y trabajo conjunto con especialistas acreditados en cada etapa.",
  },
  {
    id: "pillar-comunicacion",
    iconKind: "chat",
    title: "Comunicación Clara y Humana",
    description:
      "Creemos en una atención cercana, honesta y empática. Escuchamos activamente tus expectativas y explicamos con claridad cada alternativa quirúrgica o de armonización facial.",
  },
  {
    id: "pillar-cuidado",
    iconKind: "heart",
    title: "Cuidado Integral Antes, Durante y Después",
    description:
      "Desde tu valoración inicial hasta el seguimiento posoperatorio, estamos presentes para asegurar una recuperación tranquila y resultados naturales duraderos.",
  },
];

export const HOME_CLINICAL_CASES: readonly HomeClinicalCaseItem[] = [
  {
    id: "case-lifting",
    badge: "Lifting Facial · Antes / Después",
    imageSrc: "/images/home/diptico-lifting-facial.jpg",
    imageAlt: "Antes y después de Lifting Facial",
    servicePick: "Lifting facial",
  },
  {
    id: "case-blefaro",
    badge: "Blefaroplastia · Antes / Después",
    imageSrc: "/images/home/diptico-blefaroplastia.jpg",
    imageAlt: "Antes y después de Blefaroplastia",
    servicePick: "Blefaroplastia superior e inferior",
  },
  {
    id: "case-mandibular",
    badge: "Marcación Mandibular · Antes / Después",
    imageSrc: "/images/home/diptico-marcacion-mandibular.jpg",
    imageAlt: "Antes y después de Lipopapada y Marcación Mandibular",
    servicePick: "Liposucción de papada y marcación mandibular",
  },
];

export const HOME_TESTIMONIAL_QUOTES: readonly string[] = [
  "«La Dra. Gabriela me escuchó con mucha paciencia en su consultorio de Cayma y logró un resultado tan natural que todos notan mi rostro más descansado sin saber qué me hice.» · Valeria M. (Armonización Facial)",
  "«Desde la primera cita me explicó cada detalle anatómico con honestidad. La definición mandibular quedó limpia, equilibrada y el seguimiento fue impecable.» · Carlos R. (Marcación Mandibular)",
  "«Sentía la mirada cansada desde hacía años. El trato humano de la doctora y su equipo me dio total tranquilidad y la recuperación fue muy llevadera.» · Patricia S. (Blefaroplastia)",
];

export const HOME_PROTOTYPE_FAQS: readonly HomeFaqEntry[] = [
  {
    id: "faq-1",
    question: "¿Qué procedimientos faciales realiza la Dra. Gabriela Delgado?",
    answer:
      "Cirugía facial y maxilofacial (lifting, blefaroplastia, bichectomía, lipopapada y marcación mandibular) y armonización sin cirugía con ácido hialurónico, toxina botulínica, bioestimuladores, enzimas y piel.",
  },
  {
    id: "faq-2",
    question: "¿Cuándo elegir armonización sin cirugía o cirugía facial?",
    answer:
      "Los inyectables hidratan, suavizan líneas y reponen soporte en consultorio; la cirugía corrige flacidez profunda o exceso de piel con mayor permanencia. En consulta definimos la mejor opción para ti.",
  },
  {
    id: "faq-3",
    question: "¿Dónde se realizan las valoraciones en Arequipa?",
    answer:
      "En nuestra sede de Clínica Multiestética ubicada en Urb. León XIII K-8, Cayma, Arequipa, exclusivamente previa cita programada.",
  },
  {
    id: "faq-4",
    question: "¿Atienden a pacientes que viajan desde otras ciudades?",
    answer:
      "Sí. Coordinamos tu fecha previamente por WhatsApp y planificamos tus días recomendados de estadía y controles según el procedimiento.",
  },
  {
    id: "faq-5",
    question: "¿Cómo agendar una cita de valoración?",
    answer:
      "Completa el formulario adjunto o escríbenos directamente por WhatsApp al +51 960 928 384 para coordinar tu horario.",
  },
];

export const HOME_FOOTER_MENU: readonly { href: string; label: string }[] = [
  { href: "#especialidades", label: "Servicios" },
  { href: "/quien-soy", label: "¿Quién soy?" },
  { href: "/portafolio", label: "Portafolio" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contactanos", label: "Contáctanos" },
];

export const HOME_FOOTER_SERVICES: readonly {
  label: string;
  servicePick: string;
}[] = [
  { label: "Lifting facial", servicePick: "Lifting facial" },
  {
    label: "Blefaroplastia superior e inferior",
    servicePick: "Blefaroplastia superior e inferior",
  },
  {
    label: "Lipopapada y marcación mandibular",
    servicePick: "Liposucción de papada y marcación mandibular",
  },
  { label: "Armonización facial", servicePick: "Ácido hialurónico" },
  { label: "Liposucción 360 y corporal", servicePick: "Liposucción 360" },
];
