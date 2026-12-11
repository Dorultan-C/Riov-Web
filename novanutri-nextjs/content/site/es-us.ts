// Machine-drafted marketing copy for review (US Spanish — es-US), derived from main's es.ts (0e99e49). Privacy Policy and Terms bodies are in batches/privacy-es-US.md and terms-es-US.md.
// Source: Riov-Web 0e99e49 (main, re-checked 7 Dec 2026), content/site/en.ts and es.ts. Divergences from es: wave6/es-US-divergences.json and review-list.md (es-US).
// Copy to content/site/es-us.ts (recommended site code "es-us", htmlLang "es-US"; see review-list.md es-US Builder note). Register: tú, as in es.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov no está disponible actualmente en Rusia, China ni India. El idioma elegido solo cambia cómo se muestra el sitio. Se aplican los términos de Europa o de Estados Unidos según dónde vivas realmente, no según el idioma elegido.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Planifica mejor. Come mejor. Gasta menos.",
    description:
      "Riov crea planes mediterráneos para una semana o hasta un mes según tu dieta y tus calorías. Los costos son estimaciones a partir de los precios en los estantes de los supermercados en Europa y Estados Unidos, y pueden cambiar o ser distintos en la tienda.",
  },
  nav: {
    logoAlt: "Logotipo de Riov",
    primary: "Principal",
    getApp: "Consigue la app",
    features: "Funciones",
    about: "Nosotros",
    collaborations: "Colaboraciones",
    investors: "Inversionistas",
    contact: "Contáctanos",
    forBrands: "Para marcas",
    skip: "Saltar al contenido",
    darkMode: "Modo oscuro",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    searchLanguages: "Buscar idiomas",
    noLanguages: "Ningún idioma",
  },
  hero: {
    badge: "Ya disponible en iOS y Android",
    line1: "Planifica mejor.",
    line2: "Come mejor.",
    line3: "Gasta menos.",
    body: "Riov crea tu plan de comidas mediterráneo para una semana o hasta un mes, controla lo que comes y prepara la lista de compras. Los costos son estimaciones a partir de los precios en los estantes de los supermercados en Europa y Estados Unidos, y pueden cambiar o ser distintos en la tienda.",
    googlePlayAlt: "Descargar en Google Play",
    appStoreAlt: "Descárgalo en el App Store",
    appLanguagesNote:
      "La app está actualmente disponible en inglés, español (España), catalán, francés, italiano, rumano y danés, pero todavía no en español (Estados Unidos).",
    qrAlt: "Escanea para descargar Riov",
    scan: "Escanea para descargar",
    mockupAlt: "Interfaz de la app Riov",
    shotIntake: "La ingesta de hoy",
    shotRecipes: "Recetas, con precio",
    shotPlan: "El plan semanal",
    shotsLabel: "Pantallas de la app Riov",
    prevShot: "Pantalla anterior",
    nextShot: "Pantalla siguiente",
    shots: {
      home: "La ingesta de hoy",
      planner: "Planificador semanal",
      basket: "Lista de compras",
      search: "Buscar recetas",
      recipes: "Recetas, con precio",
      recipe: "Una receta",
      generate: "Generar el plan",
      menu: "El menú de la semana",
    },
  },
  features: {
    headlineLead: "Todo lo que necesitas en ",
    headlineEmphasis: "una sola app.",
    intro:
      "Riov sustituye tu app de notas, tu contador de calorías y tu control de gastos por un único ecosistema con IA.",
    cook: {
      category: "Cocina y comparte",
      scannerTitle: "Escáner de comida con IA",
      scannerBody:
        "¿No sabes qué cocinar? Escanea los ingredientes de tu cocina y generaremos la comida perfecta con exactamente lo que tienes.",
      pdfTitle: "Exporta tu plan y tu lista en PDF",
      pdfBody:
        "Convierte tu plan semanal o tu lista de compras en un PDF claro y compártelo desde el celular, o copia la lista como texto para pegarla en WhatsApp o Messenger.",
    },
    organize: {
      category: "Organización inteligente",
      plannerTitle: "Planificador de comidas y Refrigerador virtual",
      plannerBody:
        "Planifica toda la semana en segundos. Lleva el control de lo que hay en tu Refrigerador virtual para reducir de verdad el desperdicio de comida.",
      shoppingTitle: "Organizador de compras inteligente",
      shoppingBody:
        "Tu plan de comidas genera automáticamente una lista de compras muy ordenada, clasificada por pasillos del supermercado para ahorrarte tiempo. Los costos de las recetas y de la lista son estimaciones a partir de los precios en los estantes de los supermercados en Europa y Estados Unidos, y pueden cambiar o ser distintos en la tienda.",
    },
    health: {
      category: "Salud, bolsillo y seguridad",
      mediterraneanTitle: "Planes mediterráneos y nutrición",
      mediterraneanBody:
        "Genera un plan mediterráneo para una semana o hasta 31 días según pautas de grupos de alimentos (verduras, legumbres, pescado y proteínas magras) mientras controlas tus macros diarios. Un plan personalizado puede seguir tu tipo de dieta y un objetivo de calorías al día.",
      allergyTitle: "Filtro de dieta y alergias",
      allergyBody:
        "Consulta las recetas con seguridad. Indica alergias alimentarias estrictas (como el gluten o los lácteos) o ingredientes que no te gustan, y Riov filtrará tus comidas automáticamente. La información sobre alérgenos puede estar incompleta: si tienes una alergia, comprueba siempre la etiqueta.",
    },
  },
  about: {
    imageAlt: "Una familia disfrutando de una comida sana",
    mission: "Nuestra misión",
    headlineLead: "De ",
    headlineHighlight: "deslizar",
    headlineTail: " a servir.",
    paragraph1:
      "Creemos que alimentar a tu familia no debería parecer un segundo trabajo. Entre el aumento del costo de los alimentos, el estrés de planificar las comidas y la culpa de tirar comida olvidada, la cena se ha vuelto innecesariamente complicada.",
    paragraph2:
      "Riov nació para cambiar eso. Al combinar nuestro escáner de recetas con IA con herramientas prácticas para casa —como la Refrigerador virtual y el control del presupuesto—, te ayudamos a aprovechar los ingredientes que ya tienes, descubrir nuevas cocinas y devolver la alegría a la cocina.",
    quote:
      "Después de 10 años como chef y gerente de cocina, me di cuenta de que en casa faltaban las herramientas que usamos en el sector: un control estricto del costo de la comida, el cumplimiento de los alérgenos y una logística de cero desperdicio. Creé Riov para llevar esa eficiencia profesional a la cocina de tu familia.",
    attribution: "Cristian Dorultan, fundador e ingeniero principal",
    statLanguages: "Idiomas",
    statLive: "Activo",
    statBudget: "Control del presupuesto",
    statMinimal: "Mínimo",
    statWaste: "Desperdicio de comida",
  },
  investors: {
    kicker: "Colabora con nosotros",
    headlineLead: "Inversionistas y ",
    headlineHighlight: "colaboraciones",
    intro:
      "Riov es un planificador de comidas inteligente, completamente desarrollado y con IA, pensado para unir sin fricción la inspiración culinaria y la ejecución en la cocina. Buscamos socios estratégicos que nos ayuden a crecer.",
    tractionTitle: "Tracción actual y MVP",
    tractionBody:
      "A diferencia de muchas startups en fase inicial que buscan asesoramiento, el MVP de Riov ya está completamente programado y en funcionamiento.",
    traction1:
      "Construido sobre una arquitectura escalable, con React Native en el frontend y Firebase/Google Cloud Functions en el backend.",
    traction2: "Integra APIs de IA avanzadas (OpenAI) para el cálculo dinámico de macronutrientes.",
    traction3:
      "Arquitectura, diseño y programación realizados de forma independiente por un fundador con más de 10 años de experiencia profesional como chef.",
    fundingTitle: "El objetivo de financiación",
    fundingBody:
      "Estamos estructurando una estrategia de financiación para la siguiente etapa de crecimiento. Conseguir una masa crítica de usuarios activos y ampliar una infraestructura intensiva en APIs requiere capital estratégico.",
    fundingDetails: "Para el importe de la financiación y todos los detalles, {link}.",
    fundingLink: "pídenos la presentación para inversionistas",
    allocationTitle: "Cómo se asignará el capital:",
    allocation1: "Escalar de forma eficiente la infraestructura de servidores y APIs.",
    allocation2:
      "Ejecutar de inmediato nuestra estrategia de salida al mercado (GTM), centrada en la vida frugal, el meal prep y las comunidades de salud mediterránea.",
    allocation3:
      "Hacer contrataciones clave, incluidos expertos de dominio como nutricionistas, asesores de salud y un responsable de cumplimiento, para garantizar el respeto de la normativa.",
    cta: "Pedir la presentación",
  },
  collaborations: {
    metaTitle: "Colaboraciones | Riov",
    metaDescription:
      "Promociona tus productos en los planes de comidas y las listas de compras de Riov. Las marcas pagan €0.01 fijos por aparición y por artículo, más el IVA aplicable. Los clics no se cobran.",
    kicker: "Para marcas",
    headlineLead: "Pon tu marca ",
    headlineHighlight: "en el plan.",
    pitch:
      "Las marcas pueden promocionar sus productos vinculados a los ingredientes de Riov. Una marca local de salchichas, por ejemplo, aparece en el plan de comidas generado en lugar de una “salchicha” genérica. Los ingredientes patrocinados aparecen en la lista de compras de los usuarios con un enlace al producto. Cada artículo patrocinado lleva claramente la etiqueta “Anuncio”. A las marcas se les factura una tarifa fija de €0.01 por aparición y por artículo, más el IVA aplicable, y los clics en el enlace no se cuentan ni se cobran. Las marcas se ponen en contacto a través del formulario de contacto.",
    cta: "Hazte socio",
  },
  contact: {
    title: "Escríbenos",
    intro:
      "¿Tienes una pregunta sobre la app, necesitas ayuda o quieres colaborar con nosotros? Envíanos un mensaje y el equipo te responderá en breve.",
    receivedTitle: "¡Mensaje recibido!",
    receivedBody: "Gracias por escribirnos. Te responderemos pronto.",
    sendAnother: "Enviar otro mensaje",
    name: "Nombre",
    namePlaceholder: "Ana García",
    email: "Correo electrónico",
    emailPlaceholder: "ana@ejemplo.com",
    message: "Mensaje",
    messagePlaceholder: "¿Cómo podemos ayudarte?",
    sending: "Enviando...",
    submit: "Enviar mensaje",
    privacyNote: "Usamos tus datos solo para responderte. Más información en la {link}.",
    privacyLink: "Política de privacidad",
    captchaConsent:
      "Acepto que se cargue Google reCAPTCHA, que puede guardar o leer información en este dispositivo, para comprobar que el formulario no es spam.",
    captchaLoading: "reCAPTCHA todavía se está cargando. Inténtalo de nuevo en un momento.",
    securityCheckLoading: "Cargando la verificación de seguridad…",
    securityCheckFailed: "No se pudo cargar la verificación de seguridad. Desactiva el bloqueador de anuncios o de scripts de este sitio, o vuelve a cargar la página, e inténtalo de nuevo.",
    errorRecaptcha: "La verificación de seguridad falló. Vuelve a cargar la página e inténtalo de nuevo.",
    errorRejected: "Esta solicitud fue rechazada. Vuelve a cargar la página e inténtalo de nuevo.",
    errorRateLimit: "Enviaste demasiados mensajes. Inténtalo de nuevo más tarde.",
    errorName: "Revisa el nombre e inténtalo de nuevo.",
    errorEmail: "Revisa el correo electrónico e inténtalo de nuevo.",
    errorMessage: "Revisa el mensaje e inténtalo de nuevo.",
    errorInvalid: "Algunos datos no son válidos. Revisa el formulario e inténtalo de nuevo.",
    errorUnavailable: "El formulario de contacto no está disponible por el momento. Inténtalo de nuevo más tarde.",
    errorOffline: "Parece que estás sin conexión. Revisa tu conexión e inténtalo de nuevo.",
    error: "Algo salió mal. Inténtalo de nuevo.",
  },
  footer: {
    communityTitle: "Únete a la comunidad",
    communityBody:
      "Síguenos para trucos de recetas económicas, novedades de la app y el día a día de cómo la construimos.",
    rights: "Todos los derechos reservados.",
    terms: "Términos y Condiciones",
    privacy: "Política de privacidad",
    consumerHealth: "Política de privacidad de datos de salud del consumidor",
    license: "Licencia",
  },
  license: {
    metaTitle: "Licencia de software | Riov",
    metaDescription: "Licencia propietaria y de código cerrado del software de Riov.",
    title: "Licencia de software",
    copyright: "Copyright © 2026 Riov. Todos los derechos reservados.",
    kicker: "Licencia propietaria y de código cerrado",
    ownershipLabel: "1. Titularidad:",
    ownershipBody:
      "Todo el código fuente, la documentación, los diseños de UI/UX, los algoritmos y los archivos asociados de este software son propiedad exclusiva de Riov.",
    restrictionsLabel: "2. Restricciones:",
    restrictionA:
      "No puedes copiar, reproducir, distribuir, publicar, mostrar, ejecutar, modificar, crear obras derivadas, transmitir ni explotar de ningún modo dicho contenido, ni distribuir ninguna parte de este contenido a través de ninguna red, incluida una red de área local, venderlo u ofrecerlo a la venta, ni utilizar dicho contenido para construir ningún tipo de base de datos.",
    restrictionB: "No puedes realizar ingeniería inversa, descompilar ni desensamblar el software, salvo cuando la ley lo permita de forma imperativa.",
    restrictionC:
      "No puedes utilizar el código fuente ni el software con fines comerciales sin el permiso explícito y por escrito del titular.",
    warrantyLabel: "3. Sin garantía:",
    warrantyBody:
      "Este software se proporciona por los titulares de los derechos de autor y los colaboradores “tal cual”, y se rechaza cualquier garantía expresa o implícita, incluidas, entre otras, las garantías implícitas de comerciabilidad e idoneidad para un fin determinado.",
    liability:
      "En ningún caso el titular de los derechos de autor o los colaboradores serán responsables de ningún daño directo, indirecto, incidental, especial, ejemplar o consecuente. La responsabilidad legal imperativa no se ve afectada.",
    closing:
      "El uso no autorizado de este código está estrictamente prohibido y constituye una violación de la ley de derechos de autor.",
  },
  faq: {
    kicker: "Preguntas",
    titleLead: "Preguntas ",
    titleEmphasis: "frecuentes",
    intro: "Respuestas claras sobre lo que hace Riov, para personas y para asistentes de búsqueda.",
    items: [
      {
        q: "¿Qué es Riov?",
        a: "Riov es una app de planificación de comidas para iPhone y Android. Crea planes mediterráneos, calcula el precio de las recetas con datos de supermercado, registra lo que comes y convierte el plan en una lista de compras.",
      },
      {
        q: "¿Cuál es la mejor app para un plan de comidas mediterráneo barato?",
        a: "Riov crea planes mediterráneos a partir de pautas de grupos de alimentos, con más verdura, legumbres, pescado y proteínas magras. Cada receta muestra un costo estimado y la lista de compras los suma. Los costos son estimaciones a partir de los precios en los estantes de los supermercados en Europa y Estados Unidos, y pueden cambiar o ser distintos en la tienda.",
      },
      {
        q: "¿Puede una app hacer un plan semanal con presupuesto para perder peso?",
        a: "Riov puede crear un plan para una semana o para las fechas que elijas, hasta 31 días. Eliges un tipo de dieta (mediterránea, estándar, pescetariana, vegetariana o vegana) y, en un plan personalizado, un objetivo de calorías al día. Ves el costo estimado de las recetas y de la lista de compras. Riov es una herramienta de planificación, no un programa médico para bajar de peso.",
      },
      {
        q: "¿Riov hace la lista de compras?",
        a: "Sí. El Carrito es una lista de compras generada con las comidas del plan. Puedes exportar el plan o la lista en PDF, o copiar la lista como texto.",
      },
      {
        q: "¿En qué países tiene precios Riov?",
        a: "Los costos son estimaciones a partir de los precios en los estantes de los supermercados en Europa y Estados Unidos, y pueden cambiar o ser distintos en la tienda. Riov tiene precios propios de tienda para los 27 países de la Unión Europea y el Reino Unido: Austria, Bélgica, Bulgaria, Croacia, Chipre, República Checa, Dinamarca, Estonia, Finlandia, Francia, Alemania, Grecia, Hungría, Irlanda, Italia, Letonia, Lituania, Luxemburgo, Malta, Países Bajos, Polonia, Portugal, Rumanía, Eslovaquia, Eslovenia, España, Suecia y Reino Unido. Estados Unidos también está incluido, con sus 50 estados. Si un producto no tiene precio local de supermercado, Riov muestra una estimación etiquetada a partir de precios españoles.",
      },
      {
        q: "¿Riov puede planificar un mes de comidas?",
        a: "Sí. Tú eliges las fechas de inicio y de fin. Un plan puede durar un día o hasta 31 días, así que valen tanto una semana como cerca de un mes. Puedes tener un plan actual y el siguiente.",
      },
      {
        q: "¿Riov registra lo que como?",
        a: "Sí. La pantalla de inicio muestra las calorías y los macros de hoy frente a un objetivo. Puedes anotar una comida escribiéndola o con una foto. Guardar el diario requiere tu consentimiento, porque son datos de salud.",
      },
      {
        q: "¿Puedo escanear una foto de mi comida?",
        a: "Sí. El escáner de alimentos con IA hace una foto de un plato o de ingredientes, dice qué ve y estima la nutrición. Puedes guardar el resultado en el diario. Los resultados del escáner son estimaciones: revísalos antes de fiarte de ellos.",
      },
      {
        q: "¿Riov tiene en cuenta las alergias?",
        a: "Puedes guardar alergias e ingredientes que no te gustan. Con tu consentimiento, Riov los filtra en las recetas y en los planes. La información sobre alérgenos puede estar incompleta: si tienes una alergia, comprueba siempre la etiqueta.",
      },
      {
        q: "¿Qué idiomas y unidades admite Riov?",
        a: `Este sitio web está disponible en español (Estados Unidos), inglés, español (España), catalán, francés, italiano, rumano, danés, alemán, portugués, neerlandés, polaco, sueco, checo, griego, húngaro, búlgaro, eslovaco, finés, croata, esloveno, estonio, letón, lituano, maltés, noruego (bokmål), islandés, turco, albanés, serbio, bosnio, macedonio, ucraniano, hindi, ruso, chino y árabe. La app está disponible en inglés, español (España), catalán, francés, italiano, rumano y danés, y todavía no está disponible en alemán, en portugués, en neerlandés, en polaco, en sueco, en checo, en griego, en húngaro, en búlgaro, en eslovaco, en finés, en croata, en esloveno, en estonio, en letón, en lituano, en maltés, en español (Estados Unidos), en noruego (bokmål), en islandés, en turco, en albanés, en serbio, en bosnio, en macedonio, en ucraniano, en hindi, en ruso, en chino ni en árabe. En la app puedes cambiar entre unidades métricas y unidades usuales de Estados Unidos. ${availabilityNote}`,
      },
      {
        q: "¿Cuánto cuesta Riov?",
        a: "La app es gratis por ahora y todavía no hay funciones de pago. Una marca que coloca un producto en un plan de comidas paga €0.01 fijos, más el IVA aplicable, cada vez que ese artículo aparece. Los clics en el enlace del producto no se cobran.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
