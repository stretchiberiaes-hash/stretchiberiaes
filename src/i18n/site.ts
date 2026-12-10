// Datos de empresa y rutas. Todo lo que aparece aquí está verificado en
// stretch.pt, en el catálogo de Stretch o confirmado por Xana (ver documento
// maestro). No añadir datos sin confirmar.

export type Lang = 'es' | 'en';

// Teléfono comercial único (confirmado por Xana el 8 dic 2026): se usa para
// llamadas y WhatsApp en todas las páginas y en los dos idiomas.
const PHONE_E164 = '+34697774602';

export const company = {
  name: 'Stretch Organic Structures',
  shortName: 'Stretch',
  phone: '+34 697 774 602',
  phoneE164: PHONE_E164,
  phoneHref: `tel:${PHONE_E164}`,
  // Teléfono de Portugal (pedido por Xana el 10 dic 2026). Solo en el pie y en Contacto, debajo del de España.
  phone2: '+351 917 224 866',
  phone2Href: 'tel:+351917224866',
  whatsappBase: `https://wa.me/${PHONE_E164.replace('+', '')}`,
  // Email confirmado. Cambiar a info@stretchiberia.es si se crea ese buzón.
  email: 'stretchiberiaes@gmail.com',
  // Datos legales (tarjeta de empresa del IRN, enviada por Xana el 8 dic 2026).
  legalName: 'STRETCH - UNIPESSOAL LDA',
  nipc: '518328180',
  address: {
    street: 'Rua D. Dinis, Lote 442',
    postalCode: '2865-636',
    locality: 'Fernão Ferro',
    municipality: 'Seixal',
    country: 'Portugal',
  },
  factory: 'Braga, Portugal',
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
  bamboo: { es: '/es/sistemas-modulares-bambu/', en: '/en/modular-bamboo-systems/' },
  decoration: { es: '/es/decoracion/', en: '/en/decoration/' },
  tents: { es: '/es/tiendas-beduinas/', en: '/en/stretch-tents/' },
  lycra: { es: '/es/decoracion/textiles-tensados/', en: '/en/decoration/tensioned-fabric/' },
  decor: { es: '/es/decoracion/lamparas-iluminacion/', en: '/en/decoration/lighting/' },
  sale: { es: '/es/venta-carpas/', en: '/en/stretch-tents-for-sale/' },
  hire: { es: '/es/alquiler-carpas/', en: '/en/stretch-tent-hire/' },
  projects: { es: '/es/proyectos/', en: '/en/projects/' },
  about: { es: '/es/sobre-stretch/', en: '/en/about/' },
  faq: { es: '/es/preguntas-frecuentes/', en: '/en/faq/' },
  quote: { es: '/es/presupuesto/', en: '/en/quote/' },
  contact: { es: '/es/contacto/', en: '/en/contact/' },
  legal: { es: '/es/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/es/privacidad/', en: '/en/privacy/' },
  cookies: { es: '/es/cookies/', en: '/en/cookies/' },
} as const;

export type RouteKey = keyof typeof routes;
export type ProductKey = 'bamboo' | 'tents' | 'lycra' | 'decor';
// Orden de importancia comercial (Stretch, 10 dic 2026: las tiendas beduinas primero).
export const productKeys: ProductKey[] = ['tents', 'bamboo', 'lycra', 'decor'];

