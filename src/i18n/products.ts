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
      title: 'Estructuras de bambú para eventos y espacios exteriores',
      description: 'Estructuras modulares de bambú con conectores metálicos de fabricación propia, una novedad mundial de Stretch. Pabellones, cubiertas y zonas de sombra para eventos, terrazas y espacios públicos. Venta y alquiler.',
      eyebrow: 'Producto principal',
      h1: 'Estructuras de bambú',
      lead: 'Bambú, tejido y nuestro propio sistema de conectores metálicos, una novedad a nivel mundial. Diseñamos cada estructura para su espacio, la fabricamos y la montamos.',
      formValue: 'Estructura de bambú',
      waTopic: 'estructuras de bambú',
      strip: [
        { label: 'Material', value: 'Bambú y tejido' },
        { label: 'Medidas', value: 'A medida' },
        { label: 'Uso', value: 'Temporal o permanente' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Cómo es una estructura de bambú de Stretch',
      intro: [
        'Trabajamos con cañas de bambú enteras, unidas con los conectores metálicos galvanizados que diseñamos y fabricamos nosotros. Sobre esa estructura se tensan lonas, lycras o tejidos pintados, según lo que tenga que hacer: dar sombra, cubrir una zona o decorar.',
        'No hay un modelo de catálogo cerrado. Cada estructura parte de las medidas del lugar, del uso que va a tener y del aspecto que se busca. Por eso empezamos siempre con un presupuesto.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Terrazas y azoteas', 'Pabellones y zonas cubiertas para hostelería o eventos privados.'],
        ['Plazas y calles', 'Cubiertas de sombra con lonas y velas sobre estructura de bambú.'],
        ['Eventos y festivales', 'Zonas lounge, barras y escenarios, al aire libre o en interiores.'],
        ['Instalaciones permanentes', 'Estructuras que se quedan montadas durante toda la temporada o de forma fija.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Diseño de la estructura a partir de las medidas y el uso previsto.',
        'Fabricación propia, con fábrica en Barcelos (Portugal).',
        'Sistema de conectores metálicos propio, una novedad a nivel mundial.',
        'Montaje por nuestro equipo.',
        'Venta para instalación propia o alquiler para un evento concreto.',
        'Combinación con lycras, lonas pintadas, iluminación y mobiliario.',
      ],
      buyText: 'Para terrazas, hoteles, espacios de eventos o cualquier lugar donde la estructura se vaya a quedar. Se fabrica a medida.',
      hireText: 'Para un evento con fecha y lugar. Te proponemos la estructura y te detallamos en el presupuesto lo que incluye.',
      ctaTitle: 'Diseñemos tu estructura de bambú',
      ctaText: 'Cuéntanos el lugar, las medidas aproximadas y para qué la quieres. Te respondemos con una propuesta.',
      pending: 'Por confirmar: las fotos de las estructuras con ventiladores y nebulización llevan una marca de edición con IA. Hacen falta los originales sin modificar para incluir esa solución.',
    },
    en: {
      title: 'Bamboo event structures and outdoor pavilions',
      description: 'Modular bamboo structures with steel connectors made in-house by Stretch, a world first. Pavilions, canopies and shade structures for events, terraces and public spaces. For sale or hire.',
      eyebrow: 'Main product',
      h1: 'Bamboo structures',
      lead: 'Bamboo, fabric and our own steel connector system, a world first. We design each structure for its site, build it and install it.',
      formValue: 'Bamboo structure',
      waTopic: 'bamboo structures',
      strip: [
        { label: 'Material', value: 'Bamboo and fabric' },
        { label: 'Sizes', value: 'Made to measure' },
        { label: 'Use', value: 'Temporary or permanent' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'What a Stretch bamboo structure is',
      intro: [
        'We work with whole bamboo poles joined by galvanised steel connectors that we design and make ourselves. Canvas, Lycra or painted fabric is then tensioned over the frame, depending on the job: shade, cover or decoration.',
        'There is no fixed catalogue model. Each structure starts from the site dimensions, how it will be used and the look you want, which is why every project begins with a quote.',
      ],
      usesTitle: 'Where they are used',
      uses: [
        ['Terraces and rooftops', 'Pavilions and covered areas for hospitality or private events.'],
        ['Squares and streets', 'Shade canopies with fabric and sails on a bamboo frame.'],
        ['Events and festivals', 'Lounge areas, bars and stages, outdoors or indoors.'],
        ['Permanent installations', 'Structures that stay up for the whole season or for good.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Structure design based on the site dimensions and intended use.',
        'In-house manufacturing at our factory in Barcelos, Portugal.',
        'Our own steel connector system, a world first.',
        'Installation by our own team.',
        'Purchase for your own site, or hire for a specific event.',
        'Combined with Lycra, painted canopies, lighting and furniture.',
      ],
      buyText: 'For terraces, hotels, event venues or any site where the structure will stay. Made to measure.',
      hireText: 'For an event with a date and a venue. We propose the structure and set out what is included in the quote.',
      ctaTitle: 'Let us design your bamboo structure',
      ctaText: 'Tell us the site, rough dimensions and what it is for. We will reply with a proposal.',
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
      pending: 'Faltan fotos de carpas elásticas: montajes de día y de noche, interiores y detalles de anclaje.',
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
  lycra: {
    hero: 'calleColores1',
    layout: 'full',
    gallery: ['calleColoresCenital', 'lycraSol', 'triangulos', 'calleRoja', 'calleAzul', 'calleNoche'],
    es: {
      title: 'Lycras tensadas y velas de sombra para eventos y espacios exteriores',
      description: 'Lycras tensadas de Stretch para sombra, protección de la lluvia y decoración. Velas para calles, terrazas y recintos de eventos, en varios colores y formas. Venta y alquiler.',
      eyebrow: 'Sombra y decoración textil',
      h1: 'Lycras y velas de sombra',
      lead: 'Tejido elástico tensado que da sombra, protege de la lluvia y cambia el aspecto de un espacio. Lo hay en varios colores y formas.',
      formValue: 'Lycras y sombra',
      waTopic: 'lycras y velas de sombra',
      strip: [
        { label: 'Función', value: 'Sombra y lluvia' },
        { label: 'Colores', value: 'Varios' },
        { label: 'Formas', value: 'Varios modelos' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'Sombra con forma',
      intro: [
        'Las lycras se tensan entre fachadas, mástiles, árboles o estructuras de bambú. Pueden cubrir una calle entera, formar figuras vistas desde arriba o rematar una carpa o un pabellón.',
        'Elegimos colores y disposición con el cliente según el espacio y lo que se quiere conseguir: más sombra, más color o un efecto concreto.',
      ],
      usesTitle: 'Dónde se usan',
      uses: [
        ['Calles y cascos históricos', 'Velas de colores entre fachadas para dar sombra en verano.'],
        ['Terrazas', 'Cubiertas de lycra sobre zonas de mesas, también alrededor de árboles y palmeras.'],
        ['Recintos de eventos y ferias', 'Figuras de lycra sobre zonas de paso y de estar.'],
        ['Decoración de eventos', 'Techos y piezas textiles que cambian el aspecto de un espacio.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Protección solar y contra la lluvia para exteriores.',
        'Varios colores y modelos.',
        'Diseño de la disposición según el espacio.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para ayuntamientos, comercios, hostelería o espacios que quieren sombra todos los veranos.',
      hireText: 'Para un evento, una feria o una temporada concreta.',
      ctaTitle: 'Cuéntanos qué espacio quieres cubrir',
      ctaText: 'Con unas fotos del lugar y las medidas aproximadas te proponemos colores y disposición.',
    },
    en: {
      title: 'Lycra shade sails and tensile fabric for events and outdoor spaces',
      description: 'Stretch Lycra shade sails for sun, rain and decoration. Sails for streets, terraces and event sites in a range of colours and shapes. For sale or hire.',
      eyebrow: 'Shade and textile decor',
      h1: 'Lycra and shade sails',
      lead: 'Tensioned stretch fabric that gives shade, keeps the rain off and changes how a space looks. Available in a range of colours and shapes.',
      formValue: 'Lycra and shade sails',
      waTopic: 'Lycra and shade sails',
      strip: [
        { label: 'Purpose', value: 'Sun and rain' },
        { label: 'Colours', value: 'Several' },
        { label: 'Shapes', value: 'Several models' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'Shade with shape',
      intro: [
        'Lycra is tensioned between facades, poles, trees or bamboo frames. It can cover a whole street, form patterns seen from above, or finish off a tent or pavilion.',
        'Colours and layout are chosen with the client to suit the space and the aim: more shade, more colour or a particular effect.',
      ],
      usesTitle: 'Where it is used',
      uses: [
        ['Streets and old towns', 'Coloured sails between facades for summer shade.'],
        ['Terraces', 'Lycra canopies over seating areas, including around trees and palms.'],
        ['Event sites and fairs', 'Lycra shapes over walkways and lounge areas.'],
        ['Event decor', 'Textile ceilings and pieces that change the look of a space.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Sun and rain protection for outdoor spaces.',
        'A range of colours and models.',
        'Layout designed for the space.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For councils, shops, hospitality or any space that wants shade every summer.',
      hireText: 'For an event, a fair or a specific season.',
      ctaTitle: 'Tell us which space you want to cover',
      ctaText: 'Send a few photos of the site and rough dimensions and we will suggest colours and a layout.',
    },
  },
  decor: {
    hero: 'ondas',
    layout: 'split',
    gallery: ['terrazaNoche', 'cupula', 'cuboInterior', 'bosque'],
    es: {
      title: 'Iluminación, escenografía y mobiliario para eventos',
      description: 'Linternas, escenografía textil, mobiliario de palés y alfombras de Stretch para completar estructuras de bambú, carpas y lycras en eventos y espacios.',
      eyebrow: 'Complementos y escenografía',
      h1: 'Iluminación y decoración',
      lead: 'Linternas, piezas de escenografía, mobiliario de palés y alfombras. Lo que convierte una estructura en un espacio para estar.',
      formValue: 'Iluminación y decoración',
      waTopic: 'iluminación y decoración',
      strip: [
        { label: 'Iluminación', value: 'Linternas' },
        { label: 'Escenografía', value: 'Textil, a medida' },
        { label: 'Mobiliario', value: 'Palés y alfombras' },
        { label: 'Modalidad', value: 'Venta o alquiler' },
      ],
      introTitle: 'El espacio completo',
      intro: [
        'Una estructura cubre; la iluminación y el mobiliario hacen que la gente se quede. Por eso lo proponemos junto con el bambú, las carpas o las lycras, o por separado para un espacio que ya tiene cubierta.',
        'En escenografía hacemos piezas textiles a medida: techos, paredes y recorridos de tejido tensado, como el laberinto de la cúpula o las ondas de colores de las fotos.',
      ],
      usesTitle: 'Qué incluye esta línea',
      uses: [
        ['Linternas', 'Iluminación decorativa colgada de estructuras y carpas, pensada para la noche.'],
        ['Escenografía', 'Instalaciones textiles a medida para eventos, ferias y espacios interiores o exteriores.'],
        ['Mobiliario de palés', 'Asientos y zonas lounge con palés y cojines.'],
        ['Alfombras', 'Para definir zonas de estar y de paso bajo las estructuras.'],
      ],
      factsTitle: 'Lo que ofrecemos',
      facts: [
        'Propuesta de iluminación y mobiliario junto con la estructura.',
        'Escenografía textil diseñada para cada evento.',
        'Montaje por nuestro equipo.',
        'Venta o alquiler.',
      ],
      buyText: 'Para hostelería y espacios que quieren su propia iluminación o mobiliario.',
      hireText: 'Para completar un evento, con o sin estructura de Stretch.',
      ctaTitle: 'Hablemos de tu evento',
      ctaText: 'Cuéntanos el espacio y el tipo de evento y te proponemos cómo vestirlo.',
      pending: 'Fotos por confirmar: farolillos en restaurantes (si son de Stretch), interior de la cúpula, tipi con palés y palés con marca Nam/Delta (permiso del cliente).',
    },
    en: {
      title: 'Event lighting, set design and furniture',
      description: 'Lanterns, textile set design, pallet furniture and rugs from Stretch to complete bamboo structures, stretch tents and Lycra at events and venues.',
      eyebrow: 'Extras and set design',
      h1: 'Lighting and decor',
      lead: 'Lanterns, set pieces, pallet furniture and rugs. What turns a structure into a place people want to stay.',
      formValue: 'Lighting and decor',
      waTopic: 'lighting and decor',
      strip: [
        { label: 'Lighting', value: 'Lanterns' },
        { label: 'Set design', value: 'Textile, bespoke' },
        { label: 'Furniture', value: 'Pallets and rugs' },
        { label: 'Options', value: 'Buy or hire' },
      ],
      introTitle: 'The whole space',
      intro: [
        'A structure gives cover; lighting and furniture make people stay. We propose them together with the bamboo, tents or Lycra, or on their own for a space that already has cover.',
        'For set design we make bespoke textile pieces: ceilings, walls and walk-through installations in tensioned fabric, like the dome maze or the coloured waves in the photos.',
      ],
      usesTitle: 'What this line includes',
      uses: [
        ['Lanterns', 'Decorative lighting hung from structures and tents, designed for the evening.'],
        ['Set design', 'Bespoke textile installations for events, fairs and indoor or outdoor spaces.'],
        ['Pallet furniture', 'Seating and lounge areas made with pallets and cushions.'],
        ['Rugs', 'To mark out seating and walkways under the structures.'],
      ],
      factsTitle: 'What we offer',
      facts: [
        'Lighting and furniture proposed together with the structure.',
        'Textile set design for each event.',
        'Installation by our own team.',
        'Purchase or hire.',
      ],
      buyText: 'For hospitality and venues that want their own lighting or furniture.',
      hireText: 'To complete an event, with or without a Stretch structure.',
      ctaTitle: 'Let us talk about your event',
      ctaText: 'Tell us about the space and the type of event and we will suggest how to dress it.',
    },
  },
};
