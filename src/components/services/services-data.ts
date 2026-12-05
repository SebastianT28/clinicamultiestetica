export type ServiceCatalogId = "facial" | "corporal";

export interface ServiceCatalogMeta {
  id: ServiceCatalogId;
  routeSlug: string;
  href: string;
  title: string;
  shortNavLabel: string;
  bannerSrc: string;
  bannerAlt: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceSpecItem {
  label: string;
  value: string;
}

export interface ServiceStepItem {
  title: string;
  desc: string;
}

export interface ServiceRecoveryPhase {
  phase: string;
  expect: string;
  care: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServiceDetailItem {
  slug: string;
  catalog: ServiceCatalogId;
  name: string;
  focusTitle: string;
  summary: string;
  href: string;
  imageSrc: string;
  beforeSrc: string;
  afterSrc: string;
  specs: readonly ServiceSpecItem[];
  baResults: readonly string[];
  candidates: readonly string[];
  steps: readonly ServiceStepItem[];
  recovery: readonly ServiceRecoveryPhase[];
  faqs: readonly ServiceFaqItem[];
}

export const SERVICE_CATALOGS: Record<ServiceCatalogId, ServiceCatalogMeta> = {
  facial: {
    id: "facial",
    routeSlug: "cirugia-maxilofacial-y-armonizacion-facial",
    href: "/servicios/cirugia-maxilofacial-y-armonizacion-facial",
    title: "Cirugía Maxilofacial y Armonización Facial",
    shortNavLabel: "Catálogo Facial",
    bannerSrc: "/images/especialidades/esp-cirugia-facial.jpg",
    bannerAlt:
      "Cirugía Maxilofacial y Armonización Facial · Dra. Gabriela Delgado en Arequipa",
    seoTitle: "Cirugía Maxilofacial y Armonización Facial en Arequipa",
    seoDescription:
      "Catálogo de 11 procedimientos faciales de la Dra. Gabriela Delgado Silva (+18 años de experiencia) en Cayma, Arequipa: lifting facial, blefaroplastia, lipopapada, bichectomía, ácido hialurónico, toxina botulínica y bioestimuladores.",
  },
  corporal: {
    id: "corporal",
    routeSlug: "cirugia-estetica-corporal",
    href: "/servicios/cirugia-estetica-corporal",
    title: "Cirugía Estética Corporal",
    shortNavLabel: "Catálogo Corporal",
    bannerSrc: "/images/especialidades/esp-cirugia-corporal.jpg",
    bannerAlt:
      "Cirugía Estética Corporal · Clínica Multiestética en Cayma, Arequipa",
    seoTitle: "Cirugía Estética Corporal en Arequipa · Clínica Multiestética",
    seoDescription:
      "Catálogo de cirugía estética corporal en Clínica Multiestética Arequipa: liposucción 360, lipotransferencia, implantes de mamas, ginecomastia y abdominoplastia en quirófano acreditado.",
  },
};

export const SERVICES_CATALOG_ITEMS: readonly ServiceDetailItem[] = [
  {
    "slug": "lifting-facial",
    "catalog": "facial",
    "name": "Lifting facial",
    "focusTitle": "Reposicionamiento anatómico profundo sin tensión artificial",
    "summary": "Rejuvenece el tercio medio, borde mandibular y cuello reposicionando las capas musculares profundas (SMAS) para devolver firmeza y frescura natural a tus facciones.",
    "specs": [
      {
        "label": "Duración",
        "value": "3 a 4 horas"
      },
      {
        "label": "Anestesia",
        "value": "Local + sedación o general"
      },
      {
        "label": "Retorno habitual",
        "value": "12 a 14 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano acreditado"
      }
    ],
    "baResults": [
      "Definición limpia del ángulo cérvico-mandibular",
      "Elevación natural de mejillas sin efecto estirado",
      "Incisiones discretas integradas al pliegue auricular"
    ],
    "candidates": [
      "Flacidez moderada o marcada en mejillas y línea mandibular",
      "Bandas o laxitud visible en la piel del cuello",
      "Surcos nasogenianos pronunciados por descenso tisular",
      "Búsqueda de un resultado duradero conservando tu expresión"
    ],
    "steps": [
      {
        "title": "Valoración facial",
        "desc": "Análisis de vectores anatómicos, calidad de piel y exámenes prequirúrgicos completos."
      },
      {
        "title": "Reposicionamiento SMAS",
        "desc": "Tensado selectivo del plano profundo y retiro delicado del exceso cutáneo sin tracción."
      },
      {
        "title": "Control cercano",
        "desc": "Seguimiento posoperatorio directo con la Dra. Gabriela Delgado hasta tu recuperación total."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Inflamación leve a moderada controlada con medicación y vendaje suave de soporte.",
        "care": "Reposo semisentado, frío local intermitente y dieta blanda."
      },
      {
        "phase": "Primera semana",
        "expect": "Disminución progresiva del edema y retiro escalonado de puntos finos.",
        "care": "Caminatas cortas en casa, higiene delicada y evitar esfuerzos físicos."
      },
      {
        "phase": "Resultado final",
        "expect": "Tejidos asentados con contorno mandibular firme, natural y descansado.",
        "care": "Fotoprotección diaria y controles programados en consultorio."
      }
    ],
    "faqs": [
      {
        "q": "¿Las cicatrices del lifting facial quedan visibles?",
        "a": "No a simple vista. Los trazos se ubican siguiendo los pliegues naturales delante y detrás de la oreja y la línea capilar para mimetizarse al madurar."
      },
      {
        "q": "¿Cambiará mi expresión al sonreír o hablar?",
        "a": "No. Al trabajar sobre el soporte profundo y no estirar únicamente la piel, se preserva intacta tu gesticulación natural."
      },
      {
        "q": "¿A qué edad suele indicarse este procedimiento?",
        "a": "Depende del grado de laxitud anatómica más que de la edad cronológica; es habitual a partir de los 42 a 45 años previa evaluación médica."
      }
    ],
    "href": "/servicios/lifting-facial",
    "imageSrc": "/images/servicios/lifting-facial.jpg",
    "beforeSrc": "/images/casos/lifting-facial-antes.jpg",
    "afterSrc": "/images/casos/lifting-facial-despues.jpg"
  },
  {
    "slug": "blefaroplastia",
    "catalog": "facial",
    "name": "Blefaroplastia superior e inferior",
    "focusTitle": "Amplitud, descanso y luminosidad para tu mirada",
    "summary": "Corrige el exceso de piel en los párpados superiores y las bolsas grasas inferiores con microincisiones precisas que rejuvenecen el contorno ocular sin alterar la forma de tus ojos.",
    "specs": [
      {
        "label": "Duración",
        "value": "1 a 2 horas"
      },
      {
        "label": "Anestesia",
        "value": "Local + sedación suave"
      },
      {
        "label": "Retorno habitual",
        "value": "7 a 10 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano ambulatorio"
      }
    ],
    "baResults": [
      "Despeje limpio del pliegue palpebral superior",
      "Suavizado de bolsas inferiores y transición ojera-pómulo",
      "Mirada descansada conservando la anatomía ocular"
    ],
    "candidates": [
      "Párpados superiores encapotados o con sensación de pesadez",
      "Bolsas prominentes debajo de los ojos que dan aspecto cansado",
      "Exceso de piel fina que dificulta el maquillaje o el campo visual",
      "Buena salud ocular verificada en la valoración inicial"
    ],
    "steps": [
      {
        "title": "Diseño milimétrico",
        "desc": "Marcación precisa sobre el surco natural del párpado con el paciente despierto."
      },
      {
        "title": "Corrección delicada",
        "desc": "Retiro conservador de piel redundante y redistribución o manejo de bolsas grasas."
      },
      {
        "title": "Alta ambulatoria",
        "desc": "Retorno a casa el mismo día con pautas claras y retiro de sutura a los 5 a 7 días."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Hinchazón palpebral y posibles pequeños hematomas alrededor de los ojos.",
        "care": "Compresas frías, gotas lubricantes y dormir con cabecera elevada."
      },
      {
        "phase": "Primera semana",
        "expect": "Retiro de sutura ultrafina y notable despeje de la mirada.",
        "care": "Uso de lentes oscuros al salir y descanso de pantallas prolongadas."
      },
      {
        "phase": "Resultado final",
        "expect": "Cicatriz imperceptible oculta en el pliegue natural y contorno rejuvenecido.",
        "care": "Protector solar oftálmico e hidratación suave del párpado."
      }
    ],
    "faqs": [
      {
        "q": "¿Dónde queda ubicada la incisión en los párpados?",
        "a": "En el párpado superior se esconde dentro del pliegue natural al abrir el ojo; en el inferior va justo bajo las pestañas o por vía interna transconjuntival."
      },
      {
        "q": "¿Es un procedimiento doloroso?",
        "a": "La molestia posoperatoria es mínima y se percibe más como ligera tirantez o sequedad, controlada fácilmente con gotas y analgésicos suaves."
      },
      {
        "q": "¿Se puede combinar con armonización de pómulos u ojeras?",
        "a": "Sí. En muchos casos complementamos el soporte malar para lograr una transición párpado-mejilla aún más uniforme."
      }
    ],
    "href": "/servicios/blefaroplastia",
    "imageSrc": "/images/servicios/blefaroplastia.jpg",
    "beforeSrc": "/images/casos/blefaroplastia-antes.jpg",
    "afterSrc": "/images/casos/blefaroplastia-despues.jpg"
  },
  {
    "slug": "afinamiento-facial",
    "catalog": "facial",
    "name": "Afinamiento facial",
    "focusTitle": "Equilibrio y estilización armónica del tercio medio e inferior",
    "summary": "Plan personalizado que combina manejo muscular maseterino, contorno submentoniano o soporte estructural para estilizar rostros redondeados respetando tu simetría ósea.",
    "specs": [
      {
        "label": "Duración",
        "value": "40 a 90 min"
      },
      {
        "label": "Anestesia",
        "value": "Local o tópica según plan"
      },
      {
        "label": "Retorno habitual",
        "value": "24 h a 5 días"
      },
      {
        "label": "Atención en",
        "value": "Consultorio / Sala menor"
      }
    ],
    "baResults": [
      "Transición más esbelta entre pómulos y línea mandibular",
      "Suavizado del ancho facial inferior por hipertrofia maseterina",
      "Proporción equilibrada en vista frontal y tres cuartos"
    ],
    "candidates": [
      "Rostro ancho o redondeado en el tercio inferior",
      "Hipertrofia del músculo masetero o bruxismo asociado",
      "Falta de proyección en mentón que acorta visualmente el perfil",
      "Deseo de estilizar facciones de manera progresiva y armónica"
    ],
    "steps": [
      {
        "title": "Diagnóstico estructural",
        "desc": "Diferenciamos si el volumen proviene de músculo, tejido adiposo o falta de proyección ósea."
      },
      {
        "title": "Protocolo combinado",
        "desc": "Aplicación precisa de las técnicas indicadas para tu anatomía particular."
      },
      {
        "title": "Control evolutivo",
        "desc": "Revisión fotográfica de simetría y asentamiento de tejidos."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Inflamación discreta según los componentes incluidos en tu plan.",
        "care": "Evitar calor intenso, masajes no indicados y ejercicio vigoroso."
      },
      {
        "phase": "Primera semana",
        "expect": "Reincorporación normal a la rutina con desinflamación progresiva.",
        "care": "Alimentación suave e hidratación constante."
      },
      {
        "phase": "Resultado final",
        "expect": "Contorno facial más estilizado, definido y proporcionado entre la semana 4 y 8.",
        "care": "Seguimiento médico para mantener el equilibrio muscular y dérmico."
      }
    ],
    "faqs": [
      {
        "q": "¿El afinamiento facial siempre requiere cirugía?",
        "a": "No necesariamente. Según tu diagnóstico, puede lograrse en consultorio mediante modulación del masetero, enzimas y proyección de mentón, o mediante microcirugía selectiva."
      },
      {
        "q": "¿El rostro puede verse hundido con los años?",
        "a": "Nuestro criterio maxilofacial prioriza conservar el soporte profundo; nunca retiramos volumen que comprometa el envejecimiento saludable."
      },
      {
        "q": "¿Ayuda también si aprieto los dientes al dormir?",
        "a": "Cuando incluye relajación del músculo masetero, alivia notablemente la tensión mandibular del bruxismo además de afinar el contorno."
      }
    ],
    "href": "/servicios/afinamiento-facial",
    "imageSrc": "/images/servicios/afinamiento-facial.jpg",
    "beforeSrc": "/images/casos/afinamiento-facial-antes.jpg",
    "afterSrc": "/images/casos/afinamiento-facial-despues.jpg"
  },
  {
    "slug": "lipopapada-marcacion-mandibular",
    "catalog": "facial",
    "name": "Liposucción de papada y marcación mandibular",
    "focusTitle": "Perfil cervical limpio y borde mandibular bien definido",
    "summary": "Aspira con microcánulas el acúmulo graso submentoniano y esculpe la transición entre mandíbula y cuello para recuperar un perfil nítido y estilizado.",
    "specs": [
      {
        "label": "Duración",
        "value": "60 a 90 min"
      },
      {
        "label": "Anestesia",
        "value": "Local + sedación ligera"
      },
      {
        "label": "Retorno habitual",
        "value": "4 a 7 días"
      },
      {
        "label": "Atención en",
        "value": "Sala quirúrgica acreditada"
      }
    ],
    "baResults": [
      "Eliminación del doble mentón en vista frontal y lateral",
      "Retracción cutánea uniforme bajo la barbilla",
      "Línea mandibular continua desde el ángulo gonial hasta el mentón"
    ],
    "candidates": [
      "Grasa localizada bajo el mentón que persiste pese a mantener tu peso",
      "Pérdida de separación visual entre la mandíbula y el cuello",
      "Buena elasticidad cutánea para acompañar la retracción del tejido",
      "Pacientes que buscan un cambio de perfil concreto y duradero"
    ],
    "steps": [
      {
        "title": "Mapeo submentoniano",
        "desc": "Delimitación anatómica de zonas de aspiración y trayectos nerviosos marginales."
      },
      {
        "title": "Microaspiración fina",
        "desc": "Extracción atraumática a través de accesos milimétricos ocultos bajo el mentón."
      },
      {
        "title": "Mentonera y drenaje",
        "desc": "Colocación de banda compresiva anatómica y sesiones guiadas de recuperación."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Sensación de inflamación firme bajo el mentón y uso continuo de mentonera.",
        "care": "Uso de prenda compresiva, reposo relativo y medicación indicada."
      },
      {
        "phase": "Primera semana",
        "expect": "Retorno a labores de oficina y inicio de drenaje linfático especializado.",
        "care": "Uso nocturno de mentonera y movimientos suaves del cuello."
      },
      {
        "phase": "Resultado final",
        "expect": "Adhesión completa de la piel y definición mandibular estable entre la semana 6 y 12.",
        "care": "Mantener peso estable y asistir al control final."
      }
    ],
    "faqs": [
      {
        "q": "¿Durante cuánto tiempo debo usar la mentonera?",
        "a": "Generalmente de forma continua los primeros 4 a 5 días y luego solo para descansar en casa durante 2 semanas adicionales."
      },
      {
        "q": "¿Queda flacidez después de retirar la grasa de la papada?",
        "a": "Evaluamos previamente el tono de tu piel; la técnica estimula retracción fibrosa subdérmica para que la piel se adapte al nuevo ángulo cervical."
      },
      {
        "q": "¿El acceso deja marca visible?",
        "a": "No. La entrada mide apenas 3 milímetros y se oculta en el pliegue natural debajo del mentón."
      }
    ],
    "href": "/servicios/lipopapada-marcacion-mandibular",
    "imageSrc": "/images/servicios/lipopapada-marcacion-mandibular.jpg",
    "beforeSrc": "/images/casos/lipopapada-marcacion-mandibular-antes.jpg",
    "afterSrc": "/images/casos/lipopapada-marcacion-mandibular-despues.jpg"
  },
  {
    "slug": "bichectomia",
    "catalog": "facial",
    "name": "Bichectomía",
    "focusTitle": "Reducción selectiva de bolsas de Bichat por vía intraoral",
    "summary": "Extrae de forma conservadora el exceso de las bolsas adiposas bucales mediante una mínima incisión interna sin cicatrices externas, realzando el pómulo en rostros seleccionados.",
    "specs": [
      {
        "label": "Duración",
        "value": "35 a 45 min"
      },
      {
        "label": "Anestesia",
        "value": "Local odontológica / maxilofacial"
      },
      {
        "label": "Retorno habitual",
        "value": "3 a 5 días"
      },
      {
        "label": "Atención en",
        "value": "Sala de procedimientos"
      }
    ],
    "baResults": [
      "Sombra malar sutil bajo el pómulo sin aspecto esqueletizado",
      "Cero cicatrices visibles en la piel externa",
      "Menor mordedura accidental de la mucosa interna de las mejillas"
    ],
    "candidates": [
      "Volumen redondeado persistente en el centro de las mejillas",
      "Buen soporte óseo en pómulos y tono cutáneo firme",
      "Pacientes mayores de 18 años con indicación anatómica confirmada",
      "Expectativa realista de un afinamiento sutil y progresivo"
    ],
    "steps": [
      {
        "title": "Evaluación maxilofacial",
        "desc": "Confirmamos el tamaño real de la bola de Bichat y descartamos contraindicaciones."
      },
      {
        "title": "Acceso intraoral",
        "desc": "Incisión interna de 5 mm junto a los molares superiores con extracción atraumática."
      },
      {
        "title": "Recuperación ambulatoria",
        "desc": "Sutura reabsorbible interna y pautas precisas de higiene bucal."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Inflamación similar a una extracción dental simple.",
        "care": "Frío externo, dieta líquida o blanda fría y enjuagues antisépticos suaves."
      },
      {
        "phase": "Primera semana",
        "expect": "Desinflamación gradual y cicatrización completa de la mucosa interna.",
        "care": "Retomar alimentación habitual evitando alimentos duros o muy calientes."
      },
      {
        "phase": "Resultado final",
        "expect": "Definición suave del tercio medio visible de forma definitiva entre el mes 2 y 3.",
        "care": "Control fotográfico en consultorio."
      }
    ],
    "faqs": [
      {
        "q": "¿Cualquier persona es candidata a una bichectomía?",
        "a": "No. Como cirujana maxilofacial, la Dra. Gabriela Delgado solo la indica cuando existe hipertrofia real de la bolsa de Bichat y excelente soporte malar."
      },
      {
        "q": "¿Hay que retirar puntos dentro de la boca?",
        "a": "Utilizamos puntos reabsorbibles que se desprenden solos en pocos días sin molestias."
      },
      {
        "q": "¿Cuándo se empieza a notar el afinamiento?",
        "a": "Al bajar el edema inicial en la tercera semana ya se aprecia el cambio, alcanzando su definición completa hacia los 90 días."
      }
    ],
    "href": "/servicios/bichectomia",
    "imageSrc": "/images/servicios/bichectomia.jpg",
    "beforeSrc": "/images/casos/bichectomia-antes.jpg",
    "afterSrc": "/images/casos/bichectomia-despues.jpg"
  },
  {
    "slug": "reduccion-con-enzimas",
    "catalog": "facial",
    "name": "Tratamientos de reducción con enzimas",
    "focusTitle": "Biotecnología enzimática para grasa localizada, flacidez y fibrosis",
    "summary": "Aplicación selectiva de enzimas recombinantes (lipasa, colagenasa e hialuronidasa) que disuelven pequeños acúmulos grasos, mejoran la firmeza dérmica y suavizan irregularidades sin cirugía.",
    "specs": [
      {
        "label": "Duración",
        "value": "25 a 35 min"
      },
      {
        "label": "Anestesia",
        "value": "Tópica + confort local"
      },
      {
        "label": "Retorno habitual",
        "value": "Inmediato · 24 h"
      },
      {
        "label": "Atención en",
        "value": "Consultorio Cayma"
      }
    ],
    "baResults": [
      "Disminución gradual de papada incipiente o bolsas grasas leves",
      "Piel más compacta y adherida al contorno facial",
      "Mejora de fibrosis o asimetrías posquirúrgicas previas"
    ],
    "candidates": [
      "Papada leve o moderada en pacientes que prefieren evitar cirugía",
      "Pequeños depósitos adiposos en línea mandibular o mejilla baja",
      "Fibrosis residual tras procedimientos previos",
      "Flacidez ligera que requiere remodelación de colágeno"
    ],
    "steps": [
      {
        "title": "Selección del cóctel",
        "desc": "Ajustamos la proporción exacta de lipasa, colagenasa e hialuronidasa según tu tejido."
      },
      {
        "title": "Microinfiltración",
        "desc": "Aplicación precisa por puntos anatómicos en consultorio en menos de 30 minutos."
      },
      {
        "title": "Sesiones progresivas",
        "desc": "Generalmente se planifican de 2 a 4 sesiones espaciadas cada 15 a 21 días."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Edema leve y sensación tibia local propia de la activación enzimática.",
        "care": "Hidratación abundante con agua y evitar sauna o ejercicio intenso por 24 h."
      },
      {
        "phase": "Primera semana",
        "expect": "El tejido desinflama por completo y comienza a compactarse.",
        "care": "Rutina normal con fotoprotección habitual."
      },
      {
        "phase": "Resultado final",
        "expect": "Contorno más limpio y piel firme tras completar el número de sesiones pautado.",
        "care": "Evaluación de cierre para verificar simetría."
      }
    ],
    "faqs": [
      {
        "q": "¿Cuántas sesiones de enzimas recombinantes suelen necesitarse?",
        "a": "En la mayoría de pacientes faciales se indican entre 2 y 4 sesiones según el volumen inicial y la respuesta metabólica del tejido."
      },
      {
        "q": "¿Reemplaza a una liposucción de papada?",
        "a": "Es ideal para acúmulos leves o moderados; en volúmenes mayores te orientaremos con honestidad si la microaspiración ofrece un cambio más resolutivo."
      },
      {
        "q": "¿Las enzimas tienen registro sanitario certificado?",
        "a": "Sí. Trabajamos únicamente con enzimas recombinantes liofilizadas certificadas y trazabilidad de lote en cada sesión."
      }
    ],
    "href": "/servicios/reduccion-con-enzimas",
    "imageSrc": "/images/servicios/reduccion-con-enzimas.jpg",
    "beforeSrc": "/images/casos/reduccion-con-enzimas-antes.jpg",
    "afterSrc": "/images/casos/reduccion-con-enzimas-despues.jpg"
  },
  {
    "slug": "toxina-botulinica",
    "catalog": "facial",
    "name": "Toxina botulínica",
    "focusTitle": "Suavizado preciso de líneas dinámicas conservando tu expresión",
    "summary": "Relaja de forma selectiva y dosificada la musculatura responsable de las arrugas de frente, entrecejo y contorno ocular para lograr un rostro descansado, luminoso y con movimiento natural.",
    "specs": [
      {
        "label": "Duración",
        "value": "20 a 30 min"
      },
      {
        "label": "Anestesia",
        "value": "Crema anestésica tópica"
      },
      {
        "label": "Retorno habitual",
        "value": "Inmediato"
      },
      {
        "label": "Atención en",
        "value": "Consultorio Cayma"
      }
    ],
    "baResults": [
      "Atenuación de líneas en frente, entrecejo y patas de gallo",
      "Apertura sutil de la cola de la ceja sin gesto congelado",
      "Prevención de fracturas dérmicas permanentes en la piel"
    ],
    "candidates": [
      "Líneas de expresión que marcan gesto de cansancio o enojo involuntario",
      "Prevención temprana antes de que los pliegues se vuelvan estáticos",
      "Sonrisa gingival o tensión excesiva en mentón y cuello (Nefertiti)",
      "Deseo de un retoque rápido sin tiempo de baja laboral"
    ],
    "steps": [
      {
        "title": "Mapeo dinámico",
        "desc": "Evaluamos la fuerza exacta de cada músculo al gesticular antes de marcar los puntos."
      },
      {
        "title": "Microaplicación",
        "desc": "Inyección indolora con agujas ultrafinas usando dosis personalizadas."
      },
      {
        "title": "Control a los 14 días",
        "desc": "Revisión incluida en el pico de efecto para perfeccionar cualquier detalle de simetría."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Sin marcas visibles; puedes retomar tus actividades de inmediato.",
        "care": "No recostarse durante 4 horas, no frotar la zona ni entrenar intenso ese día."
      },
      {
        "phase": "Primera semana",
        "expect": "Inicio gradual de la relajación muscular entre el día 3 y el día 7.",
        "care": "Cuidado facial y solar cotidiano sin restricciones."
      },
      {
        "phase": "Resultado final",
        "expect": "Efecto pleno al día 14 con duración promedio de 4 a 6 meses.",
        "care": "Aplicación de mantenimiento 2 veces al año según tu gesticulación."
      }
    ],
    "faqs": [
      {
        "q": "¿Quedaré sin expresión o con las cejas artificialmente altas?",
        "a": "Nunca. Dosificamos unidad por unidad respetando tu anatomía para descansar el gesto sin inmovilizar tu rostro."
      },
      {
        "q": "¿Cuándo empieza a notarse y cuánto dura?",
        "a": "Comienza entre el tercer y quinto día, alcanza su punto óptimo a los 14 días y se mantiene entre 4 y 6 meses."
      },
      {
        "q": "¿Qué sucede cuando pasa el efecto de la toxina?",
        "a": "El músculo recupera su movimiento gradualmente y la piel luce incluso mejor que antes por los meses en que no se plegó."
      }
    ],
    "href": "/servicios/toxina-botulinica",
    "imageSrc": "/images/servicios/toxina-botulinica.jpg",
    "beforeSrc": "/images/casos/toxina-botulinica-antes.jpg",
    "afterSrc": "/images/casos/toxina-botulinica-despues.jpg"
  },
  {
    "slug": "acido-hialuronico",
    "catalog": "facial",
    "name": "Ácido hialurónico",
    "focusTitle": "Soporte estructural, hidratación y proporciones sin excesos",
    "summary": "Repone soporte profundo y perfila labios, pómulos, ojeras, mentón o línea mandibular con geles biocompatibles de distinta densidad elegidos específicamente para cada plano facial.",
    "specs": [
      {
        "label": "Duración",
        "value": "30 a 50 min"
      },
      {
        "label": "Anestesia",
        "value": "Tópica + lidocaína integrada"
      },
      {
        "label": "Retorno habitual",
        "value": "Inmediato · 24 h"
      },
      {
        "label": "Atención en",
        "value": "Consultorio Cayma"
      }
    ],
    "baResults": [
      "Reposición de puntos de luz y soporte malar sin sobrevolumen",
      "Hidratación y perfilado labial proporcionado a tu rostro",
      "Proyección armónica de mentón y suavizado de ojeras hundidas"
    ],
    "candidates": [
      "Ojeras hundidas que proyectan sombra pese a haber descansado",
      "Labios deshidratados o con pérdida sutil de definición",
      "Falta de soporte en pómulos, mentón o ángulo mandibular",
      "Pacientes que valoran resultados elegantes e imperceptibles para terceros"
    ],
    "steps": [
      {
        "title": "Diseño de proporciones",
        "desc": "Definimos los puntos exactos donde pequeñas cantidades generan el mayor equilibrio."
      },
      {
        "title": "Aplicación con microcánula",
        "desc": "Técnica segura por planos anatómicos que minimiza hematomas y molestias."
      },
      {
        "title": "Integración tisular",
        "desc": "Control de seguimiento cuando el ácido hialurónico se ha integrado por completo."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Ligera inflamación inicial (especialmente en labios) totalmente esperable.",
        "care": "Evitar calor directo, bebidas muy calientes y presión sobre el área tratada."
      },
      {
        "phase": "Primera semana",
        "expect": "El gel cede el edema hídrico inicial y adopta una textura suave y natural.",
        "care": "Buena hidratación oral y protector solar diario."
      },
      {
        "phase": "Resultado final",
        "expect": "Integración completa a las 2 o 3 semanas con duración de 10 a 18 meses según la zona.",
        "care": "Mantenimiento conservador solo cuando el tejido lo requiera."
      }
    ],
    "faqs": [
      {
        "q": "¿Todos los ácidos hialurónicos son iguales?",
        "a": "No. Usamos densidades y reticulaciones específicas: geles suaves y elásticos para labios u ojeras, y geles estructurales firmes para mentón o pómulos."
      },
      {
        "q": "¿Existe riesgo de verme inflamada o sobrecorregida?",
        "a": "Trabajamos bajo la premisa de menos es más, prefiriendo construir soporte gradualmente antes que exceder la capacidad natural de tus tejidos."
      },
      {
        "q": "¿Es biocompatible con el organismo?",
        "a": "Sí, el ácido hialurónico está presente de forma natural en nuestra piel y se reabsorbe progresivamente con total seguridad."
      }
    ],
    "href": "/servicios/acido-hialuronico",
    "imageSrc": "/images/servicios/acido-hialuronico.jpg",
    "beforeSrc": "/images/casos/acido-hialuronico-antes.jpg",
    "afterSrc": "/images/casos/acido-hialuronico-despues.jpg"
  },
  {
    "slug": "bioestimulador-colageno",
    "catalog": "facial",
    "name": "Bioestimulador de colágeno",
    "focusTitle": "Firmeza y redensificación dérmica desde tu propia biología",
    "summary": "Activa a los fibroblastos de tu piel mediante hidroxiapatita de calcio o ácido poli-L-láctico para producir colágeno nuevo tipo I y III, mejorando tensión y calidad cutánea sin rellenar.",
    "specs": [
      {
        "label": "Duración",
        "value": "30 a 40 min"
      },
      {
        "label": "Anestesia",
        "value": "Local en puntos de entrada"
      },
      {
        "label": "Retorno habitual",
        "value": "Inmediato"
      },
      {
        "label": "Atención en",
        "value": "Consultorio Cayma"
      }
    ],
    "baResults": [
      "Piel más densa, elástica y luminosa de manera progresiva",
      "Efecto tensor natural sin añadir volumen artificial al rostro",
      "Excelente respuesta tanto en rostro como en la piel fina del cuello"
    ],
    "candidates": [
      "Flacidez cutánea incipiente o moderada a partir de los 30 años",
      "Piel adelgazada tras pérdida de peso o paso del tiempo",
      "Pacientes que desean rejuvenecer firmeza sin modificar sus volúmenes",
      "Complemento ideal antes o después de procedimientos quirúrgicos"
    ],
    "steps": [
      {
        "title": "Evaluación dérmica",
        "desc": "Elegimos el bioestimulador y la dilución exacta para rostro o cuello."
      },
      {
        "title": "Vectores con cánula",
        "desc": "Distribución subdérmica en abanico prácticamente indolora y sin marcas."
      },
      {
        "title": "Neocolagénesis",
        "desc": "Tu piel sintetiza nuevo colágeno durante las siguientes 4 a 12 semanas."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Mínima sensibilidad al tacto sin interrupción de tu agenda laboral.",
        "care": "Seguir las pautas de masaje suave solo si el tipo de bioestimulador lo indica."
      },
      {
        "phase": "Primera semana",
        "expect": "Aspecto completamente normal mientras inicia la respuesta celular interna.",
        "care": "Hidratación tópica, nutrición proteica adecuada y protector solar."
      },
      {
        "phase": "Resultado final",
        "expect": "Pico de firmeza y luminosidad a partir del segundo y tercer mes, durando más de 12 a 18 meses.",
        "care": "Sesión anual de estímulo para sostener tu reserva de colágeno."
      }
    ],
    "faqs": [
      {
        "q": "¿Cuál es la diferencia entre ácido hialurónico y bioestimulador?",
        "a": "El ácido hialurónico repone soporte o hidratación inmediata; el bioestimulador no busca dar volumen, sino hacer que tu propia piel fabrique colágeno nuevo y se tense."
      },
      {
        "q": "¿Cuándo veo los resultados del bioestimulador?",
        "a": "Es un proceso biológico gradual: notarás mejor textura desde la cuarta semana y el máximo tensado alrededor de los 90 días."
      },
      {
        "q": "¿Se puede aplicar en el cuello?",
        "a": "Sí, en hiperdilución específica es uno de los tratamientos más efectivos para mejorar la piel fina y arrugas horizontales del cuello."
      }
    ],
    "href": "/servicios/bioestimulador-colageno",
    "imageSrc": "/images/servicios/bioestimulador-colageno.jpg",
    "beforeSrc": "/images/casos/bioestimulador-colageno-antes.jpg",
    "afterSrc": "/images/casos/bioestimulador-colageno-despues.jpg"
  },
  {
    "slug": "tratamientos-de-piel",
    "catalog": "facial",
    "name": "Tratamientos de piel",
    "focusTitle": "Hidratación profunda, uniformidad cromática y textura saludable",
    "summary": "Protocolos médicos personalizados con skinboosters, polinucleótidos, exosomas y renovación controlada para devolver jugosidad, suavizar poros y unificar el tono bajo el clima seco de Arequipa.",
    "specs": [
      {
        "label": "Duración",
        "value": "30 a 45 min"
      },
      {
        "label": "Anestesia",
        "value": "Crema anestésica tópica"
      },
      {
        "label": "Retorno habitual",
        "value": "Inmediato · 24 h"
      },
      {
        "label": "Atención en",
        "value": "Consultorio Cayma"
      }
    ],
    "baResults": [
      "Hidratación intradérmica duradera frente a la radiación y sequedad",
      "Textura más lisa con atenuación de poros dilatados y líneas finas",
      "Luminosidad saludable y tono cutáneo más homogéneo"
    ],
    "candidates": [
      "Piel opaca, deshidratada o sensibilizada por el sol de altura",
      "Líneas finas periorales o perioculares incipientes",
      "Poros visibles y textura irregular en mejillas o frente",
      "Preparación cutánea previa a eventos especiales o cirugías faciales"
    ],
    "steps": [
      {
        "title": "Diagnóstico cutáneo",
        "desc": "Analizamos barrera epidérmica, fototipo, pigmentación y grado de deshidratación."
      },
      {
        "title": "Aplicación activa",
        "desc": "Microdepósitos intradérmicos o vehiculización de activos regeneradores certificados."
      },
      {
        "title": "Rutina domiciliaria",
        "desc": "Ajustamos tus dermocosméticos esenciales para prolongar el resultado en casa."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Leve enrojecimiento transitorio o diminutas pápulas de hidratación que ceden rápido.",
        "care": "No maquillarse las primeras 12 horas y usar reparador epidérmico."
      },
      {
        "phase": "Primera semana",
        "expect": "Piel notablemente más suave, elástica y luminosa al tacto.",
        "care": "Fotoprotección estricta FPS 50+ cada 3 a 4 horas."
      },
      {
        "phase": "Resultado final",
        "expect": "Calidad de piel renovada y resistente tras completar el protocolo personalizado.",
        "care": "Sesiones estacionales de mantenimiento."
      }
    ],
    "faqs": [
      {
        "q": "¿En qué supera a una limpieza facial cosmética convencional?",
        "a": "Actúa a nivel médico intradérmico con activos estériles como ácido hialurónico libre y biorregeneradores que las cremas superficiales no alcanzan."
      },
      {
        "q": "¿Se puede realizar durante todo el año en Arequipa?",
        "a": "Sí. Adaptamos el tipo de activo a la radiación solar local para tratar e hidratar con total seguridad en cualquier estación."
      },
      {
        "q": "¿Cuántas sesiones se recomiendan?",
        "a": "Suele indicarse un ciclo inicial de 2 a 3 sesiones separadas por 3 a 4 semanas según el estado inicial de tu piel."
      }
    ],
    "href": "/servicios/tratamientos-de-piel",
    "imageSrc": "/images/servicios/tratamientos-de-piel.jpg",
    "beforeSrc": "/images/casos/tratamientos-de-piel-antes.jpg",
    "afterSrc": "/images/casos/tratamientos-de-piel-despues.jpg"
  },
  {
    "slug": "retiro-de-cicatrices",
    "catalog": "facial",
    "name": "Retiro de cicatrices",
    "focusTitle": "Revisión quirúrgica y remodelación médica de cicatrices",
    "summary": "Mejora el relieve, ancho, tensión y coloración de cicatrices traumáticas, posquirúrgicas o secuelas de acné combinando plastia microquirúrgica, subcisión, enzimas y regeneradores dérmicos.",
    "specs": [
      {
        "label": "Duración",
        "value": "30 a 60 min"
      },
      {
        "label": "Anestesia",
        "value": "Local infiltrativa"
      },
      {
        "label": "Retorno habitual",
        "value": "24 h a 5 días"
      },
      {
        "label": "Atención en",
        "value": "Consultorio / Sala menor"
      }
    ],
    "baResults": [
      "Nivelación del relieve en cicatrices hundidas o hipertróficas",
      "Trazo más fino y reorientado hacia las líneas de menor tensión",
      "Integración progresiva de textura y tono con la piel vecina"
    ],
    "candidates": [
      "Cicatrices faciales visibles por accidentes o cortes antiguos",
      "Secuelas atróficas o adheridas derivadas de acné previo",
      "Cicatrices ensanchadas, retráctiles o sobreelevadas",
      "Comprensión de que el objetivo médico es atenuar y camuflar al máximo"
    ],
    "steps": [
      {
        "title": "Clasificación clínica",
        "desc": "Evaluamos profundidad, adherencia, antigüedad y tendencia cicatricial de tu piel."
      },
      {
        "title": "Técnica dirigida",
        "desc": "Revisión microquirúrgica por planos o liberación fibrótica con bioestimulación."
      },
      {
        "title": "Modulación guiada",
        "desc": "Acompañamiento con láminas de silicona, enzimas o control de pigmento."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Zona protegida con micropore médico o leve inflamación puntual.",
        "care": "Mantener el área limpia, seca y libre de tracción."
      },
      {
        "phase": "Primera semana",
        "expect": "Retiro de sutura fina si hubo plastia quirúrgica o resolución del eritema.",
        "care": "Inicio de gel o lámina de silicona médica según indicación."
      },
      {
        "phase": "Resultado final",
        "expect": "Maduración progresiva del nuevo tejido durante los siguientes 3 a 6 meses.",
        "care": "Bloqueo solar riguroso sobre el área para evitar hiperpigmentación."
      }
    ],
    "faqs": [
      {
        "q": "¿Una cicatriz puede borrarse al 100%?",
        "a": "Médicamente ninguna cicatriz desaparece por completo, pero sí logramos transformarla en una línea mucho más fina, plana y discreta a distancia social."
      },
      {
        "q": "¿Cuánto tiempo debe tener una cicatriz antes de revisarla?",
        "a": "Para revisión quirúrgica suele esperarse su maduración (6 a 12 meses), aunque en cicatrices recientes podemos modularla tempranamente de forma médica."
      },
      {
        "q": "¿También tratan secuelas hundidas de acné?",
        "a": "Sí, mediante subcisión de bridas fibrosas combinada con bioestimuladores que elevan gradualmente las depresiones."
      }
    ],
    "href": "/servicios/retiro-de-cicatrices",
    "imageSrc": "/images/servicios/retiro-de-cicatrices.jpg",
    "beforeSrc": "/images/casos/retiro-de-cicatrices-antes.jpg",
    "afterSrc": "/images/casos/retiro-de-cicatrices-despues.jpg"
  },
  {
    "slug": "liposuccion-360",
    "catalog": "corporal",
    "name": "Liposucción 360",
    "focusTitle": "Escultura integral de abdomen, cintura, flancos y espalda",
    "summary": "Remodela el contorno corporal en toda su circunferencia junto a nuestro equipo de cirugía plástica acreditado, logrando una cintura armónica y transiciones suaves desde cada ángulo.",
    "specs": [
      {
        "label": "Duración",
        "value": "2.5 a 4 horas"
      },
      {
        "label": "Anestesia",
        "value": "Regional epidural o general"
      },
      {
        "label": "Retorno habitual",
        "value": "10 a 14 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano acreditado"
      }
    ],
    "baResults": [
      "Definición integral en vista frontal, lateral y posterior",
      "Reducción armónica de flancos y pliegues dorsales",
      "Proporción cintura-cadera equilibrada sin irregularidades"
    ],
    "candidates": [
      "Depósitos de grasa localizada en abdomen, cintura y espalda resistentes al ejercicio",
      "Peso cercano al saludable con buen estado general y exámenes óptimos",
      "Adecuada calidad de piel para acompañar la retracción corporal",
      "Compromiso con el cuidado posoperatorio y hábitos saludables"
    ],
    "steps": [
      {
        "title": "Valoración integral",
        "desc": "Evaluación por especialista acreditado, riesgo quirúrgico y exámenes completos."
      },
      {
        "title": "Remodelación 360°",
        "desc": "Aspiración simétrica por planos anatómicos bajo monitoreo anestesiológico continuo."
      },
      {
        "title": "Programa posoperatorio",
        "desc": "Prenda compresiva anatómica y drenaje especializado para una recuperación segura."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Inflamación moderada, salida controlada de líquido residual y deambulación temprana asistida.",
        "care": "Caminatas breves cada 2 horas, hidratación y faja posquirúrgica."
      },
      {
        "phase": "Primera semana",
        "expect": "Disminución progresiva de las molestias e inicio de terapias posoperatorias.",
        "care": "Asistir a controles médicos y evitar permanecer sentado por periodos largos."
      },
      {
        "phase": "Resultado final",
        "expect": "Silueta desinflamada al mes y definición definitiva entre el tercer y sexto mes.",
        "care": "Uso escalonado de faja y retorno gradual a la actividad deportiva."
      }
    ],
    "faqs": [
      {
        "q": "¿La liposucción 360 es un método para bajar de peso?",
        "a": "No. Es una cirugía de contorno corporal diseñada para moldear acúmulos grasos localizados en pacientes con peso estable y saludable."
      },
      {
        "q": "¿Quién realiza los procedimientos corporales en Clínica Multiestética?",
        "a": "Son realizados en quirófano acreditado junto a especialistas en cirugía plástica colegiados bajo estrictos estándares de seguridad."
      },
      {
        "q": "¿Cuándo puedo retomar el gimnasio?",
        "a": "Caminatas suaves desde los primeros días, cardio ligero a las 3 a 4 semanas y entrenamiento de fuerza progresivo a partir de la sexta semana."
      }
    ],
    "href": "/servicios/liposuccion-360",
    "imageSrc": "/images/servicios/liposuccion-360.jpg",
    "beforeSrc": "/images/casos/liposuccion-360-antes.jpg",
    "afterSrc": "/images/casos/liposuccion-360-despues.jpg"
  },
  {
    "slug": "lipotransferencia",
    "catalog": "corporal",
    "name": "Lipotransferencia",
    "focusTitle": "Volumen y proyección natural con tejido adiposo propio",
    "summary": "Purifica el tejido graso obtenido durante el moldeamiento corporal para infiltrarlo estratégicamente en glúteos o depresiones laterales de cadera con acabado suave y 100% autólogo.",
    "specs": [
      {
        "label": "Duración",
        "value": "3 a 4 horas"
      },
      {
        "label": "Anestesia",
        "value": "Epidural + sedación o general"
      },
      {
        "label": "Retorno habitual",
        "value": "12 a 15 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano acreditado"
      }
    ],
    "baResults": [
      "Proyección glútea redondeada y acorde a tu estructura corporal",
      "Corrección de depresiones laterales (hip dips) en caderas",
      "Doble beneficio al estilizar cintura y armonizar volumen con tejido propio"
    ],
    "candidates": [
      "Deseo de realzar proyección o forma glútea sin utilizar implantes sintéticos",
      "Disponibilidad suficiente de grasa donante en cintura, abdomen o espalda",
      "Depresiones laterales de cadera que interrumpen la silueta femenina",
      "Estado de salud óptimo verificado en chequeo preoperatorio"
    ],
    "steps": [
      {
        "title": "Obtención delicada",
        "desc": "Cosecha cuidadosa de células adiposas viables durante el contorno corporal."
      },
      {
        "title": "Decantación estéril",
        "desc": "Purificación en circuito cerrado conservando únicamente tejido graso de alta calidad."
      },
      {
        "title": "Injerto seguro",
        "desc": "Infiltración estrictamente en plano subcutáneo seguro para óptima integración."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Sensación de presión moderada y cuidado postural para no comprimir el injerto.",
        "care": "Dormir boca abajo o de costado y utilizar cojín especial al sentarse."
      },
      {
        "phase": "Primera semana",
        "expect": "Adaptación progresiva del tejido injertado con prenda especial sin compresión glútea.",
        "care": "Evitar presión directa prolongada sobre los glúteos durante las primeras 3 semanas."
      },
      {
        "phase": "Resultado final",
        "expect": "El porcentaje de grasa integrada se estabiliza de forma permanente a partir del tercer mes.",
        "care": "Mantener nutrición equilibrada para preservar la vitalidad del injerto."
      }
    ],
    "faqs": [
      {
        "q": "¿Se reabsorbe parte de la grasa transferida?",
        "a": "Fisiológicamente entre un 20% y 30% se reabsorbe en las primeras semanas; la grasa que prende tras el tercer mes permanece de forma definitiva."
      },
      {
        "q": "¿Cómo se protege la seguridad en esta cirugía?",
        "a": "Aplicando protocolos internacionales estrictos de infiltración únicamente en el plano subcutáneo superficial con cánulas romas."
      },
      {
        "q": "¿Puedo sentarme normalmente después de la cirugía?",
        "a": "Durante las primeras 3 semanas se indica usar un cojín ergonómico bajo los muslos para no apoyar peso directo sobre la zona transferida."
      }
    ],
    "href": "/servicios/lipotransferencia",
    "imageSrc": "/images/servicios/lipotransferencia.jpg",
    "beforeSrc": "/images/casos/lipotransferencia-antes.jpg",
    "afterSrc": "/images/casos/lipotransferencia-despues.jpg"
  },
  {
    "slug": "implantes-de-mamas",
    "catalog": "corporal",
    "name": "Implantes de mamas",
    "focusTitle": "Armonía mamaria planificada según tu complexión torácica",
    "summary": "Realza el volumen, proyección y simetría del busto mediante prótesis de gel cohesivo de última generación seleccionadas a medida del ancho de tu tórax y tus expectativas naturales.",
    "specs": [
      {
        "label": "Duración",
        "value": "1.5 a 2.5 horas"
      },
      {
        "label": "Anestesia",
        "value": "General controlada"
      },
      {
        "label": "Retorno habitual",
        "value": "7 a 10 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano acreditado"
      }
    ],
    "baResults": [
      "Escote armónico y polo superior natural sin apariencia artificial",
      "Corrección de pérdida de volumen poslactancia o asimetrías leves",
      "Incisión reducida y discreta en surco submamario o periareolar"
    ],
    "candidates": [
      "Hipoplasia mamaria constitucional o deseo de mayor proporción corporal",
      "Pérdida de plenitud mamaria tras embarazos o cambios de peso",
      "Asimetría de volumen entre ambas mamas",
      "Mayoría de edad con desarrollo mamario completo y chequeo ecográfico previo"
    ],
    "steps": [
      {
        "title": "Biodimesión torácica",
        "desc": "Medimos base mamaria, elasticidad de piel y probamos volúmenes proporcionales."
      },
      {
        "title": "Bolsillo atraumático",
        "desc": "Colocación precisa con técnica de no contacto e implantes con garantía certificada."
      },
      {
        "title": "Recuperación guiada",
        "desc": "Sostén posquirúrgico anatómico y controles cercanos de evolución."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Sensación de presión pectoral manejable con analgesia programada.",
        "care": "No levantar peso ni elevar los codos por encima de los hombros."
      },
      {
        "phase": "Primera semana",
        "expect": "Movilidad cotidiana cómoda para tareas ligeras y trabajo de escritorio.",
        "care": "Uso permanente del brasier posoperatorio y dormir boca arriba."
      },
      {
        "phase": "Resultado final",
        "expect": "Descenso y suavizado natural del implante (settling) completo entre el mes 3 y 6.",
        "care": "Controles ecográficos preventivos habituales."
      }
    ],
    "faqs": [
      {
        "q": "¿Cómo elegimos el tamaño ideal del implante?",
        "a": "Priorizamos las medidas anatómicas de tu espalda y base mamaria junto con pruebas de perfil para lograr un resultado elegante y cómodo a largo plazo."
      },
      {
        "q": "¿Los implantes interfieren con una futura lactancia?",
        "a": "Con las vías de abordaje y planos habituales se preserva la glándula mamaria sin comprometer la lactancia en la gran mayoría de pacientes."
      },
      {
        "q": "¿Qué respaldo tienen las prótesis utilizadas?",
        "a": "Empleamos únicamente marcas líderes internacionales con aprobación sanitaria, gel altamente cohesivo y tarjeta de trazabilidad para la paciente."
      }
    ],
    "href": "/servicios/implantes-de-mamas",
    "imageSrc": "/images/servicios/implantes-de-mamas.jpg",
    "beforeSrc": "/images/casos/implantes-de-mamas-antes.jpg",
    "afterSrc": "/images/casos/implantes-de-mamas-despues.jpg"
  },
  {
    "slug": "ginecomastia",
    "catalog": "corporal",
    "name": "Ginecomastia",
    "focusTitle": "Definición firme y plana del contorno pectoral masculino",
    "summary": "Corrige el aumento benigno de tejido glandular, graso o mixto en el tórax masculino para devolver un pectoral plano, masculino y proporcionado con cicatrices mínimas.",
    "specs": [
      {
        "label": "Duración",
        "value": "1.5 a 2 horas"
      },
      {
        "label": "Anestesia",
        "value": "Local + sedación o general"
      },
      {
        "label": "Retorno habitual",
        "value": "5 a 7 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano acreditado"
      }
    ],
    "baResults": [
      "Tórax masculino plano y firme al vestir prendas ajustadas o deportivas",
      "Transición uniforme sin hundimientos alrededor de la areola",
      "Acceso discreto oculto en el borde inferior areolar"
    ],
    "candidates": [
      "Proyección glandular o adiposa persistente en la región pectoral masculina",
      "Incomodidad al usar polos ligeros o realizar actividades deportivas",
      "Descarte previo de causas hormonales transitorias mediante evaluación médica",
      "Buena retracción cutánea en el área torácica"
    ],
    "steps": [
      {
        "title": "Diagnóstico ecográfico",
        "desc": "Determinamos la proporción exacta de glándula firme frente a tejido adiposo."
      },
      {
        "title": "Técnica combinada",
        "desc": "Aspiración del contorno pectoral más resección selectiva del botón glandular retroareolar."
      },
      {
        "title": "Compresión torácica",
        "desc": "Chaleco discreto debajo de la ropa para asegurar una adhesión plana de la piel."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Inflamación leve a moderada en el pecho con alta el mismo día.",
        "care": "Uso continuo del chaleco compresivo y evitar cargar peso con los brazos."
      },
      {
        "phase": "Primera semana",
        "expect": "Retorno cómodo a estudios o trabajo de oficina sin dolor significativo.",
        "care": "Mantener compresión torácica y evitar ejercicio de tren superior."
      },
      {
        "phase": "Resultado final",
        "expect": "Contorno pectoral firme, simétrico y adherido entre el segundo y tercer mes.",
        "care": "Retorno progresivo al entrenamiento de pecho tras la sexta semana."
      }
    ],
    "faqs": [
      {
        "q": "¿Por qué el ejercicio no elimina la ginecomastia verdadera?",
        "a": "Porque el tejido glandular mamario denso no se consume con dieta ni pesas; requiere extracción selectiva para aplanar la proyección retroareolar."
      },
      {
        "q": "¿La cicatriz en el pecho es notoria?",
        "a": "Es mínima y se sitúa exactamente en el cambio de color del borde inferior de la areola, volviéndose casi imperceptible al cicatrizar."
      },
      {
        "q": "¿Puede volver a aparecer el tejido retirado?",
        "a": "Manteniendo un peso estable y sin uso de sustancias hormonales externas, el resultado sobre la glándula tratada es definitivo."
      }
    ],
    "href": "/servicios/ginecomastia",
    "imageSrc": "/images/servicios/ginecomastia.jpg",
    "beforeSrc": "/images/casos/ginecomastia-antes.jpg",
    "afterSrc": "/images/casos/ginecomastia-despues.jpg"
  },
  {
    "slug": "abdominoplastia",
    "catalog": "corporal",
    "name": "Abdominoplastia",
    "focusTitle": "Restauración de la pared abdominal y firmeza de la cintura",
    "summary": "Retira el exceso de piel y estrías del abdomen inferior mientras repara la separación de los músculos rectos abdominales (diástasis), devolviendo un abdomen firme y cintura definida.",
    "specs": [
      {
        "label": "Duración",
        "value": "3 a 4 horas"
      },
      {
        "label": "Anestesia",
        "value": "Epidural + sedación o general"
      },
      {
        "label": "Retorno habitual",
        "value": "14 a 21 días"
      },
      {
        "label": "Atención en",
        "value": "Quirófano acreditado"
      }
    ],
    "baResults": [
      "Abdomen plano y firme mediante plicatura de la diástasis muscular",
      "Eliminación del faldón cutáneo y flacidez posparto o pospérdida de peso",
      "Ombligo remodelado con aspecto natural y línea baja oculta bajo la ropa interior"
    ],
    "candidates": [
      "Flacidez cutánea abdominal tras embarazos o descensos importantes de peso",
      "Separación muscular (diástasis) que abomba el abdomen pese a estar delgada",
      "Pacientes con peso estable y maternidad ya completada idealmente",
      "Evaluación preoperatoria integral aprobada por anestesiología y cirugía plástica"
    ],
    "steps": [
      {
        "title": "Planificación quirúrgica",
        "desc": "Diseño de la línea baja ocultable y valoración del grado de diástasis muscular."
      },
      {
        "title": "Reparación anatómica",
        "desc": "Refuerzo del corsé muscular interno, retiro de piel excedente y transposición umbilical natural."
      },
      {
        "title": "Cuidado supervisado",
        "desc": "Hospitalización breve de observación, faja anatómica y controles periódicos."
      }
    ],
    "recovery": [
      {
        "phase": "Primeras 48 h",
        "expect": "Caminata asistida con ligera flexión del tronco para quitar tensión a la sutura.",
        "care": "Reposo con rodillas semiflexionadas, hidratación y medicación pautada."
      },
      {
        "phase": "Primera semana",
        "expect": "Postura progresivamente más erguida y control cercano de drenajes o curaciones.",
        "care": "Caminatas cortas dentro de casa y uso constante de faja médica."
      },
      {
        "phase": "Resultado final",
        "expect": "Pared abdominal firme, cintura entallada y maduración gradual de la línea baja.",
        "care": "Cuidado dermatológico de la cicatriz y retorno guiado al ejercicio core."
      }
    ],
    "faqs": [
      {
        "q": "¿Dónde queda ubicada la cicatriz de la abdominoplastia?",
        "a": "Se planifica en posición suprapúbica baja de modo que quede completamente cubierta por la ropa interior o el traje de baño."
      },
      {
        "q": "¿Cuál es la diferencia frente a una liposucción sola?",
        "a": "La liposucción retira grasa pero no elimina piel sobrante ni une músculos separados; la abdominoplastia restaura tanto la piel como la firmeza muscular."
      },
      {
        "q": "¿Cuándo se recomienda operarse después de un embarazo?",
        "a": "Lo ideal es esperar al menos 6 meses después de finalizar la lactancia, cuando el peso y los tejidos hormonales ya se han estabilizado."
      }
    ],
    "href": "/servicios/abdominoplastia",
    "imageSrc": "/images/servicios/abdominoplastia.jpg",
    "beforeSrc": "/images/casos/abdominoplastia-antes.jpg",
    "afterSrc": "/images/casos/abdominoplastia-despues.jpg"
  }
];

export const FACIAL_SERVICES_LIST: readonly ServiceDetailItem[] =
  SERVICES_CATALOG_ITEMS.filter((item) => item.catalog === "facial");

export const CORPORAL_SERVICES_LIST: readonly ServiceDetailItem[] =
  SERVICES_CATALOG_ITEMS.filter((item) => item.catalog === "corporal");

export const ALL_SERVICE_SLUGS: readonly string[] = SERVICES_CATALOG_ITEMS.map(
  (item) => item.slug
);

export function getServicesByCatalog(
  catalogId: ServiceCatalogId
): readonly ServiceDetailItem[] {
  return catalogId === "corporal"
    ? CORPORAL_SERVICES_LIST
    : FACIAL_SERVICES_LIST;
}

export function getServiceBySlug(slug: string): ServiceDetailItem | undefined {
  return SERVICES_CATALOG_ITEMS.find((item) => item.slug === slug);
}

export function getRelatedServices(
  slug: string,
  limit = 3
): readonly ServiceDetailItem[] {
  const current = getServiceBySlug(slug);
  if (!current) return FACIAL_SERVICES_LIST.slice(0, limit);
  return SERVICES_CATALOG_ITEMS.filter(
    (item) => item.catalog === current.catalog && item.slug !== current.slug
  ).slice(0, limit);
}

export function getServiceHrefByName(name: string): string {
  const normalized = name.trim().toLowerCase();
  const match = SERVICES_CATALOG_ITEMS.find(
    (item) => item.name.trim().toLowerCase() === normalized
  );
  if (match) return match.href;
  if (normalized.includes("lipopapada")) {
    return "/servicios/lipopapada-marcacion-mandibular";
  }
  return SERVICE_CATALOGS.facial.href;
}
