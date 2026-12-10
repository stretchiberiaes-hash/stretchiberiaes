// Proyectos: cada entrada es UN montaje, con todas sus fotos juntas.
// No hay nombres de cliente ni fechas porque Stretch no los ha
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
    category: 'lycra',
    products: ['lycra', 'bamboo'],
    cover: 'cuboNoche',
    photos: ['cuboNoche', 'cuboMar'],
    setting: { es: 'Azotea de un restaurante de playa · día y noche', en: 'Beach restaurant rooftop · day and night' },
    es: {
      title: 'Sombra y decoración en la azotea de un restaurante de playa',
      summary: 'Cubos de bambú con cubierta blanca de PVC stretch sobre las zonas de sofás, frente al mar.',
      text: 'Una azotea frente al mar convertida en zona lounge. Los cubos de bambú, con la cubierta de PVC stretch tensada en diagonal, dan sombra durante el día y por la noche, con la iluminación del local, se transforman en techos de luz sobre los sofás.',
      solution: 'Cubos de bambú con cubierta de PVC stretch',
    },
    en: {
      title: 'Shade and decor on a beach restaurant rooftop',
      summary: 'Bamboo cubes with white stretch PVC covers over the lounge areas, facing the sea.',
      text: 'A seafront rooftop turned into a lounge area. The bamboo cubes, with stretch PVC tensioned on the diagonal, give shade by day and, at night, with the venue lighting, become ceilings of light over the sofas.',
      solution: 'Bamboo cubes with stretch PVC covers',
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
    category: 'decor',
    products: ['decor', 'bamboo'],
    cover: 'cono',
    photos: ['cono', 'conoMontaje'],
    setting: { es: 'Exterior · recinto con bancos', en: 'Outdoor · site with benches' },
    es: {
      title: 'Luminaria sobre un círculo de bancos',
      summary: 'Un trípode de bambú sostiene el cono de tela de la luminaria sobre un círculo de bancos de madera.',
      text: 'Tres grandes cañas de bambú, unidas con conectores Stretch, sostienen el cono de tela de la luminaria. Debajo, un círculo de bancos de madera que se convierte en el punto de reunión del recinto.',
      solution: 'Luminaria de bambú y tela',
    },
    en: {
      title: 'Luminaria over a circle of benches',
      summary: 'A bamboo tripod holds the fabric cone of a luminaria over a circle of timber benches.',
      text: 'Three tall bamboo poles, joined with Stretch connectors, hold up the fabric cone of the luminaria. Underneath, a circle of timber benches becomes the meeting point of the site.',
      solution: 'Bamboo and fabric luminaria',
    },
  },
  {
    slug: { es: 'columna-pvc-stretch-iluminada', en: 'lit-stretch-pvc-column' },
    category: 'lycra',
    products: ['lycra'],
    cover: 'pvcColumna1',
    photos: ['pvcColumna1', 'pvcColumna2', 'pvcColumna3', 'pvcColumna4', 'pvcEmbudo'],
    setting: { es: 'Interior · sala con proyecciones', en: 'Indoor · room with projections' },
    es: {
      title: 'Columna de PVC stretch iluminada',
      summary: 'Una pieza de PVC stretch que nace del suelo y se abre hacia el techo, iluminada desde dentro.',
      text: 'En el centro de una sala con proyecciones, una columna de PVC stretch se abre hacia el techo como una flor. La luz interior la convierte en una escultura que cambia de color y atrae todas las miradas. El PVC stretch no solo cubre: también crea formas.',
      solution: 'Escultura de PVC stretch iluminada',
    },
    en: {
      title: 'Lit stretch PVC column',
      summary: 'A stretch PVC piece that rises from the floor and opens towards the ceiling, lit from within.',
      text: 'In the centre of a room with projections, a stretch PVC column opens towards the ceiling like a flower. The light inside turns it into a sculpture that changes colour and draws every eye. Stretch PVC does not only cover: it also creates shapes.',
      solution: 'Lit stretch PVC sculpture',
    },
  },
  {
    slug: { es: 'luminarias-festival-noche', en: 'luminarias-festival-night' },
    category: 'decor',
    products: ['decor', 'bamboo'],
    cover: 'lumFestival',
    photos: ['lumFestival', 'lumFestival2'],
    setting: { es: 'Festival · noche', en: 'Festival · night' },
    es: {
      title: 'Luminarias encendidas en un festival',
      summary: 'Faroles gigantes de tela sobre trípodes de bambú, iluminados entre los árboles.',
      text: 'De noche, las luminarias se encienden y marcan las zonas de encuentro del festival. Debajo, la gente se sienta, charla y descansa; desde lejos, sirven de referencia en todo el recinto.',
      solution: 'Luminarias de bambú y tela',
    },
    en: {
      title: 'Luminarias lit at a festival',
      summary: 'Giant fabric lanterns on bamboo tripods, glowing among the trees.',
      text: 'At night the luminarias light up and mark the meeting areas of the festival. Underneath, people sit, talk and rest; from a distance, they work as landmarks across the site.',
      solution: 'Bamboo and fabric luminarias',
    },
  },
  {
    slug: { es: 'luminaria-torre-belem', en: 'luminaria-belem-tower' },
    category: 'decor',
    products: ['decor', 'bamboo'],
    cover: 'lumBelem',
    photos: ['lumBelem', 'lumBelemNoche'],
    setting: { es: 'Exterior · junto a la Torre de Belém, Lisboa', en: 'Outdoor · next to Belém Tower, Lisbon' },
    es: {
      title: 'Luminaria junto a la Torre de Belém',
      summary: 'Una luminaria sobre una zona lounge de palés, del atardecer a la noche.',
      text: 'Una luminaria de bambú preside una zona de sofás de palés y palmeras junto a la Torre de Belém. Al atardecer da sombra y recorta su silueta contra el río; de noche se enciende y reúne a la gente a su alrededor.',
      solution: 'Luminaria de bambú y tela con mobiliario de palés',
    },
    en: {
      title: 'Luminaria next to Belém Tower',
      summary: 'A luminaria over a pallet lounge area, from sunset into the night.',
      text: 'A bamboo luminaria presides over a lounge of pallet sofas and palm trees next to Belém Tower. At sunset it gives shade and stands out against the river; at night it lights up and draws people around it.',
      solution: 'Bamboo and fabric luminaria with pallet furniture',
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
      summary: 'Pabellón alargado de bambú con cubierta de PVC stretch, suelo de madera y un tipi de bambú.',
      text: 'Una azotea con césped convertida en zona de estar. El pabellón de bambú tiene cubierta de PVC stretch y suelo de madera; al lado, un tipi también de bambú.',
      solution: 'Pabellón y tipi de bambú con cubierta de PVC stretch',
    },
    en: {
      title: 'Bamboo pavilion and tipi on a rooftop',
      summary: 'Long bamboo pavilion with a stretch PVC roof and timber deck, next to a bamboo tipi.',
      text: 'A lawned rooftop turned into a lounge area. The bamboo pavilion has a stretch PVC roof and a timber deck; next to it stands a bamboo tipi.',
      solution: 'Bamboo pavilion and tipi with stretch PVC roof',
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
      title: 'Tienda beduina Stretch entre árboles',
      summary: 'Tienda beduina Stretch beige sobre mástiles de bambú, con un tipi, asientos de palés y alfombra.',
      text: 'Una tienda beduina Stretch montada en un bosque, sobre mástiles de bambú, que se adapta a los troncos de alrededor. Debajo, el equipo de sonido; fuera, asientos de palés con cojines y una alfombra que marca el paso.',
      solution: 'Tienda beduina Stretch con mástiles de bambú, palés y alfombra',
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
    slug: { es: 'terraza-lycras-forma-flor', en: 'terrace-lycra-flowers' },
    category: 'lycra',
    products: ['lycra'],
    cover: 'lycraSol',
    photos: ['lycraSol', 'lycraSol2'],
    setting: { es: 'Exterior · terraza con palmeras', en: 'Outdoor · terrace with palms' },
    es: {
      title: 'Terraza con lycras naranjas en forma de flor',
      summary: 'Dos grandes figuras de lycra naranja tensadas desde un punto central.',
      text: 'Una terraza de hostelería cubierta con lycras naranjas que se abren desde dos puntos centrales como dos grandes flores. El tejido se tensa entre las palmeras y la estructura de la terraza.',
      solution: 'Lycras tensadas',
    },
    en: {
      title: 'Terrace with orange Lycra flowers',
      summary: 'Two large orange Lycra figures tensioned from central points.',
      text: 'A hospitality terrace covered with orange Lycra opening out from two central points like two large flowers. The fabric is tensioned between the palms and the terrace frame.',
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