export const ui = {
  es: {
    products: 'Productos',
    decorationLabel: 'Decoración',
    decorationNav: [
      ['decoration', 'Toda la decoración'],
      ['lycra', 'Decoración textil tensada'],
      ['decor', 'Luminarias'],
    ] as [RouteKey, string][],
    topNav: [
      ['tents', 'Tiendas beduinas'],
      ['bamboo', 'Bambú modular'],
    ] as [RouteKey, string][],
    productNav: [
      ['tents', 'Tiendas beduinas Stretch'],
      ['bamboo', 'Sistemas modulares de bambú'],
      ['lycra', 'Decoración textil tensada'],
      ['decor', 'Luminarias'],
    ] as [RouteKey, string][],
    nav: [
      ['projects', 'Proyectos'],
      ['about', 'Sobre Stretch'],
      ['contact', 'Contacto'],
    ] as [RouteKey, string][],
    moreNav: [
      ['sale', 'Fabricación y venta'],
      ['hire', 'Alquiler'],
      ['faq', 'Preguntas frecuentes'],
    ] as [RouteKey, string][],
    more: 'Más',
    cta: 'Pedir presupuesto',
    ctaShort: 'Presupuesto',
    call: 'Llamar',
    phones: 'Teléfonos',
    spain: 'España',
    portugal: 'Portugal',
    menu: 'Menú',
    other: 'EN',
    otherLabel: 'English',
    whatsapp: 'Contactar por WhatsApp',
    whatsappShort: 'WhatsApp',
    whatsappHello: 'Hola, os escribo desde la web de Stretch.',
    whatsappAbout: 'Me interesa:',
    footerLine: 'Tiendas beduinas Stretch, sistemas modulares de bambú, decoración textil tensada y luminarias. Diseño, fabricación y montaje propios.',
    factory: 'Fábrica',
    office: 'Oficina',
    contact: 'Contacto',
    company: 'Empresa',
    legal: 'Legal',
    companyLinks: [
      ['about', 'Sobre Stretch'],
      ['projects', 'Proyectos'],
      ['faq', 'Preguntas frecuentes'],
      ['contact', 'Contacto'],
    ] as [RouteKey, string][],
    legalLinks: [
      ['legal', 'Aviso legal'],
      ['privacy', 'Privacidad'],
      ['cookies', 'Cookies'],
    ] as [RouteKey, string][],
    pt: 'Versão em português (stretch.pt)',
    preview: 'Vista previa privada. No está publicada.',
    photoPending: 'Foto pendiente',
    skip: 'Saltar al contenido',
    home: 'Inicio',
  },
  en: {
    products: 'Products',
    decorationLabel: 'Decoration',
    decorationNav: [
      ['decoration', 'All decoration'],
      ['lycra', 'Tensioned fabric decor'],
      ['decor', 'Luminarias'],
    ] as [RouteKey, string][],
    topNav: [
      ['tents', 'Bedouin tents'],
      ['bamboo', 'Modular bamboo'],
    ] as [RouteKey, string][],
    productNav: [
      ['tents', 'Stretch Bedouin tents'],
      ['bamboo', 'Modular bamboo systems'],
      ['lycra', 'Tensioned fabric decor'],
      ['decor', 'Luminarias'],
    ] as [RouteKey, string][],
    nav: [
      ['projects', 'Projects'],
      ['about', 'About'],
      ['contact', 'Contact'],
    ] as [RouteKey, string][],
    moreNav: [
      ['sale', 'Manufacturing and sales'],
      ['hire', 'Hire'],
      ['faq', 'FAQ'],
    ] as [RouteKey, string][],
    more: 'More',
    cta: 'Request a quote',
    ctaShort: 'Get a quote',
    call: 'Call',
    phones: 'Phones',
    spain: 'Spain',
    portugal: 'Portugal',
    menu: 'Menu',
    other: 'ES',
    otherLabel: 'Español',
    whatsapp: 'Contact us on WhatsApp',
    whatsappShort: 'WhatsApp',
    whatsappHello: 'Hello, I am writing from the Stretch website.',
    whatsappAbout: 'I am interested in:',
    footerLine: 'Stretch Bedouin tents, modular bamboo systems, tensioned fabric decor and luminarias. Designed, made and installed by us.',
    factory: 'Factory',
    office: 'Office',
    contact: 'Contact',
    company: 'Company',
    legal: 'Legal',
    companyLinks: [
      ['about', 'About Stretch'],
      ['projects', 'Projects'],
      ['faq', 'FAQ'],
      ['contact', 'Contact'],
    ] as [RouteKey, string][],
    legalLinks: [
      ['legal', 'Legal notice'],
      ['privacy', 'Privacy'],
      ['cookies', 'Cookies'],
    ] as [RouteKey, string][],
    pt: 'Versão em português (stretch.pt)',
    preview: 'Private preview. Not published.',
    photoPending: 'Photo pending',
    skip: 'Skip to content',
    home: 'Home',
  },
};

export const url = (key: RouteKey, lang: Lang) => routes[key][lang];

// Enlace del formulario con el producto y la modalidad ya elegidos.
export const quoteUrl = (lang: Lang, product?: string, mode?: string) => {
  const q = new URLSearchParams();
  if (product) q.set('producto', product);
  if (mode) q.set('modo', mode);
  const s = q.toString();
  return routes.quote[lang] + (s ? `?${s}` : '');
};

// Enlace de WhatsApp con un mensaje inicial adaptado a la página.
export const waLink = (lang: Lang, topic?: string) => {
  const t = ui[lang];
  const text = topic ? `${t.whatsappHello} ${t.whatsappAbout} ${topic}.` : t.whatsappHello;
  return `${company.whatsappBase}?text=${encodeURIComponent(text)}`;
};
