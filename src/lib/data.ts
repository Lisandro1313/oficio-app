// Datos de ejemplo. Ninguna de estas personas, trabajos ni reseñas es real.

export const OFICIOS = {
  albanileria: "Albañilería",
  electricidad: "Electricidad",
  plomeria: "Plomería",
  gas: "Gas",
  pintura: "Pintura",
} as const;

export const ZONAS = {
  casco: "Casco urbano",
  tolosa: "Tolosa",
  gonnet: "Gonnet",
  "city-bell": "City Bell",
  "los-hornos": "Los Hornos",
  "villa-elvira": "Villa Elvira",
  altos: "Altos de San Lorenzo",
  berisso: "Berisso",
} as const;

export type Oficio = keyof typeof OFICIOS;
export type Zona = keyof typeof ZONAS;

// Lo que llega por la dirección o por un formulario es texto cualquiera:
// estas funciones comprueban que sea un valor de la lista.
export const esOficio = (v: unknown): v is Oficio =>
  typeof v === "string" && Object.hasOwn(OFICIOS, v);
export const esZona = (v: unknown): v is Zona =>
  typeof v === "string" && Object.hasOwn(ZONAS, v);

export type Profesional = {
  id: string;
  nombre: string;
  oficio: Oficio;
  zona: Zona;
  puntaje: number;
  trabajos: number;
  matricula: boolean;
  disponible: string;
  anios: number;
  precioDesde: number;
  especialidades: string[];
  garantia: string;
  bio: string;
};

export type Trabajo = {
  id: string;
  profId: string;
  titulo: string;
  descripcion: string;
  zona: Zona;
  oficio: Oficio;
  precio: string;
  duracion: string;
  materiales: string;
  foto: { src: string; alt: string; credito: string };
  resena: { texto: string; autor: string; rating: number };
};

export type Equipo = {
  id: string;
  nombre: string;
  descripcion: string;
  miembros: string[]; // ids de profesionales
  precioDesde: number;
};

