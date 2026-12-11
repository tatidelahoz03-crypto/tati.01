export type PortfolioCategory =
  | 'branding'
  | 'ilustraciones'
  | 'redes-sociales'
  | 'flyer';

export type FilterCategory = 'todas' | PortfolioCategory;

export interface CategoryOption {
  id: FilterCategory;
  label: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  client: string;
  year: string;
  summary: string;
  brief: string;
  deliverables: string[];
  artworkType:
    | 'logo-principal'
    | 'esencia-paleta'
    | 'empaques-stickers'
    | 'iconos-reposteria'
    | 'patrones-texturas'
    | 'sellos-botanicos'
    | 'post-antojo'
    | 'carrusel-esencia'
    | 'highlights-kit'
    | 'flyer-menu'
    | 'flyer-agradecimiento'
    | 'flyer-lanzamiento';
  featured?: boolean;
  palette: { name: string; hex: string }[];
}

export interface ServiceItem {
  number: string;
  category: PortfolioCategory;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  iconType: 'logo' | 'cupcake' | 'social' | 'package';
}

export const BRAND_PDF_PATH =
  '/assets/aistudio/BrandBook_SUKHA_5_paginas_redisenado_1bc1b37f.pdf';

export const PROFILE_PHOTO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_12.22.47_AM_e43c784b.jpeg';

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'branding', label: 'Branding' },
  { id: 'ilustraciones', label: 'Ilustraciones' },
  { id: 'redes-sociales', label: 'Redes Sociales' },
  { id: 'flyer', label: 'Flyer' },
];

