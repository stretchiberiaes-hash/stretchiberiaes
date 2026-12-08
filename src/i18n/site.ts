// Datos de empresa y rutas. Todo lo que aparece aquí está verificado en
// stretch.pt o confirmado por Stretch (ver documento maestro). No añadir
// datos sin confirmar.

export type Lang = 'es' | 'en';

export const company = {
  name: 'Stretch Organic Structures',
  shortName: 'Stretch',
  phone: '+351 917 224 866',
  phoneHref: 'tel:+351917224866',
  // WhatsApp por idioma: la web española usa el móvil de España (confirmado
  // por Xana el 8 dic 2026); la inglesa mantiene el de Portugal.
  whatsapp: {
    es: { display: '+34 697 774 602', url: 'https://wa.me/34697774602' },
    en: { display: '+351 917 224 866', url: 'https://wa.me/351917224866' },
  },
  // Email actual publicado en stretch.pt. Cambiar a info@stretchiberia.es
  // cuando el buzón de IONOS esté activo.
  email: 'stretch.iberia@gmail.com',
  factory: 'Barcelos, Portugal',
  office: 'Seixal, Portugal',
  sameAs: [
    'https://www.facebook.com/stretch.iberia',
    'https://www.youtube.com/@stretch.portugal',
    'https://www.stretch.pt/',
  ],
};

// Mapa de páginas: cada clave tiene su URL en cada idioma.
export const routes = {
  home: { es: '/es/', en: '/en/' },
  bamboo: { es: '/es/estructuras-bambu/', en: '/en/bamboo-structures/' },
  tents: { es: '/es/carpas-elasticas/', en: '/en/stretch-tents/' },
  sale: { es: '/es/venta-carpas/', en: '/en/stretch-tents-for-sale/' },
  hire: { es: '/es/alquiler-carpas/', en: '/en/stretch-tent-hire/' },
  projects: { es: '/es/proyectos/', en: '/en/projects/' },
  about: { es: '/es/sobre-stretch/', en: '/en/about/' },
  quote: { es: '/es/presupuesto/', en: '/en/quote/' },
  contact: { es: '/es/contacto/', en: '/en/contact/' },
  legal: { es: '/es/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/es/privacidad/', en: '/en/privacy/' },
  cookies: { es: '/es/cookies/', en: '/en/cookies/' },
} as const;

export type RouteKey = keyof typeof routes;

export const ui = {
  es: {
    nav: [
      ['bamboo', 'Estructuras de bambú'],
      ['tents', 'Carpas elásticas'],
      ['sale', 'Venta'],
      ['hire', 'Alquiler'],
      ['projects', 'Proyectos'],
      ['about', 'Sobre Stretch'],
    ] as [RouteKey, string][],
    cta: 'Pedir presupuesto',
    menu: 'Menú',
    other: 'EN',
    otherLabel: 'English',
    whatsapp: 'Escríbenos por WhatsApp',
    whatsappShort: 'WhatsApp',
    whatsappText: 'Hola, quiero información sobre',
    footerLine: 'Estructuras de bambú y carpas elásticas, fabricadas a medida.',
    factory: 'Fábrica',
    office: 'Oficina',
    contact: 'Contacto',
    legal: 'Legal',
    legalLinks: [
      ['legal', 'Aviso legal'],
      ['privacy', 'Privacidad'],
      ['cookies', 'Cookies'],
    ] as [RouteKey, string][],
    pt: 'Versão em português',
    preview: 'Vista previa privada. Contenido y fotos en preparación.',
    photoPending: 'Foto pendiente',
    skip: 'Saltar al contenido',
  },
  en: {
    nav: [
      ['bamboo', 'Bamboo structures'],
      ['tents', 'Stretch tents'],
      ['sale', 'Buy'],
      ['hire', 'Hire'],
      ['projects', 'Projects'],
      ['about', 'About'],
    ] as [RouteKey, string][],
    cta: 'Request a quote',
    menu: 'Menu',
    other: 'ES',
    otherLabel: 'Español',
    whatsapp: 'Message us on WhatsApp',
    whatsappShort: 'WhatsApp',
    whatsappText: 'Hello, I would like information about',
    footerLine: 'Bamboo structures and stretch tents, made to measure.',
    factory: 'Factory',
    office: 'Office',
    contact: 'Contact',
    legal: 'Legal',
    legalLinks: [
      ['legal', 'Legal notice'],
      ['privacy', 'Privacy'],
      ['cookies', 'Cookies'],
    ] as [RouteKey, string][],
    pt: 'Versão em português',
    preview: 'Private preview. Content and photos in progress.',
    photoPending: 'Photo pending',
    skip: 'Skip to content',
  },
};

export const url = (key: RouteKey, lang: Lang) => routes[key][lang];

// Enlace de WhatsApp con mensaje inicial opcional.
export const waLink = (lang: Lang, text?: string) =>
  company.whatsapp[lang].url + (text ? `?text=${encodeURIComponent(text)}` : '');