export const profesionales: Profesional[] = [
  {
    id: "carlos-gomez",
    nombre: "Carlos Gómez",
    oficio: "electricidad",
    zona: "los-hornos",
    puntaje: 4.8,
    trabajos: 73,
    matricula: true,
    disponible: "Mañana",
    anios: 14,
    precioDesde: 18000,
    especialidades: ["Recableados", "Tableros y térmicas", "Urgencias"],
    garantia: "6 meses sobre la instalación",
    bio: "Recableados completos, tableros y urgencias. Entrega el detalle de cada circuito.",
  },
  {
    id: "ramon-fernandez",
    nombre: "Ramón Fernández",
    oficio: "albanileria",
    zona: "tolosa",
    puntaje: 4.9,
    trabajos: 112,
    matricula: false,
    disponible: "La semana que viene",
    anios: 22,
    precioDesde: 25000,
    especialidades: ["Parrillas", "Contrapisos", "Revoques", "Muros"],
    garantia: "1 año sobre la estructura",
    bio: "Parrillas, contrapisos y ampliaciones. Trabaja con dos ayudantes.",
  },
  {
    id: "lucia-moreno",
    nombre: "Lucía Moreno",
    oficio: "pintura",
    zona: "villa-elvira",
    puntaje: 4.7,
    trabajos: 54,
    matricula: false,
    disponible: "Esta semana",
    anios: 9,
    precioDesde: 12000,
    especialidades: ["Interiores", "Frentes", "Impermeabilización"],
    garantia: "6 meses sobre la pintura",
    bio: "Interiores y frentes, con o sin materiales. Cubre pisos y muebles antes de empezar.",
  },
  {
    id: "juan-perez",
    nombre: "Juan Pérez",
    oficio: "plomeria",
    zona: "casco",
    puntaje: 4.6,
    trabajos: 88,
    matricula: true,
    disponible: "Hoy, urgencias",
    anios: 17,
    precioDesde: 15000,
    especialidades: ["Pérdidas", "Destapaciones", "Termotanques"],
    garantia: "3 meses sobre la reparación",
    bio: "Pérdidas, destapaciones y termotanques. Busca la pérdida con cámara antes de romper.",
  },
  {
    id: "diego-sosa",
    nombre: "Diego Sosa",
    oficio: "gas",
    zona: "city-bell",
    puntaje: 4.9,
    trabajos: 61,
    matricula: true,
    disponible: "En dos días",
    anios: 19,
    precioDesde: 20000,
    especialidades: ["Calefones", "Estufas", "Final de obra"],
    garantia: "Certificado incluido",
    bio: "Calefones, estufas y finales de obra, con prueba de hermeticidad.",
  },
  {
    id: "marta-quiroga",
    nombre: "Marta Quiroga",
    oficio: "electricidad",
    zona: "berisso",
    puntaje: 4.5,
    trabajos: 37,
    matricula: false,
    disponible: "Esta semana",
    anios: 6,
    precioDesde: 14000,
    especialidades: ["Luces", "Enchufes", "Ventiladores de techo"],
    garantia: "3 meses",
    bio: "Instalaciones chicas y arreglos en el día.",
  },
  {
    id: "nestor-ibarra",
    nombre: "Néstor Ibarra",
    oficio: "gas",
    zona: "tolosa",
    puntaje: 4.6,
    trabajos: 45,
    matricula: true,
    disponible: "En tres días",
    anios: 12,
    precioDesde: 18000,
    especialidades: ["Calefactores", "Cocinas", "Pérdidas de gas"],
    garantia: "6 meses",
    bio: "Instalación y revisión de artefactos. Mide monóxido en cada visita.",
  },
  {
    id: "paula-rios",
    nombre: "Paula Ríos",
    oficio: "plomeria",
    zona: "gonnet",
    puntaje: 4.8,
    trabajos: 49,
    matricula: true,
    disponible: "Mañana",
    anios: 11,
    precioDesde: 16000,
    especialidades: ["Baños completos", "Bombas de agua", "Tanques"],
    garantia: "6 meses",
    bio: "Baños completos, tanques y bombas. Pasa la lista de materiales antes de empezar.",
  },
  {
    id: "oscar-benitez",
    nombre: "Óscar Benítez",
    oficio: "albanileria",
    zona: "altos",
    puntaje: 4.4,
    trabajos: 31,
    matricula: false,
    disponible: "Esta semana",
    anios: 8,
    precioDesde: 19000,
    especialidades: ["Cerámicos", "Revoques", "Humedad"],
    garantia: "6 meses",
    bio: "Colocación de cerámicos y arreglo de humedad en cimientos.",
  },
  {
    id: "silvia-acosta",
    nombre: "Silvia Acosta",
    oficio: "pintura",
    zona: "casco",
    puntaje: 4.9,
    trabajos: 66,
    matricula: false,
    disponible: "En diez días",
    anios: 15,
    precioDesde: 16000,
    especialidades: ["Placa de yeso", "Aberturas", "Interiores"],
    garantia: "1 año",
    bio: "Interiores, aberturas y arreglo de placas antes de pintar.",
  },
];

