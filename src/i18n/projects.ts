// Proyectos: cada entrada es UN montaje, con todas sus fotos juntas.
// No hay nombres de cliente, lugares ni fechas porque Stretch no los ha
// confirmado todavía: las descripciones solo cuentan lo que se ve.
import type { PhotoKey } from './photos';
import type { ProductKey } from './site';

export type Project = {
  slug: { es: string; en: string };
  category: ProductKey;
  products: ProductKey[];
  cover: PhotoKey;
  photos: PhotoKey[];
  setting: { es: string; en: string };
  es: { title: string; summary: string; text: string; solution: string };
  en: { title: string; summary: string; text: string; solution: string };
};

export const projects: Project[] = [
  {
    slug: { es: 'plaza-lonas-pintadas-bambu', en: 'square-painted-canopies-bamboo' },
    category: 'bamboo',
    products: ['bamboo', 'lycra'],
    cover: 'plazaCenital',
    photos: ['plazaCenital', 'florDia', 'florMontaje', 'plazaAerea', 'florPlaza2', 'florTarde', 'plazaAtardecer'],
    setting: { es: 'Exterior · día y atardecer', en: 'Outdoor · day and dusk' },
    es: {
      title: 'Plaza cubierta con lonas pintadas y velas de colores',
      summary: 'Estructura de bambú con tres lonas pintadas y velas de lycra alrededor.',
      text: 'Una plaza cubierta con estructura de bambú. En el centro, lonas blancas con una flor pintada; alrededor, velas de lycra azules, rojas y naranjas que dan sombra a toda la superficie. Vista desde arriba, la instalación forma un dibujo completo.',
      solution: 'Estructura de bambú, lonas pintadas y velas de lycra',
    },
    en: {
      title: 'Square covered with painted canopies and coloured sails',
      summary: 'Bamboo structure with three painted canopies and Lycra sails around them.',
      text: 'A public square covered with a bamboo structure. In the centre, white canopies painted with a flower; around them, blue, red and orange Lycra sails shade the whole area. Seen from above, the installation forms a single pattern.',
      solution: 'Bamboo structure, painted canopies and Lycra sails',
    },
  },
  {
    slug: { es: 'terraza-pabellon-bambu-tipi', en: 'rooftop-bamboo-pavilion-tipi' },
    category: 'bamboo',
    products: ['bamboo'],
    cover: 'pabellon',
    photos: ['pabellon', 'pabellon2'],
    setting: { es: 'Exterior · azotea urbana', en: 'Outdoor · city rooftop' },
    es: {
      title: 'Pabellón de bambú y tipi en una azotea',
      summary: 'Pabellón alargado de bambú con cubierta textil, suelo de madera y un tipi de bambú.',
      text: 'Una azotea con césped convertida en zona de estar. El pabellón de bambú tiene cubierta textil y suelo de madera; al lado, un tipi también de bambú.',
      solution: 'Pabellón y tipi de bambú con cubierta textil',
    },
    en: {
      title: 'Bamboo pavilion and tipi on a rooftop',
      summary: 'Long bamboo pavilion with a fabric roof and timber deck, next to a bamboo tipi.',
      text: 'A lawned rooftop turned into a lounge area. The bamboo pavilion has a fabric roof and a timber deck; next to it stands a bamboo tipi.',
      solution: 'Bamboo pavilion and tipi with fabric roof',
    },
  },
  {
    slug: { es: 'carpa-elastica-bosque', en: 'stretch-tent-woodland' },
    category: 'tents',
    products: ['tents', 'bamboo', 'decor'],
    cover: 'bosque',
    photos: ['bosque'],
    setting: { es: 'Exterior · entre árboles', en: 'Outdoor · among trees' },
    es: {
      title: 'Carpa elástica entre árboles',
      summary: 'Carpa elástica beige sobre mástiles de bambú, con un tipi, asientos de palés y alfombra.',
      text: 'Una carpa elástica montada en un bosque, sobre mástiles de bambú, que se adapta a los troncos de alrededor. Debajo, el equipo de sonido; fuera, asientos de palés con cojines y una alfombra que marca el paso.',
      solution: 'Carpa elástica con mástiles de bambú, palés y alfombra',
    },
    en: {
      title: 'Stretch tent among trees',
      summary: 'Beige stretch tent on bamboo poles, with a tipi, pallet seating and a rug.',
      text: 'A stretch tent pitched in woodland on bamboo poles, working around the surrounding trunks. Underneath, the sound system; outside, pallet seats with cushions and a rug marking the way in.',
      solution: 'Stretch tent on bamboo poles, pallet seating and rug',
    },
  },
  {
    slug: { es: 'terraza-nocturna-velas-bambu', en: 'night-terrace-sails-bamboo' },
    category: 'bamboo',
    products: ['bamboo', 'lycra', 'decor'],
    cover: 'terrazaNoche',
    photos: ['terrazaNoche'],
    setting: { es: 'Exterior · noche', en: 'Outdoor · night' },
    es: {
      title: 'Terraza de noche con velas sobre mástiles de bambú',
      summary: 'Velas tensadas sobre mástiles de bambú, con linternas e iluminación de color.',
      text: 'Una terraza cubierta con velas tensadas sobre mástiles de bambú. De noche, las linternas y la luz de color sobre el tejido cambian por completo el espacio.',
      solution: 'Mástiles de bambú, velas tensadas y linternas',
    },
    en: {
      title: 'Night terrace with sails on bamboo masts',
      summary: 'Sails tensioned on bamboo masts, with lanterns and coloured lighting.',
      text: 'A terrace covered with sails tensioned on bamboo masts. At night, the lanterns and coloured light on the fabric change the whole space.',
      solution: 'Bamboo masts, tensioned sails and lanterns',
    },
  },
  {
    slug: { es: 'terraza-lycras-forma-sol', en: 'terrace-lycra-sunburst' },
    category: 'lycra',
    products: ['lycra'],
    cover: 'lycraSol',
    photos: ['lycraSol', 'lycraSol2'],
    setting: { es: 'Exterior · terraza con palmeras', en: 'Outdoor · terrace with palms' },
    es: {
      title: 'Terraza con lycras naranjas en forma de sol',
      summary: 'Dos grandes figuras de lycra naranja tensadas desde un punto central.',
      text: 'Una terraza de hostelería cubierta con lycras naranjas que salen de dos puntos centrales, como dos soles. El tejido se tensa entre las palmeras y la estructura de la terraza.',
      solution: 'Lycras tensadas',
    },
    en: {
      title: 'Terrace with orange Lycra sunbursts',
      summary: 'Two large orange Lycra figures tensioned from central points.',
      text: 'A hospitality terrace covered with orange Lycra radiating from two central points, like two suns. The fabric is tensioned between the palms and the terrace frame.',
      solution: 'Tensioned Lycra',
    },
  },
  {
    slug: { es: 'recinto-lycras-triangulares', en: 'event-site-triangular-lycra' },
    category: 'lycra',
    products: ['lycra'],
    cover: 'triangulos',
    photos: ['triangulos'],
    setting: { es: 'Exterior · recinto de eventos', en: 'Outdoor · event site' },
    es: {
      title: 'Recinto con lycras triangulares de colores',
      summary: 'Lycras triangulares en verde, azul, rojo, naranja y blanco junto a hileras de carpas.',
      text: 'Un recinto de eventos con dos hileras de lycras triangulares de colores a cada lado de las carpas blancas. Dan sombra a las zonas de paso y se ven desde lejos.',
      solution: 'Lycras triangulares',
    },
    en: {
      title: 'Event site with coloured triangular Lycra',
      summary: 'Green, blue, red, orange and white triangular Lycra next to rows of marquees.',
      text: 'An event site with two rows of coloured triangular Lycra either side of the white marquees. They shade the walkways and can be seen from a distance.',
      solution: 'Triangular Lycra',
    },
  },
  {
    slug: { es: 'calles-velas-de-sombra', en: 'street-shade-sails' },
    category: 'lycra',
    products: ['lycra'],
    cover: 'calleRoja',
    photos: ['calleRoja', 'calleAzul', 'calleNoche'],
    setting: { es: 'Exterior · calles', en: 'Outdoor · streets' },
    es: {
      title: 'Velas de sombra en calles',
      summary: 'Velas de colores tendidas entre fachadas en calles estrechas.',
      text: 'Velas rojas, naranjas, amarillas y azules tendidas de fachada a fachada. Dan sombra a la calle y la llenan de color sin ocupar el suelo.',
      solution: 'Velas de lycra',
    },
    en: {
      title: 'Shade sails over streets',
      summary: 'Coloured sails strung between facades in narrow streets.',
      text: 'Red, orange, yellow and blue sails strung from facade to facade. They shade the street and bring in colour without taking up any ground space.',
      solution: 'Lycra sails',
    },
  },
  {
    slug: { es: 'cupula-laberinto-textil', en: 'dome-textile-maze' },
    category: 'decor',
    products: ['decor'],
    cover: 'cupula',
    photos: ['cupula'],
    setting: { es: 'Interior · cúpula geodésica', en: 'Indoor · geodesic dome' },
    es: {
      title: 'Laberinto textil dentro de una cúpula',
      summary: 'Paneles de tela roja estampada que forman un recorrido dentro de una cúpula geodésica.',
      text: 'Una instalación para recorrer: paneles curvos de tela roja estampada que forman un laberinto dentro de una cúpula geodésica iluminada.',
      solution: 'Escenografía textil',
    },
    en: {
      title: 'Textile maze inside a dome',
      summary: 'Printed red fabric panels forming a walk-through path inside a geodesic dome.',
      text: 'A walk-through installation: curved panels of printed red fabric forming a maze inside a lit geodesic dome.',
      solution: 'Textile set design',
    },
  },
];

export const projectUrl = (p: Project, lang: 'es' | 'en') =>
  lang === 'es' ? `/es/proyectos/${p.slug.es}/` : `/en/projects/${p.slug.en}/`;
