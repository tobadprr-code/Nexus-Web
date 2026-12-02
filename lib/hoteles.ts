// Contenido de la página /hoteles (oferta para hoteles, posadas y cabañas).
// Precios confirmados por Tobias para la Ronda de Negocios Iguazú 2026.

export type HotelPackage = {
  number: string;
  name: string;
  pitch: string;
  priceLabel: string;
  price: string;
  priceNote?: string;
  featured?: boolean;
  features: string[];
};

export const HOTEL_PACKAGES: HotelPackage[] = [
  {
    number: "01",
    name: "Más reservas directas",
    pitch: "Un recepcionista en tu WhatsApp que nunca deja una consulta sin responder.",
    priceLabel: "desde",
    price: "$180.000",
    featured: true,
    features: [
      "Recepcionista por WhatsApp con IA, las 24 h",
      "Responde en español, portugués e inglés",
      "Disponibilidad y tarifas al instante",
      "Toma la reserva y pide la seña",
      "Check-in, cómo llegar y servicios",
      "Ofrece excursiones y traslados",
      "Pasa la charla a una persona cuando hace falta",
      "Web propia con reserva directa, sin comisión",
      "Pide la reseña en Google después del check-out",
      "Resumen mensual de consultas y reservas",
    ],
  },
  {
    number: "02",
    name: "Hotel ordenado",
    pitch: "Todo el hotel en un solo sistema, desde el celu o la compu.",
    priceLabel: "desde",
    price: "$200.000",
    features: [
      "Calendario de reservas y ocupación",
      "Ficha de huéspedes e historial",
      "Caja, cobros, señas y saldos",
      "Estado de limpieza de cada habitación",
      "Avisos automáticos por WhatsApp",
      "Reportes para el dueño",
      "Usuarios y permisos para el personal",
      "Backups automáticos",
    ],
  },
  {
    number: "03",
    name: "Infra segura",
    pitch: "Red, cámaras y servidores bien hechos, y alguien que los mantiene.",
    priceLabel: "mantenimiento desde",
    price: "$250.000",
    priceNote: "Relevamiento sin cargo. Equipos e instalación se cotizan aparte.",
    features: [
      "Wifi estable en todo el edificio",
      "Red de huéspedes separada del personal",
      "Cámaras con detección de personas y vehículos",
      "Alertas al celular y grabación segura",
      "Servidor propio: tus datos quedan en el hotel",
      "Backups y protección contra cortes",
      "Monitoreo y mantenimiento mensual",
      "Soporte en el lugar",
    ],
  },
];

export const HOTEL_PAINS = [
  { title: "Consultas que se pierden", text: "Un turista escribe a las 2 de la mañana, nadie contesta y reserva en otro lado." },
  { title: "Comisiones que se comen la ganancia", text: "Cada reserva por plataformas deja una parte en el camino. Las directas no." },
  { title: "Huéspedes de todos lados", text: "Brasileños, europeos, paraguayos: hay que responder en su idioma y rápido." },
];

export const PAYMENT_PLANS = [
  { name: "Quincenal", note: "cada 15 días" },
  { name: "Mensual", note: "el más flexible" },
  { name: "6 meses", note: "10% off" },
  { name: "Anual", note: "20% off", best: true },
];

export const HOTEL_STEPS = [
  { title: "Charla y relevamiento", text: "Vamos al hotel y vemos qué conviene automatizar primero. Sin cargo." },
  { title: "15 días de prueba", text: "Lo usás con huéspedes reales. Si no te sirve, no pagás nada." },
  { title: "Puesta en marcha", text: "Lo dejamos andando con tus datos y capacitamos al equipo." },
  { title: "Soporte cerca", text: "Ajustes, mejoras y atención en persona en Misiones." },
];

export const HOTEL_FAQ = [
  {
    q: "¿Tengo que dejar Booking?",
    a: "No. Las plataformas te traen gente nueva. Esto es para que quien ya te conoce, o te encuentra en Google o Instagram, reserve directo y sin comisión.",
  },
  {
    q: "¿Y si el asistente contesta algo mal?",
    a: "Responde solo con la información que cargamos de tu hotel. Si no sabe algo, le pasa la charla a una persona, y vos ves todas las conversaciones.",
  },
  {
    q: "¿Reemplaza a mi recepcionista?",
    a: "No: la ayuda. Contesta lo repetitivo (precios, horarios, cómo llegar) y tu equipo se ocupa de los huéspedes que están en el hotel.",
  },
  {
    q: "¿Cuánto tarda en estar funcionando?",
    a: "Depende del paquete, pero la prueba de 15 días arranca apenas cargamos los datos de tu hotel.",
  },
];

export const HOTEL_WA_MESSAGE = "Hola Tobias! Tengo un hotel y quiero los 15 días de prueba gratis.";