export const trabajos: Trabajo[] = [
  {
    id: "t1",
    profId: "ramon-fernandez",
    titulo: "Terminamos esta parrilla en Tolosa",
    descripcion:
      "Parrilla de ladrillo visto con mesada y guardado de leña. Se hizo contrapiso nuevo y campana de tiro balanceado.",
    zona: "tolosa",
    oficio: "albanileria",
    precio: "$380.000 – $460.000",
    duracion: "4 días",
    materiales: "Ladrillo visto, hierro, cemento, refractarios",
    foto: { src: "/trabajos/t1.jpg", alt: "Parrilla de ladrillo visto con mesada", credito: "Sheep\"R\"Us, CC BY-NC-ND" },
    resena: {
      texto: "Impecable el laburo. Prolijo, puntual y dejó todo limpio. Recontra recomendado.",
      autor: "Sofía R.",
      rating: 5,
    },
  },
  {
    id: "t2",
    profId: "carlos-gomez",
    titulo: "Recableado completo de una casa en Villa Elvira",
    descripcion:
      "Se cambió tablero, térmicas y todo el cableado antiguo por uno nuevo con disyuntor. Casa de 3 ambientes.",
    zona: "villa-elvira",
    oficio: "electricidad",
    precio: "$210.000 – $280.000",
    duracion: "2 días",
    materiales: "Cable, tablero, térmicas, disyuntor",
    foto: { src: "/trabajos/t2.jpg", alt: "Dos personas midiendo una instalación eléctrica", credito: "Howard County Library System, CC BY-NC-ND" },
    resena: {
      texto: "Quedó todo funcionando perfecto y explicó cada cosa. Un genio.",
      autor: "Martín L.",
      rating: 5,
    },
  },
  {
    id: "t3",
    profId: "juan-perez",
    titulo: "Cambio de termotanque y reparación de pérdida",
    descripcion:
      "Pérdida en la conexión del termotanque. Se cambió el equipo por uno nuevo y se rehízo la instalación de agua caliente.",
    zona: "casco",
    oficio: "plomeria",
    precio: "$90.000 – $130.000",
    duracion: "1 día",
    materiales: "Termotanque, caños, uniones",
    foto: { src: "/trabajos/t3.jpg", alt: "Grifería de bañera", credito: "Unsplash" },
    resena: {
      texto: "Vino el mismo día que lo llamé. Rápido y honesto con el precio.",
      autor: "Andrea P.",
      rating: 4,
    },
  },
  {
    id: "t4",
    profId: "lucia-moreno",
    titulo: "Pintura completa de living y frente",
    descripcion:
      "Interior en látex lavable y frente con impermeabilizante. Se hizo enduido y lijado previo. Colores elegidos con el cliente.",
    zona: "villa-elvira",
    oficio: "pintura",
    precio: "$150.000 – $220.000",
    duracion: "3 días",
    materiales: "Látex lavable, enduido, impermeabilizante",
    foto: { src: "/trabajos/t4.jpg", alt: "Rodillo pintando una pared de celeste", credito: "Unsplash" },
    resena: {
      texto: "Dejó todo cubierto y prolijísimo. El frente quedó como nuevo.",
      autor: "Gabriel M.",
      rating: 5,
    },
  },
  {
    id: "t5",
    profId: "diego-sosa",
    titulo: "Instalación de calefón y final de obra",
    descripcion:
      "Colocación de calefón, prueba de hermeticidad y certificado de gas para el final de obra. Todo con matrícula.",
    zona: "city-bell",
    oficio: "gas",
    precio: "$120.000 – $170.000",
    duracion: "1 día",
    materiales: "Calefón, caño epoxi, llaves de paso",
    foto: { src: "/trabajos/t5.jpg", alt: "Persona ajustando válvulas de caños con manómetros", credito: "European Union in Ukraine, CC BY-SA" },
    resena: {
      texto: "Muy profesional, dejó el certificado en mano. Tranquilidad total.",
      autor: "Verónica T.",
      rating: 5,
    },
  },
  {
    id: "t6",
    profId: "ramon-fernandez",
    titulo: "Contrapiso y carpeta para ampliación",
    descripcion:
      "Base para una habitación nueva de 16 m². Contrapiso, carpeta niveladora y previsión para el piso cerámico.",
    zona: "tolosa",
    oficio: "albanileria",
    precio: "$260.000 – $320.000",
    duracion: "3 días",
    materiales: "Cemento, arena, malla, hierro",
    foto: { src: "/trabajos/t6.jpg", alt: "Obra con hierros y encofrado vista desde arriba", credito: "Unsplash" },
    resena: {
      texto: "Nivelado perfecto. Cumplió con el presupuesto sin sorpresas.",
      autor: "Hernán C.",
      rating: 5,
    },
  },
];

export const equipos: Equipo[] = [
  {
    id: "construccion-360",
    nombre: "Construcción 360",
    descripcion:
      "Reformas completas. Coordinan albañilería, electricidad, agua, gas y pintura, y hablás con una sola persona.",
    miembros: ["ramon-fernandez", "carlos-gomez", "juan-perez", "diego-sosa", "lucia-moreno"],
    precioDesde: 350000,
  },
  {
    id: "bano-express",
    nombre: "Baño Express",
    descripcion:
      "Baños completos: demolición, plomería nueva, revoque, colocación y pintura.",
    miembros: ["paula-rios", "oscar-benitez", "silvia-acosta"],
    precioDesde: 480000,
  },
];

export const getProfesional = (id: string) => profesionales.find((p) => p.id === id);
export const getTrabajo = (id: string) => trabajos.find((t) => t.id === id);
export const getEquipo = (id: string) => equipos.find((e) => e.id === id);

export const miembrosDe = (equipo: Equipo) =>
  profesionales.filter((p) => equipo.miembros.includes(p.id));

export const pesos = (n: number) => "$" + n.toLocaleString("es-AR");
