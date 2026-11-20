import type { Translations } from "./types";

// Español (Argentina) — idioma base del sitio.
// En los títulos, lo que va entre *asteriscos* se muestra destacado (itálica + verde).
export const es: Translations = {
  nav: {
    services: "Servicios",
    projects: "Proyectos",
    process: "Proceso",
    about: "Nosotros",
    faq: "Preguntas",
    contact: "Contacto",
    cta: "Hablemos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    skip: "Saltar al contenido",
    language: "Idioma",
  },
  whatsapp: {
    defaultMessage: "Hola NEXUS Dev! Quiero automatizar mi negocio, ¿me cuentan más?",
    floatLabel: "Escribinos por WhatsApp",
  },
  hero: {
    badge: "Sistemas, webs y automatización con IA",
    titlePre: "Sistemas que",
    titleHighlight: "automatizan",
    titlePost: "tu negocio",
    subtitle:
      "Páginas web, sistemas de gestión y bots de WhatsApp con IA, hechos a medida para negocios locales. Menos planillas y mensajes a mano, más tiempo para vos.",
    ctaPrimary: "Hablemos por WhatsApp",
    ctaSecondary: "Ver proyectos",
    trust: ["Respuesta en el día", "Precio fijo, sin sorpresas", "Listo en días, no en meses"],
  },
  demo: {
    business: "Lavadero Norte",
    online: "en línea",
    botLabel: "Asistente automático",
    script: [
      { from: "client", text: "Hola! Quiero un turno para hoy" },
      { from: "bot", text: "¡Hola! 👋 Hoy tengo libre 17:30 o 18:15. ¿Cuál te queda mejor?" },
      { from: "client", text: "17:30 👍" },
      { from: "bot", text: "Listo ✅ Turno confirmado: hoy 17:30 · Box 2. Te aviso una hora antes." },
    ],
    systemNote: "Turno agendado en el sistema",
    events: [
      { title: "Turno confirmado", detail: "Hoy 17:30 · Box 2" },
      { title: "Recordatorio programado", detail: "Se envía a las 16:30" },
      { title: "Panel actualizado", detail: "Sin que nadie escriba" },
    ],
    intro: "Hola 👋 Escribime como si fueras un cliente tuyo. Probá pedirme un turno.",
    placeholder: "Escribí como cliente…",
    hint: "Demo en vivo · probala vos",
    suggestions: ["Quiero un turno", "¿Cuánto sale?", "¿Qué horarios tienen?"],
    send: "Enviar",
    chatDefault:
      "Anotado. Un bot NEXUS real seguiría esta conversación hasta resolverla solo: reservar, cobrar o derivarte con una persona.",
    chatReplies: [
      { match: /turno|reserv|cita/i, reply: "¡Listo! Te reservé mañana a las 10:00 ✅ Te llega la confirmación por acá mismo." },
      { match: /precio|costo|cu[aá]nto|sale/i, reply: "Te paso los precios actualizados 👇 Lavado completo, express y detailing. ¿Querés que te reserve un turno?" },
      { match: /vencimiento|cuota|pago|pagar/i, reply: "Podés pagar por transferencia, Mercado Pago o en efectivo. ¿Te mando el link de pago?" },
      { match: /horario|abren|abierto|hora/i, reply: "Atendemos de lunes a sábado de 8 a 21 h. Este mensaje lo respondí solo, sin que nadie lo escriba a mano." },
      { match: /hola|buenas|buen d[ií]a/i, reply: "¡Hola! 👋 Soy el asistente del lavadero. Puedo reservarte un turno, pasarte precios u horarios. ¿Qué necesitás?" },
    ],
    cta: "Quiero un bot así en mi negocio",
  },
  industries: ["Gimnasios", "Remiserías", "Kioscos", "Lavaderos", "Consultorios", "Talleres", "Cabañas", "Comercios"],
  compare: {
    tag: "El problema",
    heading: "Tu negocio no debería depender de *planillas y mensajes a mano*",
    subtitle:
      "La mayoría de los negocios locales se sigue manejando con cuadernos, planillas y WhatsApp escrito a mano. Nosotros ordenamos esa operación con un sistema hecho para tu rubro.",
    beforeTitle: "Hoy, sin sistema",
    beforeItems: [
      "Socios, turnos y cobros anotados en planillas o cuadernos",
      "Mensajes de WhatsApp escritos a mano, uno por uno",
      "Vencimientos y pagos que se pasan de largo",
      "Decisiones a ojo, sin números claros",
    ],
    afterTitle: "Con NEXUS",
    afterItems: [
      "Todo en un solo sistema, hecho a la medida de tu rubro",
      "Avisos, recordatorios y respuestas automáticas, 24/7",
      "Vencimientos y cobros con seguimiento automático",
      "Reportes e indicadores en tiempo real",
    ],
    mission:
      "Nuestra misión: que cada negocio local tenga la misma tecnología que usan las grandes cadenas, pensada a su escala y a su presupuesto.",
  },
  services: {
    tag: "Qué hacemos",
    heading: "De tu página web al *sistema que la mueve* por dentro",
    subtitle:
      "La web que te trae clientes, el sistema que ordena tu día y los bots que responden por vos. Todo conectado.",
    items: [
      { title: "Sistemas de gestión a medida", text: "Socios, turnos, stock, cobros y operación diaria en un solo lugar, adaptado 100% a tu rubro." },
      { title: "Páginas web que venden", text: "Sitios institucionales, landing pages y portales de clientes: modernos, rápidos y pensados para convertir visitas en clientes." },
      { title: "Automatizaciones con WhatsApp", text: "Bots que reservan turnos, cobran, responden consultas y avisan vencimientos, sin que nadie escriba a mano." },
      { title: "Soluciones con IA", text: "Modelos de lenguaje aplicados a tu negocio: entienden lo que pide cada cliente, clasifican mensajes y responden solos." },
      { title: "Dashboards y reportes", text: "Paneles claros con lo que importa: ingresos, asistencia, stock crítico y métricas en tiempo real." },
      { title: "Apps móviles a medida", text: "Aplicaciones para Android e iOS conectadas a tu sistema de gestión y a tus canales de venta." },
    ],
    visuals: {
      flow: { client: "Cliente", core: "NEXUS", outputs: ["Turnos", "Cobros", "Avisos"] },
      panel: {
        title: "Panel",
        today: "Hoy",
        members: "Socios activos",
        upToDate: "Al día",
        due: "Próximos vencimientos",
        dueIn: (days) => `vence en ${days} días`,
        notify: "Avisar",
        sent: "Enviado",
      },
      ai: {
        message: "¿Tienen turno mañana a la tarde?",
        tags: [
          ["Intención", "Reservar turno"],
          ["Fecha", "Mañana"],
          ["Horario", "Tarde"],
        ],
        ready: "Respuesta lista",
      },
      chart: { tabs: ["Ingresos", "Asistencia", "Stock"], days: ["L", "M", "M", "J", "V", "S", "D"] },
      app: { toast: "Pago recibido", detail: "Membresía renovada" },
    },
  },
  projects: {
    tag: "Proyectos",
    heading: "Trabajo real, *funcionando hoy*",
    subtitle:
      "Sitios y sistemas que ya están en uso, y los que estamos construyendo. Abrí cualquiera para ver cómo se hizo.",
    moreTitle: "Más sistemas de la casa",
    viewCase: "Ver cómo se hizo",
    viewLive: "Ver sitio en vivo",
    viewDetail: "Ver detalle",
  },
  products: {
    badge: "Producto propio",
    items: [
      {
        name: "Nexus Gym",
        category: "Gestión para gimnasios",
        status: "Completado",
        description:
          "Sistema para gimnasios: socios, membresías, caja diaria y vencimientos con avisos automáticos por WhatsApp. Sirve a varios gimnasios a la vez, con roles para dueño y personal.",
        longDescription:
          "Nace de un sistema real ya en uso en un gimnasio y lo evolucionamos a una arquitectura multi-tenant para poder ofrecerlo como un único sistema que atiende a varios gimnasios a la vez, cada uno con sus propios datos, socios y personal.",
        highlights: ["Roles: super admin, dueño y personal", "Check-in y caja diaria", "Vencimientos automáticos", "Avisos por WhatsApp"],
        process: [
          "Relevamos el flujo real del gimnasio: check-in, caja, vencimientos y avisos manuales por WhatsApp.",
          "Diseñamos una base de datos multi-tenant que separa los datos de cada gimnasio manteniendo un solo sistema.",
          "Construimos dashboards livianos, pensados primero para celular, ya que el dueño lo revisa desde ahí.",
          "Automatizamos vencimientos y solicitudes de pago en tiempo real vía n8n + WhatsApp.",
        ],
        whatsappDemo: [
          { from: "client", text: "Hola! Cuándo vence mi cuota?" },
          { from: "bot", text: "Tu cuota vence el 28/08. ¿Querés que te deje el link de pago ahora?" },
          { from: "client", text: "Dale, mandamelo" },
          { from: "bot", text: "Acá tenés 👉 Pago acreditado = acceso renovado al toque ✅" },
        ],
      },
      {
        name: "Nexus Kine",
        category: "Gestión clínica · Kinesiología",
        status: "En desarrollo",
        description:
          "Software de gestión para kinesiólogos y centros de rehabilitación: agenda profesional, historia clínica digital, evolución del paciente y pagos, todo en un solo lugar.",
        longDescription:
          "Centraliza la gestión clínica, administrativa y operativa de un consultorio o clínica de kinesiología: desde el turno hasta el cobro, pasando por la ficha del paciente y el seguimiento del tratamiento.",
        highlights: ["Agenda con series de turnos", "Historia clínica y evolución digital", "Pagos y estado de cuenta", "Recordatorios automáticos por WhatsApp"],
        process: [
          "Relevamos el flujo real de un consultorio: turnos, ficha del paciente, sesiones y cobros.",
          "Diseñamos la ficha clínica digital: antecedentes, objetivos terapéuticos y plan de tratamiento.",
          "Construimos la agenda con series de turnos, reprogramaciones y validación de conflictos.",
          "Automatizamos recordatorios de turno y seguimiento de pagos por WhatsApp.",
        ],
        whatsappDemo: [
          { from: "client", text: "Necesito reprogramar mi turno del jueves" },
          { from: "bot", text: "Claro, tenés estos horarios libres: mar 16hs o vie 10hs" },
          { from: "client", text: "El viernes 10 está bien" },
          { from: "bot", text: "Turno reprogramado ✅ Te aviso 1 día antes por acá." },
        ],
      },
      {
        name: "Nexus Repair",
        category: "Reparación de celulares",
        status: "Uso personal",
        badge: "Servicio personal",
        description:
          "El sistema que uso yo mismo para mi servicio de reparación de celulares: desde que recibo el equipo hasta que lo entrego reparado, con presupuesto y seguimiento en cada paso.",
        longDescription:
          "Nace de mi propio trabajo reparando celulares: en vez de anotar todo a mano, armé un sistema para ordenar cada reparación desde la recepción del equipo hasta la entrega, con trazabilidad completa de cada orden. No es un software que vendo a otros talleres — es la herramienta que uso yo para mi propio servicio.",
        highlights: ["Órdenes de trabajo y diagnóstico", "Presupuestos y aprobación del cliente", "Control de repuestos e inventario", "Notificaciones de estado al cliente"],
        process: [
          "Mapeé mi propio flujo de trabajo: recepción, diagnóstico, presupuesto y reparación.",
          "Diseñé la orden de trabajo digital con estados claros en cada etapa.",
          "Sumé control de repuestos e inventario ligado a cada reparación.",
          "Automaticé los avisos al cliente cuando cambia el estado de su equipo.",
        ],
        whatsappDemo: [
          { from: "client", text: "Cómo va la reparación de mi celular?" },
          { from: "bot", text: "Ya tengo el diagnóstico: cambio de pantalla, $45.000" },
          { from: "client", text: "Dale, adelante" },
          { from: "bot", text: "Presupuesto aprobado ✅ Te aviso apenas esté lista." },
        ],
      },
      {
        name: "Nexus Finance",
        category: "Administración financiera · PyMEs",
        status: "Próximamente",
        description:
          "Administración financiera para pequeñas y medianas empresas: ingresos, egresos, flujo de caja e indicadores para decidir con información real, no a ojo.",
        longDescription:
          "Centraliza el control económico del negocio: cuentas por cobrar y pagar, arqueo de caja, conciliación y proyecciones, con un panel ejecutivo pensado para decisiones rápidas.",
        highlights: ["Flujo de caja e indicadores", "Cuentas por cobrar y por pagar", "Arqueo y conciliación", "Panel ejecutivo con proyecciones"],
        process: [
          "Relevamos cómo el negocio controla hoy sus ingresos, egresos y caja.",
          "Diseñamos el flujo de cuentas por cobrar y por pagar con estados claros.",
          "Construimos el panel ejecutivo con indicadores y comparativas mensuales.",
          "Sumamos proyecciones para anticipar el flujo de caja de los próximos meses.",
        ],
        whatsappDemo: [
          { from: "bot", text: "📊 Resumen del mes: ingresos $1.240.000 · egresos $890.000" },
          { from: "bot", text: "Vencen 3 pagos a proveedores esta semana" },
          { from: "client", text: "Cuáles son los más urgentes?" },
          { from: "bot", text: "Te mando el detalle con fechas y montos ahora mismo." },
        ],
      },
    ],
  },
  nexusWebs: {
    badge: "Proyecto de cliente",
    items: [
      {
        name: "Yasí Travel",
        category: "Remisería · Triple Frontera",
        status: "Completado",
        description:
          "Sitio trilingüe para una remisería de Puerto Iguazú: servicios, excursiones y un armador de paquetes, con cada pedido directo a WhatsApp y el mensaje ya escrito.",
        longDescription:
          "Rediseño completo del sitio de una remisería de Puerto Iguazú, donde viajan pasajeros de Argentina, Brasil y Paraguay. Lo rehicimos en Next.js con una URL por idioma para que Google encuentre las tres versiones, y cada servicio, excursión o paquete termina en WhatsApp con el pedido ya armado.",
        highlights: ["Pedido por WhatsApp con el mensaje ya escrito", "Armador de paquetes de excursiones", "Una URL por idioma: ES / PT / EN", "100% optimizado para mobile"],
        process: [
          "Auditamos el sitio anterior y recortamos todo lo que no ayudaba a reservar.",
          "Lo rehicimos en Next.js con una URL por idioma (/, /pt y /en) para que Google indexe las tres versiones.",
          "Cada servicio y excursión abre WhatsApp con el pedido ya escrito, y sumamos un armador de paquetes.",
          "Optimizamos las imágenes de 15 MB a 3,3 MB para que cargue rápido en el celular.",
        ],
      },
    ],
  },
  webDemos: {
    badge: "Demo",
    items: [
      {
        name: "CabañasWeb",
        category: "Hospedaje · Cabañas",
        status: "Demo online",
        description:
          "Página de ejemplo para cabañas: calendario de reservas, seña por Mercado Pago o transferencia, botón de WhatsApp y pensada para aparecer en Google.",
        longDescription:
          "Demo de una web para cabañas y hospedajes de la zona. Reúne lo que más ayuda a vender: calendario, reservas, cobro de seña y contacto directo por WhatsApp. Si te interesa, armamos una a medida con tus fotos, tu logo y las funciones que elijas.",
        highlights: ["Calendario y reservas online", "Seña con Mercado Pago o transferencia", "Botón de WhatsApp", "Pensada para aparecer en Google"],
        process: [
          "Relevamos qué necesita una cabaña para recibir más reservas.",
          "Elegimos las funciones de reservas y pagos más útiles, sin complicaciones.",
          "Diseñamos la página con los colores del logo de la marca.",
          "Dejamos la demo online para adaptarla a cada cabaña con sus fotos y datos.",
        ],
      },
    ],
  },
  projectModal: {
    includes: "Lo que incluye",
    howWeBuilt: "Cómo lo construimos",
    viewLive: "Ver sitio en vivo",
    wantOne: "Quiero uno así",
    whatsappMessage: (name) => `Hola! Vi el proyecto "${name}" en la web de NEXUS Dev y quiero algo similar para mi negocio.`,
    whatsappDemoLabel: "Así lo vive tu cliente",
    whatsappDemoOnline: "en línea",
    close: "Cerrar",
    prev: "Imagen anterior",
    next: "Siguiente imagen",
    screenshot: (name, n) => `${name} — captura ${n}`,
  },
  process: {
    tag: "Cómo trabajamos",
    heading: "De la idea al sistema, *en días*, no en meses",
    subtitle: "Un proceso claro, sin sorpresas. Sabés qué se hace, cuándo y a qué costo desde el primer mensaje.",
    steps: [
      { title: "Diagnóstico digital", text: "Analizamos juntos tu negocio y definimos qué digitalizar o automatizar primero para generar el mayor impacto." },
      { title: "Propuesta concreta", text: "Te enviamos un presupuesto detallado: qué incluye, cuánto tarda y cuánto cuesta. Precio fijo, sin sorpresas al final." },
      { title: "Construcción y automatización", text: "Desarrollamos el sistema y configuramos las automatizaciones. Vas viendo el avance en tiempo real y podés pedir cambios." },
      { title: "Entrega y soporte", text: "Publicamos el sistema, te capacitamos para usarlo y seguimos disponibles para ajustes. Tu negocio funciona solo." },
    ],
  },
  techstack: {
    tag: "Stack tecnológico",
    heading: "Herramientas elegidas por confiabilidad, no por moda",
  },
  about: {
    tag: "Quién está detrás",
    heading: "Una persona, *un compromiso directo* con cada proyecto",
    role: "Fundador y desarrollador full stack",
    bio1:
      "Vivo en Wanda, Misiones, en plena Triple Frontera, y me especializo en construir soluciones digitales reales para negocios locales y regionales: sitios web, sistemas de gestión, apps móviles y automatizaciones con IA.",
    bio2:
      "Lo que diferencia a NEXUS Dev es que no solo entrego un sistema: automatizo los procesos del cliente con bots de WhatsApp, flujos con n8n y recordatorios que trabajan solos las 24 horas. Tu negocio no para, ni cuando vos parás.",
    pillars: [
      { title: "A medida, no genérico", text: "Cada sistema se construye alrededor de cómo trabaja realmente tu negocio, no al revés." },
      { title: "Automatización real", text: "WhatsApp e IA conectados a tu operación diaria: reservas, cobros, avisos y reportes sin intervención manual." },
      { title: "Soporte cercano", text: "Trato directo con quien desarrolla el sistema. Sin tickets perdidos ni intermediarios." },
    ],
  },
  faq: {
    tag: "Preguntas frecuentes",
    heading: "Antes de que *preguntes*",
    subtitle: "Lo que casi todos quieren saber antes de arrancar.",
    cta: "¿Otra duda? Escribinos",
    items: [
      { q: "¿Cuánto tarda un sistema a medida?", a: "Depende del alcance, pero la mayoría de los proyectos chicos y medianos (gestión de un solo negocio, automatización de WhatsApp) están listos entre 1 y 3 semanas. Te damos un plazo concreto en la propuesta, antes de arrancar." },
      { q: "¿Necesito saber de sistemas para usarlo?", a: "No. Diseñamos todo pensando en el dueño del negocio, no en un técnico. Además te capacitamos al entregarlo y quedamos disponibles para dudas." },
      { q: "¿Qué pasa si necesito un cambio después de entregado?", a: "Es normal, ningún negocio es estático. Seguimos disponibles para ajustes y nuevas funciones: te cotizamos cada cambio por separado, sin letra chica." },
      { q: "¿Cómo es la forma de pago?", a: "Trabajamos con un anticipo para arrancar y el resto contra entrega. Para sistemas más grandes, lo dividimos en etapas." },
      { q: "¿Solo trabajan con negocios en Misiones?", a: "No, trabajamos remoto para todo Argentina, Brasil y Paraguay. La Triple Frontera es nuestra base, pero el desarrollo funciona para cualquier negocio del país." },
    ],
  },
  contact: {
    tag: "Hablemos de tu negocio",
    headingPrefix: "Contanos qué necesita tu",
    headingSuffix: "",
    businessWords: ["gimnasio", "remisería", "kiosco", "lavadero", "negocio"],
    subtitle: "Respondemos por WhatsApp en el día. Sin compromiso, sin letra chica.",
    whatsappLabel: "WhatsApp directo",
    whatsappHint: "La forma más rápida",
    emailLabel: "Email",
    stepsTitle: "Qué pasa después",
    steps: ["Nos contás qué necesitás", "Te respondemos en el día", "Recibís una propuesta con precio fijo"],
    formTitle: "O dejanos un mensaje",
    formName: "Nombre",
    formNamePlaceholder: "Tu nombre",
    formBusiness: "Negocio",
    formBusinessPlaceholder: "Nombre de tu negocio",
    formContact: "Email o WhatsApp",
    formContactPlaceholder: "Dónde te contactamos",
    formMessage: "Contanos sobre tu negocio",
    formMessagePlaceholder: "Qué tipo de negocio tenés y qué te gustaría automatizar",
    formSubmit: "Enviar mensaje",
    formSending: "Enviando…",
    formWhatsapp: "Enviarlo por WhatsApp",
    successTitle: "Mensaje enviado",
    successText: "Gracias por escribirnos. Te respondemos a la brevedad.",
    errorText: "No pudimos enviar el mensaje. Probá de nuevo o mandalo por WhatsApp.",
    whatsappFormMessage: ({ name, business, message }) =>
      `Hola NEXUS Dev!${name ? ` Soy ${name}${business ? ` (${business})` : ""}.` : ""} ${message}`,
  },
  footer: {
    tagline: "Sistemas inteligentes para negocios que crecen.",
    navTitle: "Navegación",
    contactTitle: "Contacto",
    rights: "Todos los derechos reservados.",
    madeBy: "Diseñado y desarrollado por Tobias Britez",
    backToTop: "Volver arriba",
  },
};
