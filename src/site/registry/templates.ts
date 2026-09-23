import type { SegmentId, TemplateDef } from '../types';

/**
 * Registro central de templates.
 *
 * Um template é apenas uma composição de componentes já existentes:
 * criar um template novo não exige escrever componente novo.
 */
export const TEMPLATES: TemplateDef[] = [
  /* ---------------------------------------------------------------- */
  /* Restaurantes                                                      */
  /* ---------------------------------------------------------------- */
  {
    id: 'restaurant-modern',
    name: 'Restaurante Moderno',
    segment: 'restaurant',
    tier: 'Moderno',
    description:
      'Foto em tela cheia, cardápio em cartões e reserva sempre a um clique. Ideal para casas contemporaneas.',
    preset: 'modern',
    palette: {
      primary: '#b91c1c',
      secondary: '#fef2f2',
      accent: '#f59e0b',
      background: '#ffffff',
      foreground: '#1c1917',
      muted: '#78716c',
    },
    sections: [
      { componentId: 'navbar-01', data: { ctaLabel: 'Reservar', ctaAction: 'whatsapp' } },
      { componentId: 'hero-restaurant-01' },
      { componentId: 'features-01', data: { compact: true } },
      { componentId: 'menu-02' },
      { componentId: 'about-01', data: { imageSide: 'left' } },
      { componentId: 'gallery-01' },
      { componentId: 'testimonials-01' },
      { componentId: 'cta-01' },
      { componentId: 'contact-01' },
      { componentId: 'footer-01' },
    ],
  },
  {
    id: 'restaurant-premium',
    name: 'Restaurante Premium',
    segment: 'restaurant',
    tier: 'Premium',
    description:
      'Clima editorial com tipografia serifada, cardápio clássico e galeria deslizante. Para casas sofisticadas.',
    preset: 'premium',
    palette: {
      primary: '#7a1e1e',
      secondary: '#f4e7d3',
      accent: '#d4af37',
      background: '#fffdf9',
      foreground: '#1c1917',
      muted: '#7c6f64',
    },
    sections: [
      { componentId: 'navbar-02', data: { ctaLabel: 'Reservar', ctaAction: 'whatsapp', centered: true } },
      { componentId: 'hero-restaurant-02' },
      { componentId: 'about-02' },
      { componentId: 'menu-01' },
      { componentId: 'gallery-02' },
      { componentId: 'team-02' },
      { componentId: 'testimonials-02' },
      { componentId: 'cta-02', data: { primaryLabel: 'Reservar mesa', secondaryLabel: 'Como chegar', secondaryAction: 'map' } },
      { componentId: 'contact-02' },
      { componentId: 'footer-02' },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Clínicas                                                          */
  /* ---------------------------------------------------------------- */
  {
    id: 'clinic-modern',
    name: 'Clínica Moderna',
    segment: 'clinic',
    tier: 'Moderno',
    description:
      'Leve e acolhedora, com agendamento em destaque, especialidades em cartões e dúvidas frequentes.',
    preset: 'clean',
    palette: {
      primary: '#0d9488',
      secondary: '#ecfdf5',
      accent: '#0ea5e9',
      background: '#ffffff',
      foreground: '#0f172a',
      muted: '#64748b',
    },
    sections: [
      { componentId: 'navbar-01', data: { ctaLabel: 'Agendar', ctaAction: 'whatsapp' } },
      { componentId: 'hero-clinic-01' },
      { componentId: 'features-01', data: { compact: true } },
      { componentId: 'offers-01', data: { ctaLabel: 'Agendar consulta' } },
      { componentId: 'about-03' },
      { componentId: 'team-01' },
      { componentId: 'testimonials-01' },
      { componentId: 'faq-01' },
      { componentId: 'contact-02' },
      { componentId: 'footer-01' },
    ],
  },
  {
    id: 'clinic-premium',
    name: 'Clínica Premium',
    segment: 'clinic',
    tier: 'Premium',
    description:
      'Autoridade e sobriedade: narrativa institucional, corpo clinico em destaque e indicadores de confiança.',
    preset: 'elegant',
    palette: {
      primary: '#1e3a5f',
      secondary: '#f2f5f8',
      accent: '#b08968',
      background: '#fdfcfa',
      foreground: '#141b26',
      muted: '#6b7683',
    },
    sections: [
      { componentId: 'navbar-02', data: { ctaLabel: 'Agendar', ctaAction: 'whatsapp', centered: false } },
      { componentId: 'hero-02', data: { primaryLabel: 'Agendar consulta', secondaryLabel: 'Especialidades' } },
      { componentId: 'about-02' },
      { componentId: 'offers-02', data: { itemCtaLabel: 'Agendar' } },
      { componentId: 'team-02' },
      { componentId: 'stats-01' },
      { componentId: 'testimonials-02' },
      { componentId: 'faq-01' },
      { componentId: 'cta-02', data: { primaryLabel: 'Agendar consulta' } },
      { componentId: 'contact-01' },
      { componentId: 'footer-02' },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Prestadores de serviços                                           */
  /* ---------------------------------------------------------------- */
  {
    id: 'services-modern',
    name: 'Serviços Moderno',
    segment: 'services',
    tier: 'Moderno',
    description:
      'Focado em conversao: garantias no hero, serviços em cartões, prova social e contato em um clique.',
    preset: 'modern',
    palette: {
      primary: '#1d4ed8',
      secondary: '#eff6ff',
      accent: '#f97316',
      background: '#ffffff',
      foreground: '#0f172a',
      muted: '#64748b',
    },
    sections: [
      { componentId: 'navbar-01', data: { ctaLabel: 'Orçamento', ctaAction: 'whatsapp' } },
      {
        componentId: 'hero-02',
        data: {
          bullets: 'Orçamento sem custo | Equipe própria | Garantia no serviço',
          primaryLabel: 'Pedir orçamento',
          secondaryLabel: 'Ver serviços',
        },
      },
      { componentId: 'features-01', data: { compact: true } },
      { componentId: 'offers-01', data: { showPrice: true, ctaLabel: 'Pedir orçamento' } },
      { componentId: 'stats-01' },
      { componentId: 'testimonials-01' },
      { componentId: 'faq-01' },
      { componentId: 'cta-01' },
      { componentId: 'contact-02' },
      { componentId: 'footer-01' },
    ],
  },
  {
    id: 'services-premium',
    name: 'Serviços Premium',
    segment: 'services',
    tier: 'Premium',
    description:
      'Apresentação detalhada de cada serviço, equipe visível e tom de empresa consolidada.',
    preset: 'premium',
    palette: {
      primary: '#14532d',
      secondary: '#f2f6f1',
      accent: '#ca8a04',
      background: '#fffdf9',
      foreground: '#14201a',
      muted: '#6b7d70',
    },
    sections: [
      { componentId: 'navbar-02', data: { ctaLabel: 'Orçamento', ctaAction: 'whatsapp', centered: false } },
      { componentId: 'hero-02', data: { bullets: 'Vistoria técnica | Garantia formal | Prazo cumprido' } },
      { componentId: 'about-02' },
      { componentId: 'offers-02', data: { itemCtaLabel: 'Quero este serviço' } },
      { componentId: 'stats-01' },
      { componentId: 'team-01' },
      { componentId: 'testimonials-02' },
      { componentId: 'faq-01' },
      { componentId: 'cta-02', data: { primaryLabel: 'Pedir orçamento' } },
      { componentId: 'contact-01' },
      { componentId: 'footer-02' },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Lojas                                                             */
  /* ---------------------------------------------------------------- */
  {
    id: 'store-modern',
    name: 'Loja Moderna',
    segment: 'store',
    tier: 'Moderno',
    description:
      'Vitrine logo no topo, produtos com preço e pedido direto pelo WhatsApp.',
    preset: 'modern',
    palette: {
      primary: '#7c3aed',
      secondary: '#f5f3ff',
      accent: '#ec4899',
      background: '#ffffff',
      foreground: '#18181b',
      muted: '#6b7280',
    },
    sections: [
      { componentId: 'navbar-01', data: { ctaLabel: 'Chamar no WhatsApp', ctaAction: 'whatsapp' } },
      { componentId: 'hero-store-01' },
      { componentId: 'features-01', data: { compact: true } },
      { componentId: 'offers-04', data: { itemCtaLabel: 'Pedir' } },
      { componentId: 'gallery-02' },
      { componentId: 'testimonials-01' },
      { componentId: 'cta-01' },
      { componentId: 'contact-02' },
      { componentId: 'footer-01' },
    ],
  },
  {
    id: 'store-premium',
    name: 'Loja Premium',
    segment: 'store',
    tier: 'Premium',
    description:
      'Estetica de boutique: abertura editorial, curadoria em destaque e galeria em mosaico.',
    preset: 'elegant',
    palette: {
      primary: '#292524',
      secondary: '#f5f2ed',
      accent: '#a16207',
      background: '#fdfcfa',
      foreground: '#1c1917',
      muted: '#8a8178',
    },
    sections: [
      { componentId: 'navbar-02', data: { ctaLabel: 'Fale conosco', ctaAction: 'whatsapp', centered: true } },
      { componentId: 'hero-restaurant-02', data: { primaryLabel: 'Ver produtos', primaryAction: 'offers', secondaryLabel: 'WhatsApp', secondaryAction: 'whatsapp' } },
      { componentId: 'about-02' },
      { componentId: 'offers-04', data: { itemCtaLabel: 'Tenho interesse' } },
      { componentId: 'gallery-01' },
      { componentId: 'testimonials-02' },
      { componentId: 'cta-02', data: { primaryLabel: 'Falar com a loja' } },
      { componentId: 'contact-01' },
      { componentId: 'footer-02' },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Instrumentos Musicais                                            */
  /* ---------------------------------------------------------------- */
  {
    id: 'music-modern',
    name: 'Instrumentos Moderno',
    segment: 'music',
    tier: 'Moderno',
    description:
      'Vitrine de produtos em destaque, galeria de modelos e contato direto pelo WhatsApp. Ideal para lojas de gaitas e instrumentos.',
    preset: 'modern',
    palette: {
      primary: '#b45309',
      secondary: '#fef3c7',
      accent: '#1d4ed8',
      background: '#ffffff',
      foreground: '#1c1917',
      muted: '#78716c',
    },
    sections: [
      { componentId: 'navbar-01', data: { ctaLabel: 'Comprar agora', ctaAction: 'whatsapp' } },
      { componentId: 'hero-store-01' },
      { componentId: 'features-01', data: { compact: true } },
      { componentId: 'offers-04', data: { itemCtaLabel: 'Pedir' } },
      { componentId: 'gallery-01' },
      { componentId: 'testimonials-01' },
      { componentId: 'faq-01' },
      { componentId: 'cta-01' },
      { componentId: 'contact-02' },
      { componentId: 'footer-01' },
    ],
  },
  {
    id: 'music-premium',
    name: 'Instrumentos Premium',
    segment: 'music',
    tier: 'Premium',
    description:
      'Apresentação detalhada dos modelos, história da marca e curadoria de produtos. Para lojas especializadas e colecionadores.',
    preset: 'elegant',
    palette: {
      primary: '#292524',
      secondary: '#f5f0eb',
      accent: '#b45309',
      background: '#fdfcfa',
      foreground: '#1c1917',
      muted: '#8a8178',
    },
    sections: [
      { componentId: 'navbar-02', data: { ctaLabel: 'Fale conosco', ctaAction: 'whatsapp', centered: true } },
      { componentId: 'hero-02', data: { primaryLabel: 'Ver catálogo', primaryAction: 'offers', secondaryLabel: 'WhatsApp', secondaryAction: 'whatsapp' } },
      { componentId: 'about-02' },
      { componentId: 'offers-02', data: { itemCtaLabel: 'Tenho interesse' } },
      { componentId: 'gallery-02' },
      { componentId: 'stats-01' },
      { componentId: 'testimonials-02' },
      { componentId: 'faq-01' },
      { componentId: 'cta-02', data: { primaryLabel: 'Falar com a loja' } },
      { componentId: 'contact-01' },
      { componentId: 'footer-02' },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Institucional                                                     */
  /* ---------------------------------------------------------------- */
  {
    id: 'corporate-modern',
    name: 'Institucional Moderno',
    segment: 'corporate',
    tier: 'Moderno',
    description:
      'Estrutura clássica de site institucional: soluções, números, história e contato objetivo.',
    preset: 'corporate',
    palette: {
      primary: '#0f4c81',
      secondary: '#eef4fa',
      accent: '#14b8a6',
      background: '#ffffff',
      foreground: '#0f172a',
      muted: '#5b6b7f',
    },
    sections: [
      { componentId: 'navbar-01', data: { ctaLabel: 'Fale conosco', ctaAction: 'contact' } },
      { componentId: 'hero-02', data: { primaryLabel: 'Falar com um especialista', secondaryLabel: 'Nossas soluções' } },
      { componentId: 'features-01', data: { compact: true } },
      { componentId: 'offers-01' },
      { componentId: 'stats-01' },
      { componentId: 'about-01', data: { imageSide: 'right' } },
      { componentId: 'testimonials-01' },
      { componentId: 'faq-01' },
      { componentId: 'cta-01' },
      { componentId: 'contact-01' },
      { componentId: 'footer-01' },
    ],
  },
  {
    id: 'corporate-premium',
    name: 'Institucional Premium',
    segment: 'corporate',
    tier: 'Premium',
    description:
      'Abertura escura de impacto, narrativa institucional e apresentação da lideranca.',
    preset: 'dark',
    palette: {
      primary: '#38bdf8',
      secondary: '#1e293b',
      accent: '#a78bfa',
      background: '#0b1120',
      foreground: '#e2e8f0',
      muted: '#94a3b8',
    },
    sections: [
      { componentId: 'navbar-03', data: { ctaLabel: 'Fale conosco', ctaAction: 'contact' } },
      { componentId: 'hero-corporate-01' },
      { componentId: 'about-02' },
      { componentId: 'offers-03', data: { ctaLabel: 'Solicitar proposta' } },
      { componentId: 'stats-01' },
      { componentId: 'team-02' },
      { componentId: 'testimonials-02' },
      { componentId: 'faq-01' },
      { componentId: 'cta-02', data: { primaryLabel: 'Agendar conversa' } },
      { componentId: 'contact-02' },
      { componentId: 'footer-02', data: { dark: false } },
    ],
  },
];

export const TEMPLATE_REGISTRY: Record<string, TemplateDef> = Object.fromEntries(
  TEMPLATES.map((template) => [template.id, template]),
);

export function getTemplate(id: string): TemplateDef | undefined {
  return TEMPLATE_REGISTRY[id];
}

export function getTemplatesBySegment(segment: SegmentId): TemplateDef[] {
  return TEMPLATES.filter((template) => template.segment === segment);
}
