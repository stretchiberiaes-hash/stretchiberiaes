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
  hero: PhotoKey;
  layout: 'full' | 'split';
  gallery: PhotoKey[];
  es: Copy;
  en: Copy;
};

export const products: Record<ProductKey, Product> = {
  bamboo: {
    hero: 'plazaAtardecer',
    layout: 'full',
    gallery: ['cuboNoche', 'cono', 'cuboInterior', 'pabellon', 'cuboMar', 'canas'],
    es: {
      title: 'Sistemas modulares de bambú con conectores propios',
      description: 'Sistemas modulares de bambú de Stretch: estructuras con conectores metálicos de fabricación propia, una novedad a nivel mundial, con cubiertas de PVC stretch o textil elástico, ventilación y refrigeración. Venta y alquiler.',
      eyebrow: 'Nuestro producto principal',
      h1: 'Sistemas modulares de bambú',
      lead: 'Estructuras de bambú que se montan por módulos con nuestros conectores metálicos, una novedad a nivel mundial. Con cubierta, ventilación y refrigeración según lo que necesite cada espacio.',
      formValue: 'Sistema modular de bambú',
      waTopic: 'sistemas modulares de bambú',
      strip: [
        { label: 'Estructura', value: 'Bambú y acero' },
        { label: 'Conectores', value: 'Sistema propio' },
        { label: 'Uso', value: 'Temporal o permanente' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Bambú, por módulos',
      intro: [
        'Trabajamos con cañas de bambú enteras unidas con los conectores metálicos galvanizados que diseñamos y fabricamos nosotros. Cada módulo es una pieza completa: un cubo, un pórtico, un trípode. Juntos forman pabellones, pasillos cubiertos o grandes cubiertas.',
        'No hay un modelo de catálogo cerrado. Partimos de las medidas del lugar, del uso y del aspecto que se busca, y por eso empezamos siempre con un presupuesto.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Hostelería', 'Terrazas, azoteas y jardines cubiertos durante toda la temporada o de forma fija.'],
        ['Eventos y festivales', 'Zonas lounge, barras y escenarios, al aire libre o en interiores.'],
        ['Espacios públicos', 'Plazas y calles con sombra sobre estructura de bambú.'],
        ['Empresas y espacios de celebraciones', 'Recepciones, bodas y eventos de empresa con una estructura propia o alquilada.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Diseño de la estructura a partir de las medidas y el uso previsto, también en 3D.',
        'Fabricación propia en Barcelos (Portugal), incluidos los conectores.',
        'Cubierta de PVC stretch o de textil elástico.',
        'Ventilación y refrigeración por agua integradas en la estructura.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para hostelería, espacios de eventos o cualquier lugar donde la estructura se vaya a quedar. Se fabrica a medida.',
      hireText: 'Para un evento con fecha y lugar. Te proponemos la estructura y te detallamos en el presupuesto lo que incluye.',
      ctaTitle: 'Diseñemos tu estructura de bambú',
      ctaText: 'Cuéntanos el lugar, las medidas aproximadas y para qué la quieres. Te respondemos con una propuesta.',
      pending: 'Pendiente de Stretch: qué fotos corresponden a cubiertas de PVC stretch y cuáles a textil elástico; tecnología exacta de la refrigeración por agua; fotos originales, sin marca de edición, de los sistemas de ventilación y refrigeración.',
    },
    en: {
      title: 'Modular bamboo systems with our own connectors',
      description: 'Stretch modular bamboo systems: structures joined with steel connectors made in-house, a world first, with stretch PVC or elastic fabric covers, ventilation and water cooling. For sale or hire.',
      eyebrow: 'Our main product',
      h1: 'Modular bamboo systems',
      lead: 'Bamboo structures assembled in modules with our own steel connectors, a world first. With covers, ventilation and cooling to suit each space.',
      formValue: 'Modular bamboo system',
      waTopic: 'modular bamboo systems',
      strip: [
        { label: 'Structure', value: 'Bamboo and steel' },
        { label: 'Connectors', value: 'Our own system' },
        { label: 'Use', value: 'Temporary or permanent' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'Bamboo, in modules',
      intro: [
        'We work with whole bamboo poles joined by galvanised steel connectors that we design and make ourselves. Each module is a complete piece: a cube, a frame, a tripod. Together they form pavilions, covered walkways or large canopies.',
        'There is no fixed catalogue model. We start from the site dimensions, the use and the look you want, which is why every project begins with a quote.',
      ],
      usesTitle: 'Where they are used',
      uses: [
        ['Hospitality', 'Terraces, rooftops and gardens covered for the season or for good.'],
        ['Events and festivals', 'Lounge areas, bars and stages, outdoors or indoors.'],
        ['Public spaces', 'Squares and streets shaded on a bamboo frame.'],
        ['Companies and event venues', 'Receptions, weddings and corporate events with a structure of your own or on hire.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Structure design based on the site and intended use, including in 3D.',
        'In-house manufacturing in Barcelos, Portugal, connectors included.',
        'Stretch PVC or elastic fabric covers.',
        'Ventilation and water cooling built into the structure.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For hospitality, event venues or any site where the structure will stay. Made to measure.',
      hireText: 'For an event with a date and a venue. We propose the structure and set out what is included in the quote.',
      ctaTitle: 'Let us design your bamboo structure',
      ctaText: 'Tell us the site, rough dimensions and what it is for. We will reply with a proposal.',
    },
  },
  lycra: {
    hero: 'calleColores1',
    layout: 'full',
    gallery: ['calleColoresCenital', 'lycraSol', 'triangulos', 'cupula', 'calleRoja', 'ondas'],
    es: {
      title: 'Decoración textil tensada con lycra stretch',
      description: 'Instalaciones decorativas de Stretch con tejidos elásticos y lycra stretch tensada: techos de color, velas sobre calles y terrazas, figuras y escenografía para eventos y espacios.',
      eyebrow: 'Decoración',
      h1: 'Decoración textil tensada',
      lead: 'Instalaciones con tejidos elásticos y lycra stretch tensados: techos de color, velas sobre calles y terrazas, figuras que se leen desde arriba y escenografías a medida.',
      formValue: 'Decoración textil tensada',
      waTopic: 'decoración textil tensada',
      strip: [
        { label: 'Material', value: 'Lycra stretch' },
        { label: 'Función', value: 'Decoración, sombra y lluvia' },
        { label: 'Colores', value: 'Varios' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Tejido con forma',
      intro: [
        'La lycra stretch se tensa entre fachadas, mástiles, árboles o estructuras de bambú. Con ella cubrimos calles enteras, dibujamos figuras sobre terrazas y recintos o construimos escenografías que se recorren por dentro.',
        'Además de decorar, da sombra y protege de la lluvia en exteriores. Elegimos con el cliente colores, formas y disposición según el espacio y lo que quiere conseguir.',
      ],
      usesTitle: 'Dónde se usa',
      uses: [
        ['Calles y plazas', 'Velas de colores de fachada a fachada para fiestas, comercio y verano.'],
        ['Terrazas', 'Techos de lycra sobre zonas de mesas, también alrededor de árboles y palmeras.'],
        ['Recintos de eventos y ferias', 'Figuras de lycra sobre zonas de paso y de estar.'],
        ['Escenografía', 'Instalaciones textiles a medida para eventos e interiores.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Diseño de colores y disposición para cada espacio.',
        'Varios colores y modelos de lycra.',
        'Protección solar y contra la lluvia en exteriores.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para ayuntamientos, comercios, hostelería o espacios que quieren su instalación cada temporada.',
      hireText: 'Para un evento, una feria o una temporada concreta.',
      ctaTitle: 'Cuéntanos qué espacio quieres vestir',
      ctaText: 'Con unas fotos del lugar y las medidas aproximadas te proponemos colores y disposición.',
    },
    en: {
      title: 'Tensioned fabric decor with stretch Lycra',
      description: 'Stretch decorative installations in elastic fabric and tensioned stretch Lycra: coloured ceilings, sails over streets and terraces, shapes and set design for events and venues.',
      eyebrow: 'Decoration',
      h1: 'Tensioned fabric decor',
      lead: 'Installations in tensioned elastic fabric and stretch Lycra: coloured ceilings, sails over streets and terraces, shapes that read from above and bespoke set design.',
      formValue: 'Tensioned fabric decor',
      waTopic: 'tensioned fabric decor',
      strip: [
        { label: 'Material', value: 'Stretch Lycra' },
        { label: 'Purpose', value: 'Decor, sun and rain' },
        { label: 'Colours', value: 'Several' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'Fabric with shape',
      intro: [
        'Stretch Lycra is tensioned between facades, poles, trees or bamboo frames. We use it to cover whole streets, draw shapes over terraces and event sites, or build sets you can walk through.',
        'As well as decorating, it gives shade and keeps the rain off outdoors. Colours, shapes and layout are chosen with the client to suit the space and the aim.',
      ],
      usesTitle: 'Where it is used',
      uses: [
        ['Streets and squares', 'Coloured sails from facade to facade for festivities, shopping streets and summer.'],
        ['Terraces', 'Lycra ceilings over seating areas, including around trees and palms.'],
        ['Event sites and fairs', 'Lycra shapes over walkways and lounge areas.'],
        ['Set design', 'Bespoke textile installations for events and interiors.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Colours and layout designed for each space.',
        'A range of Lycra colours and models.',
        'Sun and rain protection outdoors.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For councils, shops, hospitality or venues that want their installation every season.',
      hireText: 'For an event, a fair or a specific season.',
      ctaTitle: 'Tell us which space you want to dress',
      ctaText: 'Send a few photos of the site and rough dimensions and we will suggest colours and a layout.',
    },
  },
  decor: {
    hero: 'lampSalon',
    layout: 'split',
    gallery: ['lampFlores', 'lampVertical', 'lampDetalle', 'terrazaNoche'],
    es: {
      title: 'Lámparas e iluminación decorativa para eventos y hostelería',
      description: 'Lámparas y farolillos decorativos de Stretch para restaurantes, eventos y estructuras de bambú. Iluminación pensada para colgar de techos, pérgolas y cubiertas.',
      eyebrow: 'Decoración',
      h1: 'Lámparas e iluminación',
      lead: 'Farolillos y lámparas decorativas para restaurantes, eventos y estructuras de bambú. Se cuelgan en grupo, en hileras o en cascada, y cambian un espacio por completo.',
      formValue: 'Lámparas e iluminación',
      waTopic: 'lámparas e iluminación',
      strip: [
        { label: 'Producto', value: 'Lámparas y farolillos' },
        { label: 'Uso', value: 'Interior y exterior' },
        { label: 'Montaje', value: 'Equipo propio' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'La luz como decoración',
      intro: [
        'Una instalación de lámparas puede ser el elemento principal de un espacio: techos llenos de farolillos en un restaurante, hileras de luz sobre una terraza o lámparas colgadas de una estructura de bambú para la noche.',
        'Proponemos el tipo de lámpara, la cantidad y la disposición según el espacio, y lo montamos.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Restaurantes y hostelería', 'Techos decorados con farolillos en salones y terrazas.'],
        ['Eventos', 'Iluminación decorativa para cenas, fiestas y celebraciones.'],
        ['Estructuras de bambú', 'Lámparas colgadas de pérgolas y cubiertas para la noche.'],
        ['Temporadas y fechas especiales', 'Instalaciones para una temporada o una celebración concreta.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Propuesta de lámparas y disposición para cada espacio.',
        'Instalación por nuestro equipo.',
        'Combinación con estructuras de bambú y decoración textil.',
        'Mobiliario de palés y alfombras para completar el espacio.',
      ],
      buyText: 'Para hostelería y espacios que quieren su propia instalación de lámparas.',
      hireText: 'Para un evento o una temporada concreta.',
      ctaTitle: 'Hablemos de tu espacio',
      ctaText: 'Cuéntanos el espacio y el tipo de ambiente que buscas y te proponemos la iluminación.',
      pending: 'Pendiente de Stretch: confirmar que las lámparas de las fotos son de Stretch, qué modelos hay, cuáles se fabrican y si se venden, se alquilan o las dos cosas.',
    },
    en: {
      title: 'Decorative lamps and lighting for events and hospitality',
      description: 'Stretch decorative lamps and lanterns for restaurants, events and bamboo structures. Lighting designed to hang from ceilings, pergolas and canopies.',
      eyebrow: 'Decoration',
      h1: 'Lamps and lighting',
      lead: 'Decorative lanterns and lamps for restaurants, events and bamboo structures. Hung in clusters, rows or cascades, they change a space completely.',
      formValue: 'Lamps and lighting',
      waTopic: 'lamps and lighting',
      strip: [
        { label: 'Product', value: 'Lamps and lanterns' },
        { label: 'Use', value: 'Indoor and outdoor' },
        { label: 'Installation', value: 'Our own team' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'Light as decoration',
      intro: [
        'A lamp installation can be the centrepiece of a space: ceilings full of lanterns in a restaurant, rows of light over a terrace, or lamps hung from a bamboo structure for the evening.',
        'We propose the type of lamp, the quantity and the layout for the space, and we install it.',
      ],
      usesTitle: 'Where they are used',
      uses: [
        ['Restaurants and hospitality', 'Ceilings decorated with lanterns in dining rooms and terraces.'],
        ['Events', 'Decorative lighting for dinners, parties and celebrations.'],
        ['Bamboo structures', 'Lamps hung from pergolas and canopies for the evening.'],
        ['Seasons and special dates', 'Installations for a season or a specific celebration.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Lamp selection and layout for each space.',
        'Installation by our own team.',
        'Combined with bamboo structures and fabric decor.',
        'Pallet furniture and rugs to complete the space.',
      ],
      buyText: 'For hospitality and venues that want their own lamp installation.',
      hireText: 'For an event or a specific season.',
      ctaTitle: 'Let us talk about your space',
      ctaText: 'Tell us about the space and the atmosphere you want and we will suggest the lighting.',
    },
  },
  tents: {
    hero: 'bosque',
    layout: 'split',
    gallery: [],
    es: {
      title: 'Carpas elásticas y carpas stretch: fabricación, venta y alquiler',
      description: 'Carpas elásticas o carpas beduinas fabricadas por Stretch. Tejido flexible e impermeable que se monta en múltiples formas. Venta a medida y alquiler para eventos.',
      eyebrow: 'Carpas tensadas',
      h1: 'Carpas elásticas',
      lead: 'También llamadas carpas beduinas. Un tejido muy flexible e impermeable que se monta en una gran variedad de formas, para un evento o como instalación definitiva.',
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
      lead: 'Also known as Bedouin tents. A highly flexible, waterproof fabric that can be pitched in a wide variety of shapes, for a single event or as a permanent installation.',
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
