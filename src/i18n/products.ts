// Contenido de las familias de producto. Fuentes: stretch.pt, el catálogo de
// Stretch (PDF) y lo confirmado por Xana. Lo que no está documentado no se
// afirma (resistencias, normativas, garantías, materiales concretos).
import type { PhotoKey } from './photos';
import type { ProductKey } from './site';

type Copy = {
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  lead: string;
  formValue: string; // valor que llega al formulario
  waTopic: string;
  strip: { label: string; value: string }[];
  introTitle: string;
  intro: string[];
  usesTitle: string;
  uses: [string, string][];
  factsTitle: string;
  facts: string[];
  buyText: string;
  hireText: string;
  ctaTitle: string;
  ctaText: string;
  pending?: string; // solo en vista previa
};

type Product = {
  hero: PhotoKey | null;
  layout: 'full' | 'split';
  gallery: PhotoKey[];
  es: Copy;
  en: Copy;
};

export const products: Record<ProductKey, Product> = {
  bamboo: {
    hero: 'lona1',
    layout: 'full',
    gallery: ['lona3', 'cuboMar', 'cuboInterior', 'pabellon', 'pabellon2', 'conoMontaje', 'florMontaje', 'plazaAtardecer', 'canasContenedor', 'canasContenedor2', 'canas', 'conectores'],
    es: {
      title: 'Sistemas modulares de bambú con conectores propios',
      description: 'Sistemas modulares de bambú de Stretch: estructuras con conectores metálicos de fabricación propia, una novedad a nivel mundial, con cubiertas de PVC stretch o textil elástico, ventilación y refrigeración. Venta y alquiler.',
      eyebrow: 'Nuestro producto principal',
      h1: 'Sistemas modulares de bambú',
      lead: 'El bambú siempre ha sido bonito. Con nuestros conectores, además es sólido. Hemos creado un sistema propio, una novedad a nivel mundial, que une cañas enteras con acero galvanizado y convierte cualquier lugar en un pabellón, una terraza cubierta o un escenario con alma natural.',
      formValue: 'Sistema modular de bambú',
      waTopic: 'sistemas modulares de bambú',
      strip: [
        { label: 'Estructura', value: 'Bambú y acero' },
        { label: 'Conectores', value: 'Sistema pionero propio' },
        { label: 'Uso', value: 'Temporal o permanente' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Bambú, por módulos',
      intro: [
        'Cada estructura empieza con cañas de bambú enteras y termina con una unión firme y siempre igual, gracias a los conectores Stretch. Cubos, pórticos y trípodes encajan entre sí como piezas de un mismo juego, y con ellos levantamos pabellones, pasillos de sombra o grandes cubiertas que se ven desde lejos.',
        'Lo montamos, lo desmontamos y lo volvemos a montar donde haga falta. No trabajamos con un catálogo cerrado: partimos de tu espacio y de lo que quieres que sienta quien entre, y diseñamos la estructura en 3D antes de fabricarla.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Hostelería', 'Terrazas y azoteas con sombra y un aire natural que invita a quedarse y a sacar el móvil para la foto.'],
        ['Eventos y festivales', 'Zonas lounge, barras y escenarios que dan carácter al evento desde el primer vistazo.'],
        ['Espacios públicos', 'Plazas y paseos con sombra sobre una estructura natural, estable y segura, que se convierte en punto de encuentro.'],
        ['Bodas, empresas y celebraciones', 'Recepciones, bodas y eventos de empresa en un espacio con personalidad propia.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Conectores Stretch: un sistema pionero, novedad a nivel mundial.',
        'Estructuras muy estables, duraderas y seguras.',
        'Diseño a partir de las medidas y el uso previsto, también en 3D.',
        'Fabricación propia en Barcelos (Portugal), incluidos los conectores.',
        'Cubierta de textil elástico, lona stretch o PVC stretch.',
        'Ventilación y refrigeración por agua integradas en la estructura.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para hostelería, espacios de eventos o cualquier lugar donde la estructura se vaya a quedar. Se fabrica a medida.',
      hireText: 'Para un evento con fecha y lugar. Te proponemos la estructura y te detallamos en el presupuesto lo que incluye.',
      ctaTitle: 'Llevemos tu espacio a otro nivel',
      ctaText: 'Cuéntanos el lugar, las medidas aproximadas y para qué quieres la estructura. Te respondemos con una propuesta y un presupuesto, sin compromiso.',
      pending: 'Pendiente de Stretch: fotos de alguna cubierta de PVC stretch montada (las cubiertas de las fotos actuales son textil elástico).',
    },
    en: {
      title: 'Modular bamboo systems with our own connectors',
      description: 'Stretch modular bamboo systems: structures joined with steel connectors made in-house, a world first, with stretch PVC or elastic fabric covers, ventilation and water cooling. For sale or hire.',
      eyebrow: 'Our main product',
      h1: 'Modular bamboo systems',
      lead: 'Bamboo has always been beautiful. With our connectors, it is also solid. We have created our own system, a world first, that joins whole bamboo poles with galvanised steel and turns any site into a pavilion, a covered terrace or a stage with a natural soul.',
      formValue: 'Modular bamboo system',
      waTopic: 'modular bamboo systems',
      strip: [
        { label: 'Structure', value: 'Bamboo and steel' },
        { label: 'Connectors', value: 'Our own pioneering system' },
        { label: 'Use', value: 'Temporary or permanent' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'Bamboo, in modules',
      intro: [
        'Every structure starts with whole bamboo poles and ends with a firm, consistent joint, thanks to Stretch connectors. Cubes, frames and tripods fit together like pieces of one set, and with them we raise pavilions, shaded walkways or large canopies you can spot from afar.',
        'We put it up, take it down and put it up again wherever it is needed. There is no fixed catalogue: we start from your space and from what you want people to feel when they walk in, and we design the structure in 3D before we build it.',
      ],
      usesTitle: 'Where they are used',
      uses: [
        ['Hospitality', 'Terraces and rooftops with shade and a natural feel that makes guests stay, and reach for their phones.'],
        ['Events and festivals', 'Lounge areas, bars and stages that set the tone of the event at first sight.'],
        ['Public spaces', 'Squares and promenades shaded by a natural, stable and safe structure that becomes a meeting point.'],
        ['Weddings, companies and celebrations', 'Receptions, weddings and corporate events in a space with a personality of its own.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Stretch connectors: a pioneering system and a world first.',
        'Very stable, durable and safe structures.',
        'Design based on the site and intended use, including in 3D.',
        'In-house manufacturing in Barcelos, Portugal, connectors included.',
        'Elastic fabric, stretch canvas or stretch PVC covers.',
        'Ventilation and water cooling built into the structure.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For hospitality, event venues or any site where the structure will stay. Made to measure.',
      hireText: 'For an event with a date and a venue. We propose the structure and set out what is included in the quote.',
      ctaTitle: 'Let us take your space further',
      ctaText: 'Tell us the site, rough dimensions and what the structure is for. We will reply with a proposal and a quote, with no obligation.',
    },
  },
  lycra: {
    hero: 'florDia',
    layout: 'full',
    gallery: ['plazaMediodia', 'plazaAtardecer', 'girasol', 'montajeConector', 'calleColoresCenital', 'lycraSol', 'calleColores2', 'triangulos', 'calleRoja', 'calleAzul', 'cupula', 'ondas', 'cuboNoche', 'cuboMar'],
    es: {
      title: 'Sombra y decoración textil tensada para calles, fiestas y terrazas',
      description: 'Lycra stretch tensada de Stretch: sombra y decoración en una sola instalación para calles, fiestas de pueblo y ciudad, ferias, eventos y terrazas de verano. Venta y alquiler.',
      eyebrow: 'Sombra que decora',
      h1: 'Decoración textil tensada',
      lead: 'Sombra que se convierte en espectáculo. Tensamos lycras de colores sobre calles, plazas y terrazas para que el sol deje de ser un problema y el espacio pase a ser el sitio donde todo el mundo quiere estar.',
      formValue: 'Decoración textil tensada',
      waTopic: 'decoración textil tensada',
      strip: [
        { label: 'Material', value: 'Lycra stretch' },
        { label: 'Función', value: 'Sombra y decoración' },
        { label: 'Colores', value: 'A elegir' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Sombra que decora',
      intro: [
        'En Stretch la tensión es un arte. Cada vela de lycra se tensa entre fachadas, mástiles, árboles o pórticos de bambú hasta encontrar su forma, y juntas dibujan techos de color, flores pintadas o calles enteras que se ven desde el cielo.',
        'Da sombra, protege de la lluvia y cambia el ambiente por completo: las fiestas del pueblo lucen como nunca, la feria tiene identidad propia y la terraza del bar se llena de vida. Tú eliges los colores; nosotros hacemos que funcione.',
      ],
      usesTitle: 'Dónde se usa',
      uses: [
        ['Fiestas de pueblo y de ciudad', 'Calles y plazas con sombra y color de fachada a fachada durante las fiestas.'],
        ['Ferias y festivales', 'Zonas de paso y de estar a la sombra, con una imagen propia.'],
        ['Bares de verano y terrazas', 'Techos de lycra sobre las mesas, también alrededor de árboles y palmeras.'],
        ['Eventos y escenografía', 'Instalaciones textiles a medida para eventos e interiores.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Sombra y decoración en una sola instalación.',
        'Diseño de colores y disposición para cada espacio.',
        'Varios colores y modelos de lycra.',
        'Protección del sol y de la lluvia en exteriores.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para ayuntamientos, comercios, hostelería o espacios que quieren su instalación cada temporada.',
      hireText: 'Para un evento, una feria o una temporada concreta.',
      ctaTitle: 'Dale sombra y color a tu espacio',
      ctaText: 'Con unas fotos del lugar y las medidas aproximadas te proponemos colores y disposición.',
    },
    en: {
      title: 'Shade and tensioned fabric decor for streets, festivals and terraces',
      description: 'Tensioned stretch Lycra by Stretch: shade and decoration in one installation for streets, town festivities, fairs, events and summer terraces. For sale or hire.',
      eyebrow: 'Shade that decorates',
      h1: 'Tensioned fabric decor',
      lead: 'Shade that becomes a show. We tension coloured Lycra over streets, squares and terraces so the sun stops being a problem and the space becomes the place everyone wants to be.',
      formValue: 'Tensioned fabric decor',
      waTopic: 'tensioned fabric decor',
      strip: [
        { label: 'Material', value: 'Stretch Lycra' },
        { label: 'Purpose', value: 'Shade and decor' },
        { label: 'Colours', value: 'Your choice' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'Shade that decorates',
      intro: [
        'At Stretch, tension is an art. Each Lycra sail is tensioned between facades, poles, trees or bamboo frames until it finds its shape, and together they draw coloured ceilings, painted flowers or whole streets you can see from the sky.',
        'It gives shade, keeps the rain off and changes the atmosphere completely: the town festival looks its best, the fair gets an identity of its own and the bar terrace comes alive. You choose the colours; we make it work.',
      ],
      usesTitle: 'Where it is used',
      uses: [
        ['Town and city festivities', 'Streets and squares with shade and colour from facade to facade.'],
        ['Fairs and festivals', 'Shaded walkways and lounge areas with a look of their own.'],
        ['Summer bars and terraces', 'Lycra ceilings over the tables, including around trees and palms.'],
        ['Events and set design', 'Bespoke textile installations for events and interiors.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Shade and decoration in one installation.',
        'Colours and layout designed for each space.',
        'A range of Lycra colours and models.',
        'Sun and rain protection outdoors.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For councils, shops, hospitality or venues that want their installation every season.',
      hireText: 'For an event, a fair or a specific season.',
      ctaTitle: 'Give your space shade and colour',
      ctaText: 'Send a few photos of the site and rough dimensions and we will suggest colours and a layout.',
    },
  },
  decor: {
    hero: 'lumFestival',
    layout: 'split',
    gallery: ['lumNoche', 'lumBelem', 'lumFestival2', 'lumBelemNoche', 'lumParque', 'cono'],
    es: {
      title: 'Luminarias: faroles gigantes de bambú y tela para festivales, terrazas y eventos',
      description: 'Luminarias de Stretch: un gran cono de tela suspendido en un trípode de bambú que da sombra de día y se ilumina de noche. Para festivales, terrazas, beach clubs y eventos. Venta y alquiler.',
      eyebrow: 'Decoración',
      h1: 'Luminarias',
      lead: 'Un gran farol de tela suspendido en un trípode de bambú. De día da sombra; de noche se enciende y se convierte en el corazón del espacio. Las luminarias Stretch reúnen a la gente a su alrededor en festivales, terrazas y eventos.',
      formValue: 'Luminarias',
      waTopic: 'luminarias',
      strip: [
        { label: 'Estructura', value: 'Trípode de bambú y conectores Stretch' },
        { label: 'Pantalla', value: 'Cono de tela iluminado' },
        { label: 'Uso', value: 'De día y de noche' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Un farol gigante que reúne a la gente',
      intro: [
        'Tres cañas de bambú, unidas con nuestros conectores, sostienen un cono de tela que de noche se ilumina desde dentro. Debajo caben sofás de palés, una barra o un círculo de bancos, y a su alrededor se forma un punto de encuentro que se ve desde todo el recinto.',
        'También hay modelos con refrigeración integrada para las horas de más calor, y un nuevo modelo con pantallas de fibra natural que estamos lanzando. Si el espacio lo pide, lo completamos con lámparas decorativas.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Festivales', 'Un punto de luz y de encuentro que se ve desde todo el recinto.'],
        ['Terrazas y beach clubs', 'Sombra de día y ambiente de noche sobre las zonas de sofás.'],
        ['Eventos y celebraciones', 'Una pieza central que marca el espacio y se queda en las fotos.'],
        ['Espacios públicos y ferias', 'Faroles gigantes que transforman una plaza o un paseo.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Trípode de bambú unido con conectores Stretch.',
        'Cono de tela que da sombra de día y se ilumina de noche.',
        'Modelos con refrigeración y nuevo modelo con pantallas de fibra natural.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para hostelería, ayuntamientos y espacios que quieren sus luminarias cada temporada.',
      hireText: 'Para un festival, unas fiestas o un evento concreto.',
      ctaTitle: 'Enciende tu espacio',
      ctaText: 'Cuéntanos el lugar y la fecha y te proponemos cuántas luminarias y dónde colocarlas.',
      pending: 'Pendiente de Stretch: fotos reales del nuevo modelo con pantallas cuando esté montado.',
    },
    en: {
      title: 'Luminarias: giant bamboo and fabric lanterns for festivals, terraces and events',
      description: 'Stretch luminarias: a large fabric cone suspended from a bamboo tripod that gives shade by day and glows at night. For festivals, terraces, beach clubs and events. For sale or hire.',
      eyebrow: 'Decoration',
      h1: 'Luminarias',
      lead: 'A giant fabric lantern suspended from a bamboo tripod. By day it gives shade; at night it lights up and becomes the heart of the space. Stretch luminarias draw people around them at festivals, on terraces and at events.',
      formValue: 'Luminarias',
      waTopic: 'luminarias',
      strip: [
        { label: 'Structure', value: 'Bamboo tripod and Stretch connectors' },
        { label: 'Shade', value: 'Glowing fabric cone' },
        { label: 'Use', value: 'Day and night' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'A giant lantern that brings people together',
      intro: [
        'Three bamboo poles, joined with our connectors, hold up a fabric cone that glows from within at night. Underneath there is room for pallet sofas, a bar or a circle of benches, and around it a meeting point forms that can be seen from across the site.',
        'There are also models with built-in cooling for the hottest hours, and a new model with natural-fibre shades that we are launching. Where the space calls for it, we add decorative lamps.',
      ],
      usesTitle: 'Where they are used',
      uses: [
        ['Festivals', 'A point of light and a meeting place visible from across the site.'],
        ['Terraces and beach clubs', 'Shade by day and atmosphere by night over the lounge areas.'],
        ['Events and celebrations', 'A centrepiece that defines the space and ends up in every photo.'],
        ['Public spaces and fairs', 'Giant lanterns that transform a square or a promenade.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Bamboo tripod joined with Stretch connectors.',
        'A fabric cone that gives shade by day and glows at night.',
        'Models with cooling and a new model with natural-fibre shades.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For hospitality, councils and venues that want their own luminarias every season.',
      hireText: 'For a festival, a celebration or a specific event.',
      ctaTitle: 'Light up your space',
      ctaText: 'Tell us the place and the date and we will suggest how many luminarias and where to put them.',
    },
  },
  tents: {
    hero: 'bosque',
    layout: 'split',
    gallery: ['lona2', 'lona3', 'lona1'],
    es: {
      title: 'Carpas elásticas y carpas stretch: fabricación, venta y alquiler',
      description: 'Carpas elásticas o carpas beduinas fabricadas por Stretch. Tejido flexible e impermeable que se monta en múltiples formas. Venta a medida y alquiler para eventos.',
      eyebrow: 'Carpas tensadas',
      h1: 'Carpas elásticas',
      lead: 'Una sola tela, mil formas. La carpa elástica, también llamada carpa beduina, se adapta al terreno, a los árboles y a los desniveles, protege del sol y de la lluvia y crea un espacio que no se parece a ninguna carpa de siempre.',
      formValue: 'Carpa elástica',
      waTopic: 'carpas elásticas',
      strip: [
        { label: 'Tejido', value: 'Flexible e impermeable' },
        { label: 'Alquiler', value: 'Medidas múltiplos de 5 m' },
        { label: 'Compra', value: 'A medida' },
        { label: 'Uso', value: 'Temporal o definitivo' },
      ],
      introTitle: 'Una carpa que se adapta al terreno',
      intro: [
        'La carpa elástica no tiene una forma fija. El tejido se tensa con mástiles y vientos, y se adapta a árboles, desniveles o edificios. Puede quedar alta y abierta o bajar hasta el suelo por un lado.',
        'También la combinamos con mástiles de bambú, la línea que en Stretch llamamos Bamboo & Stretch.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Bodas y celebraciones', 'Una zona cubierta al aire libre, con sombra de día y protección si llueve.'],
        ['Festivales', 'Escenarios, zonas de descanso y barras entre árboles o en espacios abiertos.'],
        ['Hostelería', 'Terrazas cubiertas para una temporada o de forma permanente.'],
        ['Eventos de empresa', 'Recepciones, presentaciones y zonas de estar en exteriores.'],
      ],
      factsTitle: 'Datos de compra y alquiler',
      facts: [
        'Alquiler: medidas en múltiplos de 5 metros, en color champán.',
        'Compra: fabricada a la medida que necesites, con el color que elijas de nuestro catálogo de colores.',
        'Uso temporal o instalación definitiva.',
        'Se puede combinar con mástiles de bambú, iluminación, alfombras y mobiliario.',
      ],
      buyText: 'Para tener tu propia carpa: hostelería, espacios de eventos o empresas de alquiler. Medidas y color a elegir.',
      hireText: 'Para una fecha concreta. Dinos el lugar y cuántas personas esperas y te proponemos la carpa adecuada.',
      ctaTitle: 'Consulta disponibilidad para tu evento',
      ctaText: 'Con la fecha, el lugar y el número de personas te preparamos una propuesta.',
      pending: 'Pendiente de Stretch: confirmar si las carpas elásticas siguen comercializándose (si no, esta página se retira) y enviar más fotos de montajes.',
    },
    en: {
      title: 'Stretch tents: manufacture, sale and hire',
      description: 'Stretch tents, also known as Bedouin tents, made by Stretch. Highly flexible waterproof fabric that can be pitched in many shapes. Made to measure for sale, or for hire for events.',
      eyebrow: 'Tensile tents',
      h1: 'Stretch tents',
      lead: 'One fabric, a thousand shapes. A stretch tent, also known as a Bedouin tent, adapts to the ground, the trees and the slopes, keeps off sun and rain, and creates a space that looks nothing like an ordinary marquee.',
      formValue: 'Stretch tent',
      waTopic: 'stretch tents',
      strip: [
        { label: 'Fabric', value: 'Flexible, waterproof' },
        { label: 'Hire', value: 'Sizes in 5 m multiples' },
        { label: 'Purchase', value: 'Made to measure' },
        { label: 'Use', value: 'Temporary or permanent' },
      ],
      introTitle: 'A tent that adapts to the site',
      intro: [
        'A stretch tent has no fixed shape. The fabric is tensioned with poles and guy lines, so it can work around trees, slopes or buildings. It can sit high and open, or come down to the ground on one side.',
        'We also pitch it on bamboo poles, the line we call Bamboo & Stretch.',
      ],
      usesTitle: 'Where they are used',
      uses: [
        ['Weddings and celebrations', 'A covered outdoor area, with shade by day and shelter if it rains.'],
        ['Festivals', 'Stages, chill-out areas and bars among trees or in open ground.'],
        ['Hospitality', 'Covered terraces for a season or for good.'],
        ['Corporate events', 'Receptions, launches and outdoor lounge areas.'],
      ],
      factsTitle: 'Purchase and hire details',
      facts: [
        'Hire: sizes in multiples of 5 metres, in champagne.',
        'Purchase: made to the size you need, in a colour from our colour range.',
        'Temporary use or permanent installation.',
        'Can be combined with bamboo poles, lighting, rugs and furniture.',
      ],
      buyText: 'To own your tent: hospitality, event venues or hire companies. Size and colour of your choice.',
      hireText: 'For a specific date. Tell us the venue and guest numbers and we will propose the right tent.',
      ctaTitle: 'Check availability for your event',
      ctaText: 'Send us the date, the venue and the number of guests and we will put a proposal together.',
    },
  },
};