export const BRAND_COLORS = [
  {
    name: 'Verde nube',
    hex: '#B7D1C0',
    role: 'Superficies suaves, sellos y ondas orgánicas',
    lightText: false,
  },
  {
    name: 'Salvia',
    hex: '#8CA996',
    role: 'Acentos botánicos, botones secundarios y detalles',
    lightText: false,
  },
  {
    name: 'Azul petróleo',
    hex: '#123244',
    role: 'Tipografía principal, contrastes y acciones clave',
    lightText: true,
  },
  {
    name: 'Marfil',
    hex: '#F8F6EE',
    role: 'Lienzo cálido editorial y aire visual',
    lightText: false,
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sukha-logo-principal',
    title: 'Identidad Visual & Logotipo SUKHA',
    category: 'branding',
    categoryLabel: 'Branding',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    featured: true,
    summary:
      'Logotipo principal sobre sello circular Verde nube y versiones adaptables claro/oscuro en Azul petróleo y Marfil.',
    brief:
      'Construcción integral del universo visual para SUKHA Cookies & Cakes: una marca de repostería artesanal, cercana y acogedora pensada para convertir pequeños antojos en momentos especiales.',
    deliverables: [
      'Logotipo principal e isotipo llama-corazón',
      'Versiones positiva y negativa (#F8F6EE / #123244)',
      'Manual de marca de 5 páginas',
      'Reglas de proporción y consistencia',
    ],
    artworkType: 'logo-principal',
    palette: [
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
  {
    id: 'sukha-iconos-lineales',
    title: 'Sistema de Ilustraciones Lineales',
    category: 'ilustraciones',
    categoryLabel: 'Ilustraciones',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    featured: true,
    summary:
      'Colección de 6 ilustraciones vectoriales de trazo limpio y redondeado: cupcakes, galletas, batidores, mangas, corazones y destellos.',
    brief:
      'Desarrollo de recursos gráficos ilustrados de estilo sutil, artesanal y reconocible para acompañar etiquetas, papel envoltorio y piezas digitales sin sobrecargar la composición.',
    deliverables: [
      '6 íconos ilustrados en trazo uniforme',
      'Variantes cromáticas en Azul petróleo y Salvia',
      'Biblioteca vectorial escalable para impresión',
    ],
    artworkType: 'iconos-reposteria',
    palette: [
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Salvia', hex: '#8CA996' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
  {
    id: 'sukha-post-antojo',
    title: 'Campaña Digital "Antojo del día"',
    category: 'redes-sociales',
    categoryLabel: 'Redes Sociales',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Pieza editorial para feed e historias con mensajes breves, jerarquía Playfair Display y llamada a la acción cálida.',
    brief:
      'Sistema de publicaciones limpias para redes sociales donde la respiración visual del fondo salvia suave resalta frases cercanas ("Un momento más dulce") y dirige hacia el catálogo.',
    deliverables: [
      'Plantilla principal "Antojo del día"',
      'Botón de conversión en tono Salvia',
      'Guía de tono cálido, alegre y cercano',
    ],
    artworkType: 'post-antojo',
    palette: [
      { name: 'Salvia', hex: '#8CA996' },
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Azul petróleo', hex: '#123244' },
    ],
  },
  {
    id: 'sukha-flyer-menu',
    title: 'Flyer Promocional & Carta Dulce',
    category: 'flyer',
    categoryLabel: 'Flyer',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Flyer vertical impreso y digital que combina ondas en Verde nube, ilustraciones de repostería y carta estructurada.',
    brief:
      'Diseño de pieza promocional para puntos de venta y difusión por WhatsApp, equilibrando amplio espacio en Marfil con tipografía editorial de alta legibilidad.',
    deliverables: [
      'Flyer A5 listo para impresión CMYK',
      'Adaptación vertical para difusión digital',
      'Jerarquía tipográfica de productos y precios',
    ],
    artworkType: 'flyer-menu',
    palette: [
      { name: 'Marfil', hex: '#F8F6EE' },
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Azul petróleo', hex: '#123244' },
    ],
  },
  {
    id: 'sukha-empaques-stickers',
    title: 'Empaques, Cajas & Stickers de Cierre',
    category: 'branding',
    categoryLabel: 'Branding',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Aplicaciones táctiles de marca: caja en Marfil y Verde nube con sello Azul petróleo, más stickers redondos para pedidos.',
    brief:
      'Traslado de la identidad visual a los puntos de contacto físicos del cliente para generar una experiencia de desempaque delicada y memorable.',
    deliverables: [
      'Diseño de caja plegable bicolor',
      'Stickers circulares en Verde nube (5 cm)',
      'Etiquetas de cierre para bolsas kraft y marfil',
    ],
    artworkType: 'empaques-stickers',
    palette: [
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
  {
    id: 'sukha-patrones-texturas',
    title: 'Patrones & Texturas para Envoltorio',
    category: 'ilustraciones',
    categoryLabel: 'Ilustraciones',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Trama modular repetible con corazones en Salvia y destellos en Azul petróleo sobre fondo salvia tenue.',
    brief:
      'Patrón continuo diseñado para papel seda envoltorio, guardas de cajas, fondos de historias y etiquetas complementarias.',
    deliverables: [
      'Módulo seamless en alta resolución',
      'Versión para papel envoltorio y papelería',
      'Combinación alternada de corazones y destellos',
    ],
    artworkType: 'patrones-texturas',
    palette: [
      { name: 'Salvia', hex: '#8CA996' },
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Verde nube', hex: '#B7D1C0' },
    ],
  },
  {
    id: 'sukha-esencia-paleta',
    title: 'Sistema Cromático & Esencia de Marca',
    category: 'branding',
    categoryLabel: 'Branding',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Definición de pilares de personalidad (Dulce, Cercana, Creativa, Confiable), promesa de marca y paleta principal.',
    brief:
      'Estructuración conceptual del BrandBook que guía cada decisión verbal y gráfica, asegurando coherencia entre Playfair Display y Montserrat.',
    deliverables: [
      'Arquitectura de esencia y promesa de marca',
      'Cuatro pilares de personalidad y tono',
      'Especificación hexadecimal y tipográfica',
    ],
    artworkType: 'esencia-paleta',
    palette: [
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Salvia', hex: '#8CA996' },
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
  {
    id: 'sukha-carrusel-esencia',
    title: 'Carrusel Editorial & Frases de Marca',
    category: 'redes-sociales',
    categoryLabel: 'Redes Sociales',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Serie de láminas cuadradas para Instagram centradas en storytelling artesanal, pausas dulces y conexión emocional.',
    brief:
      'Formato carrusel pensado para retención y guardados en Instagram, alternando tipografía serif en cursiva con iconografía de trazo fino.',
    deliverables: [
      'Secuencia de 4 slides 1080×1080 px',
      'Composición aireada sobre Marfil y Salvia',
      'Micro-copys alineados al tono de marca',
    ],
    artworkType: 'carrusel-esencia',
    palette: [
      { name: 'Marfil', hex: '#F8F6EE' },
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Azul petróleo', hex: '#123244' },
    ],
  },
  {
    id: 'sukha-flyer-agradecimiento',
    title: 'Flyer Tarjeta de Agradecimiento',
    category: 'flyer',
    categoryLabel: 'Flyer',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Insert flyer A6 para incluir dentro de cada caja de pedido con mensaje de bienvenida y patrón artesanal al reverso.',
    brief:
      'Pieza impresa de alto valor afectivo que refuerza la recompra y la recordación de marca en cada entrega a domicilio.',
    deliverables: [
      'Tiro y retiro en formato A6',
      'Integración de sello circular y patrón de destellos',
      'Guía de cuidado para postres artesanales',
    ],
    artworkType: 'flyer-agradecimiento',
    palette: [
      { name: 'Marfil', hex: '#F8F6EE' },
      { name: 'Salvia', hex: '#8CA996' },
      { name: 'Azul petróleo', hex: '#123244' },
    ],
  },
  {
    id: 'sukha-highlights-kit',
    title: 'Kit de Portadas para Historias Destacadas',
    category: 'redes-sociales',
    categoryLabel: 'Redes Sociales',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Sistema de portadas circulares para perfil de Instagram con los recursos gráficos ilustrados de repostería.',
    brief:
      'Organización visual de las historias destacadas (Cupcakes, Galletas, Pedidos y Esencia) para mantener un perfil armónico desde el primer vistazo.',
    deliverables: [
      'Set de 6 portadas circulares en Verde nube',
      'Iconografía centrada en Azul petróleo',
      'Guía de nomenclatura breve para perfil',
    ],
    artworkType: 'highlights-kit',
    palette: [
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
  {
    id: 'sukha-sellos-botanicos',
    title: 'Viñetas, Sellos y Emblemas Lineales',
    category: 'ilustraciones',
    categoryLabel: 'Ilustraciones',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Exploración de emblemas minimalistas e isotipos alternativos basados en la llama-corazón y trazos de pastelería.',
    brief:
      'Variaciones gráficas listas para grabado en sellos de caucho, cintas de tela y stickers transparentes sobre empaques claros u oscuros.',
    deliverables: [
      'Emblema lineal para sello de tinta',
      'Monogramas circulares monocromáticos',
      'Archivos vectoriales editables',
    ],
    artworkType: 'sellos-botanicos',
    palette: [
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
  {
    id: 'sukha-flyer-lanzamiento',
    title: 'Flyer Digital Edición Especial',
    category: 'flyer',
    categoryLabel: 'Flyer',
    client: 'SUKHA Cookies & Cakes',
    year: '2026',
    summary:
      'Pieza promocional de lanzamiento estacional diseñada con retícula modular, contraste Azul petróleo y acento Salvia.',
    brief:
      'Flyer orientado a campañas puntuales de temporada, pensado para leerse en segundos en pantalla móvil sin perder calidez editorial.',
    deliverables: [
      'Flyer vertical 1080×1350 px',
      'Variante horizontal para banners web',
      'Bloque destacado de pedido directo',
    ],
    artworkType: 'flyer-lanzamiento',
    palette: [
      { name: 'Azul petróleo', hex: '#123244' },
      { name: 'Verde nube', hex: '#B7D1C0' },
      { name: 'Marfil', hex: '#F8F6EE' },
    ],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01.',
    category: 'branding',
    title: 'Branding & BrandBook',
    subtitle: 'Identidad visual coherente y memorable',
    description:
      'Construcción completa del universo gráfico de tu marca: desde la esencia y personalidad hasta el manual de identidad listo para aplicar.',
    deliverables: [
      'Logotipo principal y versiones claro / oscuro',
      'Paleta cromática y jerarquía tipográfica',
      'Esencia, promesa y tono de comunicación',
      'Manual de marca (BrandBook) descargable',
    ],
    iconType: 'logo',
  },
  {
    number: '02.',
    category: 'ilustraciones',
    title: 'Ilustraciones & Patrones',
    subtitle: 'Recursos gráficos artesanales a medida',
    description:
      'Iconografía lineal personalizada y tramas repetibles pensadas para dar reconocimiento inmediato a tu marca en físico y digital.',
    deliverables: [
      'Colección de ilustraciones lineales propias',
      'Patrones y texturas para papel envoltorio',
      'Sellos visuales y viñetas decorativas',
      'Archivos vectoriales listos para imprenta',
    ],
    iconType: 'cupcake',
  },
  {
    number: '03.',
    category: 'redes-sociales',
    title: 'Contenido para Redes Sociales',
    subtitle: 'Diseños limpios que conectan e invitan',
    description:
      'Sistemas de plantillas y campañas editoriales con mensajes breves, respiración visual y estética armónica para Instagram y canales digitales.',
    deliverables: [
      'Piezas de campaña y carruseles para feed',
      'Historias y portadas de destacados',
      'Dirección de arte y copys visuales',
      'Calendario estético coherente',
    ],
    iconType: 'social',
  },
  {
    number: '04.',
    category: 'flyer',
    title: 'Flyers, Empaques & Etiquetas',
    subtitle: 'La marca en acción en cada punto de contacto',
    description:
      'Piezas promocionales impresas y digitales, diseño de cajas, tarjetas de agradecimiento y stickers redondos para cerrar pedidos.',
    deliverables: [
      'Flyers promocionales y cartas de productos',
      'Diseño de cajas y bolsas de marca',
      'Stickers redondos y etiquetas de cierre',
      'Tarjetas insert de agradecimiento',
    ],
    iconType: 'package',
  },
];
