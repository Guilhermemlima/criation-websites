import type {
  Company,
  ContentLibrary,
  SectionData,
  SegmentId,
  Seo,
} from '@/site/types';
import { getSegment } from '@/site/registry/segments';
import { getSectionMeta } from '@/site/registry/sections';
import { getContentPack } from './packs';
import { interpolate, uid } from '../utils';

function vars(company: Company): Record<string, string> {
  return {
    name: company.name || 'Sua Empresa',
    city: company.city || 'sua cidade',
    tagline: company.tagline || '',
  };
}

/**
 * Monta as coleções de conteúdo do projeto a partir do pacote do segmento.
 * As imagens ficam vazias de proposito — o placeholder do componente assume.
 */
export function buildContentLibrary(
  segment: SegmentId,
  company: Company,
): ContentLibrary {
  const pack = getContentPack(segment);
  const v = vars(company);

  return {
    offers: pack.offers.map((offer) => ({
      id: uid('offer'),
      title: interpolate(offer.title, v),
      description: interpolate(offer.description, v),
      price: offer.price,
      image: '',
      icon: offer.icon,
    })),
    menu: pack.menu.map((group) => ({
      id: uid('grp'),
      title: group.title,
      items: group.items.map((item) => ({
        id: uid('item'),
        name: item.name,
        description: interpolate(item.description, v),
        price: item.price,
      })),
    })),
    team: pack.team.map((member) => ({
      id: uid('member'),
      name: member.name,
      role: member.role,
      bio: interpolate(member.bio, v),
      photo: '',
    })),
    testimonials: pack.testimonials.map((item) => ({
      id: uid('depo'),
      name: item.name,
      role: item.role,
      text: interpolate(item.text, v),
      rating: 5,
      photo: '',
    })),
    faq: pack.faq.map((item) => ({
      id: uid('faq'),
      question: interpolate(item.question, v),
      answer: interpolate(item.answer, v),
    })),
    gallery: pack.galleryAlts.map((alt) => ({
      id: uid('img'),
      src: '',
      alt: interpolate(alt, v),
    })),
    stats: pack.stats.map((stat) => ({
      id: uid('stat'),
      value: stat.value,
      label: interpolate(stat.label, v),
    })),
    features: pack.features.map((feature) => ({
      id: uid('feat'),
      title: interpolate(feature.title, v),
      description: interpolate(feature.description, v),
      icon: feature.icon,
    })),
  };
}

export function buildCompanyDefaults(
  segment: SegmentId,
  company: Partial<Company>,
): Company {
  const pack = getContentPack(segment);
  const base: Company = {
    name: '',
    tagline: '',
    description: '',
    logo: '',
    city: '',
    state: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    instagram: '',
    facebook: '',
    currentSite: '',
    hours: [],
    ...company,
  } as Company;

  const v = vars(base);
  return {
    ...base,
    tagline: base.tagline || interpolate(pack.tagline, v),
    description: base.description || interpolate(pack.description, v),
    hours: base.hours?.length
      ? base.hours
      : pack.hours.map((hour) => ({ id: uid('hour'), ...hour })),
  };
}

export function buildSeo(segment: SegmentId, company: Company): Seo {
  const pack = getContentPack(segment);
  const meta = getSegment(segment);
  const v = vars(company);

  return {
    title: `${company.name || 'Sua Empresa'} | ${interpolate(pack.tagline, v)}`,
    description: interpolate(pack.description, v).slice(0, 158),
    ogImage: '',
    keywords: pack.keywords.map((k) => interpolate(k, v)).filter(Boolean),
    schemaType: meta.schemaType,
  };
}

/**
 * Preenche os campos de texto de uma seção com conteúdo coerente.
 * Campos já preenchidos pelo usuário são preservados.
 */
export function generateSectionData(
  componentId: string,
  segment: SegmentId,
  company: Company,
  current: SectionData = {},
): SectionData {
  const meta = getSectionMeta(componentId);
  if (!meta) return current;

  const pack = getContentPack(segment);
  const segmentMeta = getSegment(segment);
  const v = vars(company);
  const generated: SectionData = { ...meta.defaults, ...current };

  const set = (key: string, value: string) => {
    if (!value) return;
    if (!meta.fields.some((f) => f.key === key)) return;
    if (generated[key]) return;
    generated[key] = value;
  };

  switch (meta.type) {
    case 'hero':
      set('eyebrow', interpolate(pack.hero.eyebrow, v));
      set('pill', interpolate(pack.hero.pill, v));
      set('title', interpolate(pack.hero.title, v));
      set('subtitle', interpolate(pack.hero.subtitle, v));
      set('signature', company.city ? `${company.city}` : '');
      break;
    case 'about':
      set('title', interpolate(pack.about.title, v));
      set('text', interpolate(pack.about.text, v));
      set('textSecondary', interpolate(pack.about.textSecondary, v));
      set('quote', interpolate(pack.about.quote, v));
      set('quoteAuthor', company.name);
      break;
    case 'offers':
      set('eyebrow', segmentMeta.offerLabel);
      set('title', interpolate(pack.offersIntro.title, v));
      set('description', interpolate(pack.offersIntro.description, v));
      break;
    case 'menu':
      set('title', interpolate(pack.offersIntro.title, v));
      set('description', interpolate(pack.offersIntro.description, v));
      break;
    case 'features':
      set('title', 'Por que escolher a gente');
      set('description', '');
      break;
    case 'cta':
      set('title', interpolate(pack.ctaTitle, v));
      set('description', interpolate(pack.ctaDescription, v));
      break;
    case 'contact':
      set('title', `Fale com a ${company.name || 'nossa equipe'}`);
      set('description', company.city ? `Estamos em ${company.city} e prontos para atender.` : '');
      break;
    case 'footer':
      set('about', interpolate(pack.description, v).slice(0, 150));
      set('tagline', interpolate(pack.tagline, v));
      break;
    case 'team':
      set('title', 'Quem faz acontecer');
      break;
    case 'gallery':
      set('title', 'Nosso espaço');
      break;
    case 'testimonials':
      set('title', 'O que dizem sobre nos');
      break;
    case 'faq':
      set('title', 'Perguntas frequentes');
      break;
    default:
      break;
  }

  return generated;
}
