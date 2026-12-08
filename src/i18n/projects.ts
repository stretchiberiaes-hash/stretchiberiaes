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
    photos: ['plazaCenital', 'florDia', 'plazaMediodia', 'florMontaje', 'plazaAerea', 'florPlaza2', 'florTarde', 'girasol', 'plazaAtardecer'],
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
    slug: { es: 'cubos-bambu-zona-lounge', en: 'bamboo-cubes-lounge-area' },
    category: 'bamboo',
    products: ['bamboo', 'decor'],
    cover: 'cuboNoche',
    photos: ['cuboNoche', 'cuboMar'],
    setting: { es: 'Exterior · día y noche', en: 'Outdoor · day and night' },
    es: {
      title: 'Cubos de bambú en una zona lounge al aire libre',
      summary: 'Estructuras cúbicas de bambú con cubierta blanca tensada sobre zonas de sofás, entre pinos y junto al mar.',
      text: 'Cubos de bambú con cubierta blanca tensada en diagonal, colocados sobre las zonas de sofás de un evento al aire libre. De día dan sombra; de noche, con la iluminación del evento, la cubierta se convierte en un techo de luz.',
      solution: 'Cubos modulares de bambú con cubierta tensada',
    },
    en: {
      title: 'Bamboo cubes in an outdoor lounge area',
      summary: 'Cubic bamboo structures with tensioned white covers over seating areas, among pines and by the sea.',
      text: 'Bamboo cubes with white covers tensioned on the diagonal, placed over the seating areas of an outdoor event. By day they give shade; at night, with the event lighting, the fabric becomes a ceiling of light.',
      solution: 'Modular bamboo cubes with tensioned covers',
    },
  },
  {
    slug: { es: 'cubo-bambu-interior', en: 'indoor-bamboo-cube' },
    category: 'bamboo',
    products: ['bamboo'],
    cover: 'cuboInterior',
    photos: ['cuboInterior'],
    setting: { es: 'Interior · pabellón de eventos', en: 'Indoor · event hall' },
    es: {
      title: 'Cubo de bambú en un evento en interior',
      summary: 'Cubo de bambú con cubierta blanca tensada sobre una zona de sofás de palés, dentro de un pabellón.',
      text: 'Una estructura cúbica de bambú montada dentro de un pabellón de eventos, sobre bases metálicas. La cubierta blanca tensada marca una zona de estar con sofás de palés y cojines.',
      solution: 'Cubo modular de bambú con cubierta y mobiliario de palés',
    },
    en: {
      title: 'Bamboo cube at an indoor event',
      summary: 'Bamboo cube with a tensioned white cover over a pallet-sofa area, inside an event hall.',
      text: 'A cubic bamboo structure set up inside an event hall on steel base plates. The tensioned white cover marks out a lounge area with pallet sofas and cushions.',
      solution: 'Modular bamboo cube with cover and pallet furniture',
    },
  },
  {
    slug: { es: 'estructura-bambu-cono-textil', en: 'bamboo-frame-fabric-cone' },
    category: 'bamboo',
    products: ['bamboo'],
    cover: 'cono',
    photos: ['cono'],
    setting: { es: 'Exterior · recinto con bancos', en: 'Outdoor · site with benches' },
    es: {
      title: 'Estructura triangular de bambú con cono textil',
      summary: 'Tres grandes cañas de bambú sostienen un cono de tela suspendido sobre un círculo de bancos.',
      text: 'Un trípode de bambú de gran altura con un cono de tela colgado en el centro. Debajo, un círculo de bancos de madera. Las bases y la pieza de unión son metálicas.',
      solution: 'Estructura de bambú y cono textil',
    },
    en: {
      title: 'Triangular bamboo frame with a fabric cone',
      summary: 'Three tall bamboo poles hold a suspended fabric cone over a circle of benches.',
      text: 'A tall bamboo tripod with a fabric cone hung in the centre. Underneath, a circle of timber benches. The bases and the joining piece are steel.',
      solution: 'Bamboo structure and fabric cone',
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
    products: ['tents', 'bamboo'],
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
    slug: { es: 'calle-velas-amarillas-rosas-azules', en: 'street-yellow-pink-blue-sails' },
    category: 'lycra',
    products: ['lycra'],
    cover: 'calleColores1',
    photos: ['calleColores1', 'calleColores2', 'calleColoresCenital'],
    setting: { es: 'Exterior · calle peatonal', en: 'Outdoor · pedestrian street' },
    es: {
      title: 'Calle con velas amarillas, rosas y azules',
      summary: 'Una calle peatonal cubierta de punta a punta con velas de lycra en tres colores.',
      text: 'Dos hileras de velas triangulares de lycra, en amarillo, rosa y azul, tendidas de fachada a fachada a lo largo de toda una calle. Dan sombra a las terrazas y al paso, y desde arriba forman un dibujo continuo.',
      solution: 'Velas de lycra',
    },
    en: {
      title: 'Street with yellow, pink and blue sails',
      summary: 'A pedestrian street covered end to end with Lycra sails in three colours.',
      text: 'Two rows of triangular Lycra sails in yellow, pink and blue, strung from facade to facade along an entire street. They shade the terraces and the walkway, and from above they form a continuous pattern.',
      solution: 'Lycra sails',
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
    category: 'lycra',
    products: ['lycra'],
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
