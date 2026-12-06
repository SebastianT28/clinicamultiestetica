export type FaqCategoryId =
  | "all"
  | "valoracion"
  | "facial"
  | "armonizacion"
  | "corporal";

export interface FaqCategoryFilter {
  id: FaqCategoryId;
  label: string;
}

export interface ClinicFaqEntry {
  id: string;
  cat: Exclude<FaqCategoryId, "all">;
  catLabel: string;
  question: string;
  answer: string;
  linkHref: string;
  linkLabel: string;
  external?: boolean;
}

export const FAQ_CATEGORIES: readonly FaqCategoryFilter[] = [
  { id: "all", label: "Todas (10)" },
  { id: "valoracion", label: "Consulta y Viajes (3)" },
  { id: "facial", label: "Facial y Maxilofacial (3)" },
  { id: "armonizacion", label: "Armonización (2)" },
  { id: "corporal", label: "Cirugía Corporal (2)" },
];

export const FAQS_ITEMS: readonly ClinicFaqEntry[] = [
  {
    id: "faq-1",
    cat: "valoracion",
    catLabel: "Consulta y Viajes",
    question: "¿Cómo agendo una cita de valoración médica en Arequipa?",
    answer:
      "Atendemos exclusivamente previa cita en Urb. León XIII K-8, Cayma. Puedes reservar directamente por WhatsApp al +51 960 928 384 o desde nuestro formulario de contacto.",
    linkHref: "/contactanos",
    linkLabel: "Ir a Contáctanos",
  },
  {
    id: "faq-2",
    cat: "valoracion",
    catLabel: "Consulta y Viajes",
    question: "¿Qué incluye la primera evaluación con la Dra. Gabriela Delgado?",
    answer:
      "Analizamos tu estructura ósea, calidad de piel e historial médico frente al espejo para definir un plan honesto, tiempos reales de recuperación y presupuesto detallado.",
    linkHref: "/quien-soy",
    linkLabel: "Conocer a la Doctora",
  },
  {
    id: "faq-3",
    cat: "valoracion",
    catLabel: "Consulta y Viajes",
    question: "¿Atienden a pacientes que viajan desde Cusco, Puno, Tacna o Lima?",
    answer:
      "Sí. Coordinamos previamente tu fecha por WhatsApp para organizar tu evaluación, exámenes preoperatorios y los días exactos de permanencia y controles en Arequipa.",
    linkHref:
      "https://wa.me/51960928384?text=Buen%20d%C3%ADa%20Dra.%20Gabriela%2C%20viajo%20desde%20otra%20ciudad%20y%20deseo%20coordinar%20una%20evaluaci%C3%B3n.",
    linkLabel: "Coordinar por WhatsApp",
    external: true,
  },
  {
    id: "faq-4",
    cat: "facial",
    catLabel: "Facial y Maxilofacial",
    question: "¿Cuándo conviene armonización sin cirugía y cuándo cirugía facial?",
    answer:
      "Los inyectables reponen soporte, hidratan y relajan líneas en consultorio; la cirugía está indicada cuando existe flacidez profunda o exceso real de piel que requiere reposición anatómica.",
    linkHref: "/servicios/cirugia-maxilofacial-y-armonizacion-facial",
    linkLabel: "Ver especialidades faciales",
  },
  {
    id: "faq-5",
    cat: "facial",
    catLabel: "Facial y Maxilofacial",
    question: "¿Cuántos días de reposo requiere una blefaroplastia o lipopapada?",
    answer:
      "La mayoría de pacientes retoma actividades de oficina entre 5 y 10 días después del procedimiento, siguiendo controles cercanos y cuidados sencillos en casa.",
    linkHref: "/portafolio",
    linkLabel: "Ver casos clínicos reales",
  },
  {
    id: "faq-6",
    cat: "facial",
    catLabel: "Facial y Maxilofacial",
    question: "¿Las incisiones en cirugía facial dejan cicatrices notorias?",
    answer:
      "Planificamos cada abordaje en pliegues anatómicos naturales, bordes auriculares o por vía intraoral (como en la bichectomía) para que pasen inadvertidas al cicatrizar.",
    linkHref: "/servicios/lifting-facial",
    linkLabel: "Ver cirugía facial",
  },
  {
    id: "faq-7",
    cat: "armonizacion",
    catLabel: "Armonización",
    question:
      "¿Los resultados con ácido hialurónico o toxina botulínica se ven naturales?",
    answer:
      "Priorizamos proporción maxilofacial antes que volumen: empleamos microdosis en puntos profundos de soporte para refrescar tu rostro conservando intacta tu expresión.",
    linkHref: "/servicios/acido-hialuronico",
    linkLabel: "Ver armonización facial",
  },
  {
    id: "faq-8",
    cat: "armonizacion",
    catLabel: "Armonización",
    question:
      "¿Cuánto duran los bioestimuladores de colágeno y cada cuánto se aplican?",
    answer:
      "Actúan de forma progresiva desde la cuarta semana y mantienen firmeza dérmica entre 12 y 18 meses según tu biotipo cutáneo y hábitos de fotoprotección.",
    linkHref: "/servicios/bioestimulador-colageno",
    linkLabel: "Ver bioestimuladores",
  },
  {
    id: "faq-9",
    cat: "corporal",
    catLabel: "Cirugía Corporal",
    question:
      "¿Dónde se realizan las cirugías corporales como Liposucción 360 o Abdominoplastia?",
    answer:
      "Todas las intervenciones mayores se llevan a cabo en quirófano equipado, con evaluación preanestésica completa, cirujanos plásticos especializados y monitoreo continuo.",
    linkHref: "/servicios/liposuccion-360",
    linkLabel: "Ver cirugía corporal",
  },
  {
    id: "faq-10",
    cat: "corporal",
    catLabel: "Cirugía Corporal",
    question: "¿Incluyen controles posoperatorios después del procedimiento?",
    answer:
      "Sí. Tu tratamiento contempla revisiones médicas programadas para acompañar tu desinflamación, cuidado de piel y retorno seguro a tus actividades físicas.",
    linkHref: "/portafolio",
    linkLabel: "Explorar portafolio",
  },
];

export const CLINIC_PAGES_FOOTER_SERVICES = [
  { label: "Lifting facial", href: "/servicios/lifting-facial" },
  {
    label: "Blefaroplastia superior e inferior",
    href: "/servicios/blefaroplastia",
  },
  {
    label: "Lipopapada y marcación mandibular",
    href: "/servicios/lipopapada-marcacion-mandibular",
  },
  { label: "Armonización facial", href: "/servicios/acido-hialuronico" },
  { label: "Liposucción 360 y corporal", href: "/servicios/liposuccion-360" },
] as const;

export const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=-16.39118,-71.54727";

export const GOOGLE_MAPS_SATELLITE_EMBED_URL =
  "https://maps.google.com/maps?q=Urb.%20Le%C3%B3n%20XIII%20K-8%2C%20Cayma%2C%20Arequipa%2C%20Per%C3%BA&t=k&z=17&ie=UTF8&iwloc=&output=embed";
