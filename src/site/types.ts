/**
 * Tipos do "site runtime".
 *
 * Este arquivo (e toda a pasta src/site) é copiado para dentro dos projetos
 * exportados. Portanto NÃO pode importar nada de fora de src/site.
 */

/* ------------------------------------------------------------------ */
/* Segmentos                                                           */
/* ------------------------------------------------------------------ */

export type SegmentId =
  | 'restaurant'
  | 'clinic'
  | 'services'
  | 'store'
  | 'corporate'
  | 'music';

export interface Segment {
  id: SegmentId;
  name: string;
  /** Plural usado em textos da interface. */
  description: string;
  icon: string;
  /** Tipo de schema.org sugerido para o segmento. */
  schemaType: SchemaType;
  /** Rótulo que o segmento da' as suas "ofertas" (Serviços, Pratos, Produtos...). */
  offerLabel: string;
  accent: string;
}

export type SchemaType =
  | 'Restaurant'
  | 'MedicalBusiness'
  | 'LocalBusiness'
  | 'Store'
  | 'Organization'
  | 'MusicStore';

/* ------------------------------------------------------------------ */
/* Conteúdo da empresa                                                 */
/* ------------------------------------------------------------------ */

export interface OpeningHour {
  id: string;
  label: string;
  value: string;
}

export interface Company {
  name: string;
  /** Frase curta, usada em heros e no footer. */
  tagline: string;
  description: string;
  logo: string;
  city: string;
  state: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  currentSite: string;
  hours: OpeningHour[];
}

/* ------------------------------------------------------------------ */
/* Branding / design                                                   */
/* ------------------------------------------------------------------ */

export type PresetId =
  | 'minimal'
  | 'modern'
  | 'premium'
  | 'elegant'
  | 'corporate'
  | 'creative'
  | 'dark'
  | 'clean';

export interface Branding {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  preset: PresetId;
}

/* ------------------------------------------------------------------ */
/* Coleções de conteúdo reutilizavel                                   */
/* ------------------------------------------------------------------ */

export interface OfferItem {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  icon: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
}

export interface MenuGroup {
  id: string;
  title: string;
  items: MenuItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  photo: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

/**
 * Pools de conteúdo compartilhados entre todas as seções.
 * E' aqui que mora o conteúdo do cliente — nunca dentro do componente.
 */
export interface ContentLibrary {
  offers: OfferItem[];
  menu: MenuGroup[];
  team: TeamMember[];
  testimonials: Testimonial[];
  faq: FaqItem[];
  gallery: GalleryImage[];
  stats: StatItem[];
  features: FeatureItem[];
}

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */

export interface Seo {
  title: string;
  description: string;
  ogImage: string;
  keywords: string[];
  schemaType: SchemaType;
}

/* ------------------------------------------------------------------ */
/* Estrutura                                                           */
/* ------------------------------------------------------------------ */

/** Dados locais de uma instancia de seção (título, eyebrow, CTA...). */
export type SectionData = Record<string, string | number | boolean>;

export interface SectionInstance {
  /** Id da instancia — estavel mesmo trocando o design. */
  id: string;
  /** Chave no component registry, ex: "hero-restaurant-01". */
  componentId: string;
  enabled: boolean;
  data: SectionData;
}

export interface SiteData {
  company: Company;
  branding: Branding;
  seo: Seo;
  content: ContentLibrary;
  template: {
    segment: SegmentId;
    id: string;
  };
  sections: SectionInstance[];
}

/* ------------------------------------------------------------------ */
/* Contrato dos componentes de seção                                   */
/* ------------------------------------------------------------------ */

export interface NavLink {
  label: string;
  href: string;
}

/**
 * Dados derivados que o renderer calcula uma única vez e injeta em
 * todas as seções (evita que cada componente consulte o registry).
 */
export interface SectionRuntime {
  nav: NavLink[];
  segment: Segment;
}

export interface SectionProps {
  /** Copia local desta instancia. */
  data: SectionData;
  /** Todo o restante dos dados do cliente. */
  site: SiteData;
  runtime: SectionRuntime;
}

export type SectionType =
  | 'navbar'
  | 'hero'
  | 'about'
  | 'features'
  | 'offers'
  | 'menu'
  | 'gallery'
  | 'team'
  | 'stats'
  | 'testimonials'
  | 'faq'
  | 'cta'
  | 'contact'
  | 'footer';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'image'
  | 'boolean'
  | 'select';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  help?: string;
  options?: { label: string; value: string }[];
}

export type CollectionKey = keyof ContentLibrary;

export interface SectionMeta {
  id: string;
  name: string;
  type: SectionType;
  /** Descrição curta do layout — aparece no seletor "Trocar design". */
  style: string;
  /** 'all' = serve qualquer segmento. */
  segments: SegmentId[] | 'all';
  fields: FieldDef[];
  defaults: SectionData;
  /** Coleções de conteúdo que esta seção consome. */
  collections?: CollectionKey[];
}

export interface SectionEntry {
  meta: SectionMeta;
  Component: (props: SectionProps) => React.ReactElement | null;
}

/* ------------------------------------------------------------------ */
/* Templates                                                           */
/* ------------------------------------------------------------------ */

export interface TemplateSectionRef {
  componentId: string;
  data?: SectionData;
}

export interface TemplateDef {
  id: string;
  name: string;
  segment: SegmentId;
  /** "Moderno" | "Premium" | ... */
  tier: string;
  description: string;
  preset: PresetId;
  /** Paleta sugerida caso o cliente não tenha identidade definida. */
  palette: Omit<Branding, 'preset'>;
  sections: TemplateSectionRef[];
}
