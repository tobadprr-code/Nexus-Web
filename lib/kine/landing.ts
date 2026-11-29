// Textos de la página /kine. Todo sale de lo que Nexus Kine hace de verdad (no hay números ni
// testimonios inventados; el precio se consulta, como en Rodalia).

export const WA_PRUEBA = "Hola! Vi la web de Nexus Kine y quiero probarlo en mi consultorio.";
export const WA_PRECIO = "Hola! Quiero saber el precio de Nexus Kine para mi consultorio.";

export const DATOS_RAPIDOS = [
  { titulo: "Sin internet", texto: "funciona igual" },
  { titulo: "Compu y tablet", texto: "Windows o Android" },
  { titulo: "Copia diaria", texto: "automática" },
  { titulo: "Soporte", texto: "por WhatsApp" },
] as const;

export interface Funcion {
  id: string;
  titulo: string;
  texto: string;
  imagen: { src: string; ancho: number; alto: number; alt: string };
}

export const FUNCIONES: Funcion[] = [
  {
    id: "historia",
    titulo: "La historia clínica, con su evolución",
    texto: "Anamnesis, consultas, escalas de dolor y función, estudios y fotos de antes y después. El dolor de cada sesión queda en un gráfico.",
    imagen: { src: "/kine/capturas/evolucion.webp", ancho: 1400, alto: 575, alt: "Ficha de un paciente con el gráfico de su nivel de dolor bajando sesión a sesión" },
  },
  {
    id: "avisos",
    titulo: "Avisos por WhatsApp",
    texto: "Recordatorios y confirmaciones de turnos con el mensaje ya escrito: tocás y se abre WhatsApp para mandarlo.",
    imagen: { src: "/kine/capturas/avisos.webp", ancho: 1400, alto: 533, alt: "Panel de avisos con los turnos sin confirmar y el botón para confirmar cada uno" },
  },
  {
    id: "reportes",
    titulo: "Cómo viene el consultorio",
    texto: "Ocupación de la agenda, inasistencias, ingresos y pacientes nuevos de cada mes, comparados con el anterior.",
    imagen: { src: "/kine/capturas/reportes.webp", ancho: 1400, alto: 403, alt: "Reportes del mes con ocupación, inasistencias, ingresos y sesiones" },
  },
  {
    id: "caja",
    titulo: "Caja y obras sociales",
    texto: "Lo cobrado en el día y en el mes, quién te debe y qué pacientes están por terminar las sesiones de su obra social.",
    imagen: { src: "/kine/capturas/obras-sociales.webp", ancho: 1400, alto: 690, alt: "Turnos de hoy, ganancias del mes, deudores y sesiones de obra social por vencer" },
  },
];

export const ADEMAS = [
  { titulo: "Mapa de dolor", texto: "Marcás en el cuerpo dónde duele y comparás la primera sesión con la última." },
  { titulo: "Ejercicios", texto: "Una biblioteca de ejercicios para armarle la rutina a cada paciente." },
  { titulo: "Presupuestos y certificados", texto: "En PDF, con los datos de tu consultorio." },
  { titulo: "Consentimientos", texto: "Plantillas listas y la firma del paciente guardada en su ficha." },
  { titulo: "Agenda por profesional", texto: "Con feriados, días bloqueados y lista de espera." },
  { titulo: "Usuarios y permisos", texto: "La recepción y cada profesional entran con su usuario." },
] as const;

export const PASOS = [
  { titulo: "Escribinos", texto: "Te contamos cómo funciona y te pasamos tu código para probarlo sin cargo." },
  { titulo: "Instalalo", texto: "Desde esta página bajás el instalador para la compu o la app para la tablet." },
  { titulo: "Activalo y armalo a tu medida", texto: "Ponés tu código y, en cinco preguntas, el sistema queda con tus días, horarios, precio y obras sociales." },
] as const;

export const DATOS_SEGUROS = [
  { titulo: "En tu consultorio", texto: "Los datos de tus pacientes quedan en tu compu o tu tablet, no en un servidor de afuera." },
  { titulo: "Copia todos los días", texto: "El sistema hace solo una copia de seguridad por día, y podés bajar una cuando quieras." },
  { titulo: "Si cambiás de equipo", texto: "Restaurás la copia en la compu o la tablet nueva y seguís donde estabas." },
  { titulo: "Cada uno con su usuario", texto: "Elegís qué ve cada persona, y queda registro de quién hizo qué." },
] as const;

export const INCLUYE = [
  "La instalación y la configuración con tus datos",
  "Las actualizaciones del sistema",
  "Soporte por WhatsApp y acompañamiento el primer mes",
  "Reinstalarlo si cambiás de compu",
  "Período de prueba sin cargo antes de pagar",
] as const;

export const PREGUNTAS = [
  {
    q: "¿Necesito internet?",
    a: "Para trabajar, no: la agenda, las fichas y la caja andan sin conexión. Hace falta internet un minuto para activarlo la primera vez y, de vez en cuando, para confirmar que sigue activo.",
  },
  {
    q: "¿Qué compu o tablet necesito?",
    a: "Una compu con Windows 10 u 11, o una tablet Android 9 o más nueva de 64 bits (casi todas las de 2020 en adelante).",
  },
  {
    q: "¿La compu y la tablet comparten los datos?",
    a: "No: cada equipo tiene su propia base. Podés usar los dos, pero lo que cargás en uno no aparece en el otro.",
  },
  {
    q: "¿Qué pasa si se rompe la compu?",
    a: "Con la copia de seguridad recuperás todo. Bajala cada tanto a un pendrive o a Drive, y reinstalar el sistema en la compu nueva está incluido.",
  },
  {
    q: "¿Pueden usarlo la recepción y otros profesionales?",
    a: "Sí. Cada persona entra con su usuario, y vos elegís qué puede ver y hacer.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Es un abono mensual por consultorio, con un período de prueba sin cargo. Escribinos por WhatsApp y te pasamos el precio.",
  },
  {
    q: "Ya tengo mi código, ¿cómo lo instalo?",
    a: "Entrá a Instalar, poné tu código y elegí compu o tablet. La primera vez que lo abras te pide el mismo código.",
  },
] as const;
