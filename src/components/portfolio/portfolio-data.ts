export type PortfolioCategoryKey =
  | "all"
  | "facial-quirurgica"
  | "armonizacion-piel"
  | "corporal";

export interface PortfolioVectorBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PortfolioVectorPin {
  x: number;
  y: number;
  label: string;
}

export interface PortfolioCaseItem {
  slug: string;
  cardTitle: string;
  modalTitle: string;
  category: Exclude<PortfolioCategoryKey, "all">;
  categoryLabel: string;
  milestone: string;
  cardGoal: string;
  patientGoal: string;
  modality: string;
  duration: string;
  recovery: string;
  doctorNote: string;
  patientQuote: string;
  beforeSrc: string;
  afterSrc: string;
  serviceHref: string;
  box: PortfolioVectorBox;
  pins: readonly [PortfolioVectorPin, PortfolioVectorPin];
}

export const PORTFOLIO_FILTER_CATEGORIES: readonly {
  id: PortfolioCategoryKey;
  label: string;
  count: number;
}[] = [
  { id: "all", label: "Todos (16)", count: 16 },
  {
    id: "facial-quirurgica",
    label: "Facial y Maxilofacial (5)",
    count: 5,
  },
  {
    id: "armonizacion-piel",
    label: "Armonización y Piel (6)",
    count: 6,
  },
  { id: "corporal", label: "Cirugía Corporal (5)", count: 5 },
];

export const PORTFOLIO_CASES: readonly PortfolioCaseItem[] = [
  {
    slug: "lifting-facial",
    cardTitle: "Lifting facial profundo",
    modalTitle: "Lifting facial profundo SMAS",
    category: "facial-quirurgica",
    categoryLabel: "Cirugía Facial",
    milestone: "Control · 60 días",
    cardGoal:
      "Reposición profunda de mejillas, borde mandibular y cuello natural.",
    patientGoal:
      "Recuperar firmeza en mejillas y cuello conservando su expresión natural.",
    modality: "Quirófano",
    duration: "3 a 4 horas",
    recovery: "12 a 14 días",
    doctorNote:
      "Reposicionamos el plano muscular profundo SMAS sin tensar la piel para definir mandíbula con frescura.",
    patientQuote: "Me veo descansada y firme, reconociéndome cada mañana.",
    beforeSrc: "/images/casos/lifting-facial-antes.jpg",
    afterSrc: "/images/casos/lifting-facial-despues.jpg",
    serviceHref: "/servicios/lifting-facial",
    box: { x: 24, y: 35, w: 54, h: 38 },
    pins: [
      {
        x: 52,
        y: 45,
        label: "Soporte malar profundo SMAS sin tracción lateral",
      },
      {
        x: 47,
        y: 63,
        label: "Ángulo cérvico-mandibular limpio y definido",
      },
    ],
  },
  {
    slug: "blefaroplastia",
    cardTitle: "Blefaroplastia ocular",
    modalTitle: "Blefaroplastia superior e inferior",
    category: "facial-quirurgica",
    categoryLabel: "Cirugía Facial",
    milestone: "Control · 30 días",
    cardGoal:
      "Despeje del pliegue superior y suavizado de bolsas sin cambiar ojos.",
    patientGoal:
      "Aliviar la pesadez de párpados superiores y bolsas inferiores.",
    modality: "Ambulatorio",
    duration: "1 a 2 horas",
    recovery: "7 a 10 días",
    doctorNote:
      "Ocultamos el trazo en el pliegue natural del párpado conservando intacta la forma de tu mirada.",
    patientQuote: "Mis ojos recuperaron amplitud sin cicatrices visibles.",
    beforeSrc: "/images/casos/blefaroplastia-antes.jpg",
    afterSrc: "/images/casos/blefaroplastia-despues.jpg",
    serviceHref: "/servicios/blefaroplastia",
    box: { x: 22, y: 25, w: 56, h: 21 },
    pins: [
      {
        x: 34,
        y: 31,
        label: "Pliegue palpebral superior despejado y simétrico",
      },
      {
        x: 64,
        y: 39,
        label: "Transición suave entre ojera y pómulo",
      },
    ],
  },
  {
    slug: "lipopapada-marcacion-mandibular",
    cardTitle: "Lipopapada y mandíbula",
    modalTitle: "Lipopapada y marcación mandibular",
    category: "facial-quirurgica",
    categoryLabel: "Cirugía Maxilofacial",
    milestone: "Control · 45 días",
    cardGoal:
      "Definición limpia del ángulo entre cuello y mandíbula en perfil real.",
    patientGoal:
      "Definir la transición entre cuello y mentón en perfil lateral.",
    modality: "Ambulatorio",
    duration: "60 a 90 min",
    recovery: "5 a 7 días",
    doctorNote:
      "Aspiramos con microcánulas el panículo submentoniano logrando retracción limpia y proyección mandibular.",
    patientQuote: "El cambio de perfil fue nítido y retomé rápido mi rutina.",
    beforeSrc: "/images/casos/lipopapada-marcacion-mandibular-antes.jpg",
    afterSrc: "/images/casos/lipopapada-marcacion-mandibular-despues.jpg",
    serviceHref: "/servicios/lipopapada-marcacion-mandibular",
    box: { x: 42, y: 43, w: 40, h: 27 },
    pins: [
      {
        x: 60,
        y: 54,
        label: "Línea mandibular continua desde el ángulo gonial",
      },
      {
        x: 66,
        y: 62,
        label: "Despeje submentoniano limpio con buena retracción",
      },
    ],
  },
  {
    slug: "bichectomia",
    cardTitle: "Bichectomía anatómica",
    modalTitle: "Bichectomía de precisión intraoral",
    category: "facial-quirurgica",
    categoryLabel: "Cirugía Maxilofacial",
    milestone: "Control · 45 días",
    cardGoal:
      "Estilización conservadora bajo el pómulo sin cicatrices externas.",
    patientGoal:
      "Afinar la redondez de mejillas conservando soporte facial a futuro.",
    modality: "Consultorio",
    duration: "35 a 45 min",
    recovery: "4 a 6 días",
    doctorNote:
      "Extraemos de forma parcial y selectiva la bolsa adiposa bucal por vía intraoral sin hundimientos.",
    patientQuote: "Mis pómulos lucen definidos de forma sutil y sin marcas.",
    beforeSrc: "/images/casos/bichectomia-antes.jpg",
    afterSrc: "/images/casos/bichectomia-despues.jpg",
    serviceHref: "/servicios/bichectomia",
    box: { x: 27, y: 38, w: 46, h: 26 },
    pins: [
      {
        x: 35,
        y: 49,
        label: "Contorno suave bajo el arco cigomático",
      },
      {
        x: 65,
        y: 49,
        label: "Simetría bilateral sin cicatriz en piel",
      },
    ],
  },
  {
    slug: "afinamiento-facial",
    cardTitle: "Afinamiento facial",
    modalTitle: "Afinamiento estructural de tercio inferior",
    category: "facial-quirurgica",
    categoryLabel: "Cirugía Maxilofacial",
    milestone: "Control · 45 días",
    cardGoal:
      "Equilibrio proporcional de mejillas, maseteros y proyección mentoniana.",
    patientGoal:
      "Suavizar la amplitud del tercio inferior y estilizar el óvalo facial.",
    modality: "Combinado",
    duration: "45 a 60 min",
    recovery: "3 a 5 días",
    doctorNote:
      "Equilibramos maseteros y contorno inferior según tu mordida y simetría ósea maxilofacial.",
    patientQuote:
      "Mi rostro luce más armónico y liviano conservando mis rasgos.",
    beforeSrc: "/images/casos/afinamiento-facial-antes.jpg",
    afterSrc: "/images/casos/afinamiento-facial-despues.jpg",
    serviceHref: "/servicios/afinamiento-facial",
    box: { x: 27, y: 44, w: 46, h: 28 },
    pins: [
      {
        x: 33,
        y: 54,
        label: "Suavizado proporcional del ángulo maseterino",
      },
      {
        x: 50,
        y: 68,
        label: "Eje central equilibrado en mentón",
      },
    ],
  },
  {
    slug: "acido-hialuronico",
    cardTitle: "Ácido hialurónico",
    modalTitle: "Armonización con ácido hialurónico",
    category: "armonizacion-piel",
    categoryLabel: "Armonización Facial",
    milestone: "Control · 21 días",
    cardGoal:
      "Soporte estratégico en pómulos, ojeras y labios sin sobrevolumen.",
    patientGoal:
      "Iluminar ojeras, hidratar labios y reponer soporte malar con naturalidad.",
    modality: "Consultorio",
    duration: "40 a 50 min",
    recovery: "24 a 48 h",
    doctorNote:
      "Depositamos microdosis en puntos profundos de anclaje priorizando proporción antes que volumen.",
    patientQuote:
      "Mis ojeras y labios mejoraron al instante sin verse exagerados.",
    beforeSrc: "/images/casos/acido-hialuronico-antes.jpg",
    afterSrc: "/images/casos/acido-hialuronico-despues.jpg",
    serviceHref: "/servicios/acido-hialuronico",
    box: { x: 26, y: 34, w: 48, h: 36 },
    pins: [
      {
        x: 36,
        y: 42,
        label: "Soporte malar y atenuación del surco lagrimal",
      },
      {
        x: 50,
        y: 58,
        label: "Perfilado e hidratación labial proporcionada",
      },
    ],
  },
  {
    slug: "toxina-botulinica",
    cardTitle: "Toxina botulínica",
    modalTitle: "Neuromodulación con toxina botulínica",
    category: "armonizacion-piel",
    categoryLabel: "Armonización Facial",
    milestone: "Control · 15 días",
    cardGoal:
      "Relajación precisa de frente y entrecejo conservando tu gesticulación.",
    patientGoal:
      "Suavizar líneas de frente y entrecejo manteniendo expresión natural.",
    modality: "Consultorio",
    duration: "25 a 30 min",
    recovery: "Inmediata",
    doctorNote:
      "Dosificamos unidades exactas según tu fuerza muscular para relajar tensión sin congelar cejas.",
    patientQuote: "Me veo descansada y sigo gesticulando con total naturalidad.",
    beforeSrc: "/images/casos/toxina-botulinica-antes.jpg",
    afterSrc: "/images/casos/toxina-botulinica-despues.jpg",
    serviceHref: "/servicios/toxina-botulinica",
    box: { x: 26, y: 18, w: 48, h: 24 },
    pins: [
      {
        x: 50,
        y: 26,
        label: "Descanso de líneas frontales y glabelares",
      },
      {
        x: 67,
        y: 35,
        label: "Apertura limpia de la cola de la ceja",
      },
    ],
  },
  {
    slug: "bioestimulador-colageno",
    cardTitle: "Bioestimulador dérmico",
    modalTitle: "Bioestimuladores de colágeno",
    category: "armonizacion-piel",
    categoryLabel: "Armonización y Piel",
    milestone: "Control · 60 días",
    cardGoal:
      "Redensificación progresiva de la dermis en mejillas y línea mandibular.",
    patientGoal:
      "Recuperar firmeza y densidad cutánea sin añadir volumen artificial.",
    modality: "Consultorio",
    duration: "40 a 45 min",
    recovery: "24 horas",
    doctorNote:
      "Trazamos vectores subdérmicos con cánula para estimular colágeno propio y tensar la piel gradualmente.",
    patientQuote: "Al segundo mes sentí la piel más densa, luminosa y firme.",
    beforeSrc: "/images/casos/bioestimulador-colageno-antes.jpg",
    afterSrc: "/images/casos/bioestimulador-colageno-despues.jpg",
    serviceHref: "/servicios/bioestimulador-colageno",
    box: { x: 32, y: 36, w: 48, h: 36 },
    pins: [
      {
        x: 52,
        y: 47,
        label: "Mayor densidad dérmica y luminosidad en mejilla",
      },
      {
        x: 50,
        y: 65,
        label: "Tensión progresiva sobre el arco mandibular",
      },
    ],
  },
  {
    slug: "reduccion-con-enzimas",
    cardTitle: "Reducción con enzimas",
    modalTitle: "Perfilado con enzimas recombinantes",
    category: "armonizacion-piel",
    categoryLabel: "Armonización y Piel",
    milestone: "Control · 30 días",
    cardGoal:
      "Disminución localizada de grasa submentoniana y mejora de flacidez.",
    patientGoal:
      "Aligerar papada incipiente y borde facial inferior sin cirugía.",
    modality: "Consultorio",
    duration: "30 a 40 min",
    recovery: "48 horas",
    doctorNote:
      "Aplicamos lipasa, colagenasa y hialuronidasa recombinantes para compactar tejido localizado y adherir la piel.",
    patientQuote:
      "Noté el contorno inferior mucho más ligero tras mis sesiones.",
    beforeSrc: "/images/casos/reduccion-con-enzimas-antes.jpg",
    afterSrc: "/images/casos/reduccion-con-enzimas-despues.jpg",
    serviceHref: "/servicios/reduccion-con-enzimas",
    box: { x: 28, y: 46, w: 44, h: 26 },
    pins: [
      {
        x: 36,
        y: 56,
        label: "Compactación selectiva del tercio inferior",
      },
      {
        x: 50,
        y: 66,
        label: "Transición submentoniana más limpia",
      },
    ],
  },
  {
    slug: "tratamientos-de-piel",
    cardTitle: "Tratamientos de piel",
    modalTitle: "Luminosidad y calidad cutánea",
    category: "armonizacion-piel",
    categoryLabel: "Calidad de Piel",
    milestone: "Control · 30 días",
    cardGoal:
      "Unificación del tono, poros afinados e hidratación médica profunda.",
    patientGoal:
      "Recuperar brillo saludable, afinar poros y reforzar la barrera cutánea.",
    modality: "Cabina",
    duration: "45 a 60 min",
    recovery: "24 horas",
    doctorNote:
      "Personalizamos activos revitalizantes según tu fototipo y el clima seco de Arequipa.",
    patientQuote: "Mi piel recuperó hidratación real y ya casi no uso base.",
    beforeSrc: "/images/casos/tratamientos-de-piel-antes.jpg",
    afterSrc: "/images/casos/tratamientos-de-piel-despues.jpg",
    serviceHref: "/servicios/tratamientos-de-piel",
    box: { x: 26, y: 24, w: 48, h: 42 },
    pins: [
      {
        x: 38,
        y: 44,
        label: "Poros afinados y relieve cutáneo uniforme",
      },
      {
        x: 62,
        y: 44,
        label: "Hidratación profunda y tono homogéneo",
      },
    ],
  },
  {
    slug: "retiro-de-cicatrices",
    cardTitle: "Retiro de cicatrices",
    modalTitle: "Atenuación médica de cicatrices",
    category: "armonizacion-piel",
    categoryLabel: "Calidad de Piel",
    milestone: "Control · 60 días",
    cardGoal:
      "Suavizado progresivo de relieve y pigmento en marcas faciales previas.",
    patientGoal:
      "Reducir la profundidad y textura irregular de marcas antiguas en mejillas.",
    modality: "Consultorio",
    duration: "45 a 60 min",
    recovery: "3 a 5 días",
    doctorNote:
      "Liberamos adherencias fibrosas e inducimos remodelación de colágeno para nivelar el relieve cutáneo.",
    patientQuote: "El relieve bajó notablemente bajo la luz natural del día.",
    beforeSrc: "/images/casos/retiro-de-cicatrices-antes.jpg",
    afterSrc: "/images/casos/retiro-de-cicatrices-despues.jpg",
    serviceHref: "/servicios/retiro-de-cicatrices",
    box: { x: 26, y: 36, w: 44, h: 30 },
    pins: [
      {
        x: 46,
        y: 47,
        label: "Nivelación progresiva de marcas atróficas",
      },
      {
        x: 38,
        y: 58,
        label: "Integración armónica de color y textura",
      },
    ],
  },
  {
    slug: "liposuccion-360",
    cardTitle: "Liposucción 360",
    modalTitle: "Contorno corporal · Liposucción 360",
    category: "corporal",
    categoryLabel: "Cirugía Corporal",
    milestone: "Control · 90 días",
    cardGoal:
      "Definición integral de abdomen, cintura y flancos en quirófano seguro.",
    patientGoal:
      "Definir cintura y abdomen de forma uniforme en todo el contorno.",
    modality: "Quirófano",
    duration: "3 a 4 horas",
    recovery: "10 a 14 días",
    doctorNote:
      "Nuestro equipo de cirujanos plásticos esculpe el torso respetando transiciones musculares suaves.",
    patientQuote: "La cintura quedó proporcionada y el seguimiento fue cercano.",
    beforeSrc: "/images/casos/liposuccion-360-antes.jpg",
    afterSrc: "/images/casos/liposuccion-360-despues.jpg",
    serviceHref: "/servicios/liposuccion-360",
    box: { x: 28, y: 38, w: 46, h: 32 },
    pins: [
      {
        x: 42,
        y: 49,
        label: "Transición atlética suave en abdomen medio",
      },
      {
        x: 62,
        y: 54,
        label: "Entalle perimetral armónico de cintura",
      },
    ],
  },
  {
    slug: "lipotransferencia",
    cardTitle: "Lipotransferencia",
    modalTitle: "Armonización con lipotransferencia",
    category: "corporal",
    categoryLabel: "Cirugía Corporal",
    milestone: "Control · 90 días",
    cardGoal:
      "Proyección glútea armónica utilizando tejido autólogo purificado.",
    patientGoal:
      "Estilizar la curva lumbar y proyectar la silueta con tejido propio.",
    modality: "Quirófano",
    duration: "3 a 4 horas",
    recovery: "12 a 15 días",
    doctorNote:
      "Purificamos tejido autólogo para infiltrarlo en planos seguros logrando una curva natural.",
    patientQuote: "El resultado guarda proporción exacta con mi complexión.",
    beforeSrc: "/images/casos/lipotransferencia-antes.jpg",
    afterSrc: "/images/casos/lipotransferencia-despues.jpg",
    serviceHref: "/servicios/lipotransferencia",
    box: { x: 30, y: 42, w: 34, h: 38 },
    pins: [
      {
        x: 43,
        y: 50,
        label: "Definición limpia de la curva dorsolumbar",
      },
      {
        x: 39,
        y: 68,
        label: "Proyección glútea proporcional al biotipo",
      },
    ],
  },
  {
    slug: "implantes-de-mamas",
    cardTitle: "Implantes de mamas",
    modalTitle: "Proporción con implantes de mamas",
    category: "corporal",
    categoryLabel: "Cirugía Corporal",
    milestone: "Control · 60 días",
    cardGoal:
      "Volumen equilibrado acorde a la anchura torácica y complexión real.",
    patientGoal:
      "Lograr plenitud superior armónica acorde a su tórax y estatura.",
    modality: "Quirófano",
    duration: "1 a 2 horas",
    recovery: "7 a 10 días",
    doctorNote:
      "Elegimos perfil y volumen midiendo base torácica y piel para asegurar caída natural.",
    patientQuote: "Me guiaron hacia la medida exacta para mi espalda.",
    beforeSrc: "/images/casos/implantes-de-mamas-antes.jpg",
    afterSrc: "/images/casos/implantes-de-mamas-despues.jpg",
    serviceHref: "/servicios/implantes-de-mamas",
    box: { x: 26, y: 28, w: 48, h: 38 },
    pins: [
      {
        x: 38,
        y: 44,
        label: "Transición suave y natural en el polo superior",
      },
      {
        x: 54,
        y: 54,
        label: "Simetría precisa del surco submamario",
      },
    ],
  },
  {
    slug: "ginecomastia",
    cardTitle: "Ginecomastia masculina",
    modalTitle: "Corrección de ginecomastia",
    category: "corporal",
    categoryLabel: "Cirugía Corporal",
    milestone: "Control · 60 días",
    cardGoal:
      "Definición pectoral masculina firme con incisiones mínimas discretas.",
    patientGoal:
      "Aplanar el contorno pectoral masculino para vestir y entrenar cómodo.",
    modality: "Quirófano",
    duration: "1 a 2 horas",
    recovery: "7 a 10 días",
    doctorNote:
      "Combinamos manejo glandular periareolar discreto y remodelación torácica para un pectoral firme.",
    patientQuote: "Volví a entrenar con ropa ligera desde el primer mes.",
    beforeSrc: "/images/casos/ginecomastia-antes.jpg",
    afterSrc: "/images/casos/ginecomastia-despues.jpg",
    serviceHref: "/servicios/ginecomastia",
    box: { x: 28, y: 24, w: 46, h: 36 },
    pins: [
      {
        x: 44,
        y: 39,
        label: "Plano pectoral masculino firme y uniforme",
      },
      {
        x: 56,
        y: 46,
        label: "Adaptación cutánea limpia sin marcas visibles",
      },
    ],
  },
  {
    slug: "abdominoplastia",
    cardTitle: "Abdominoplastia",
    modalTitle: "Firmeza y abdominoplastia",
    category: "corporal",
    categoryLabel: "Cirugía Corporal",
    milestone: "Control · 90 días",
    cardGoal:
      "Firmeza muscular abdominal y retiro de piel redundante posmaternidad.",
    patientGoal:
      "Reparar diástasis muscular y tensar la piel del abdomen inferior.",
    modality: "Quirófano",
    duration: "3 a 4 horas",
    recovery: "14 a 21 días",
    doctorNote:
      "Reparamos la pared muscular de los rectos y ocultamos el trazo bajo la ropa interior.",
    patientQuote:
      "Recuperé firmeza abdominal con controles cercanos cada semana.",
    beforeSrc: "/images/casos/abdominoplastia-antes.jpg",
    afterSrc: "/images/casos/abdominoplastia-despues.jpg",
    serviceHref: "/servicios/abdominoplastia",
    box: { x: 26, y: 40, w: 48, h: 36 },
    pins: [
      {
        x: 43,
        y: 52,
        label: "Pared abdominal firme tras plicatura muscular",
      },
      {
        x: 46,
        y: 66,
        label: "Tensión cutánea limpia en hemiabdomen inferior",
      },
    ],
  },
];

export const PORTFOLIO_FOOTER_SERVICES: readonly {
  href: string;
  label: string;
}[] = [
  { href: "/servicios/lifting-facial", label: "Lifting facial" },
  {
    href: "/servicios/blefaroplastia",
    label: "Blefaroplastia superior e inferior",
  },
  {
    href: "/servicios/lipopapada-marcacion-mandibular",
    label: "Lipopapada y marcación mandibular",
  },
  { href: "/servicios/acido-hialuronico", label: "Armonización facial" },
  {
    href: "/servicios/liposuccion-360",
    label: "Liposucción 360 y corporal",
  },
];
