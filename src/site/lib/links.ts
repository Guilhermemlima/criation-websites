import type { Company, NavLink, SiteData } from '../types';

export function digitsOnly(value: string): string {
  return (value || '').replace(/\D/g, '');
}

/** Monta o link do WhatsApp com DDI brasileiro quando ausente. */
export function whatsappUrl(company: Company, message?: string): string {
  const raw = digitsOnly(company.whatsapp || company.phone);
  if (!raw) return '';
  const withCountry = raw.length <= 11 ? `55${raw}` : raw;
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : `?text=${encodeURIComponent(`Ola! Vim pelo site da ${company.name}.`)}`;
  return `https://wa.me/${withCountry}${text}`;
}

export function telUrl(company: Company): string {
  const raw = digitsOnly(company.phone);
  return raw ? `tel:+${raw.length <= 11 ? `55${raw}` : raw}` : '';
}

export function mailUrl(company: Company): string {
  return company.email ? `mailto:${company.email}` : '';
}

export function instagramUrl(company: Company): string {
  const handle = (company.instagram || '').trim();
  if (!handle) return '';
  if (/^https?:\/\//i.test(handle)) return handle;
  return `https://instagram.com/${handle.replace(/^@/, '')}`;
}

export function facebookUrl(company: Company): string {
  const handle = (company.facebook || '').trim();
  if (!handle) return '';
  if (/^https?:\/\//i.test(handle)) return handle;
  return `https://facebook.com/${handle.replace(/^@/, '')}`;
}

export function instagramHandle(company: Company): string {
  const handle = (company.instagram || '').trim();
  if (!handle) return '';
  const clean = handle.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/$/, '');
  return `@${clean.replace(/^@/, '')}`;
}

/** Endereço completo em uma linha. */
export function fullAddress(company: Company): string {
  return [company.address, company.city, company.state]
    .filter(Boolean)
    .join(' - ');
}

/** Embed do Google Maps sem API key. */
export function mapEmbedUrl(company: Company): string {
  const query = fullAddress(company) || company.city || company.name;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapLinkUrl(company: Company): string {
  const query = fullAddress(company) || company.city || company.name;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function initials(name: string): string {
  return (name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/* Menu derivado das seções ativas. */

const NAV_LABELS: Record<string, string> = {
  about: 'Sobre',
  features: 'Diferenciais',
  offers: 'Serviços',
  menu: 'Cardápio',
  gallery: 'Galeria',
  team: 'Equipe',
  testimonials: 'Depoimentos',
  faq: 'Dúvidas',
  contact: 'Contato',
};

/**
 * Deriva os links da navbar a partir das seções realmente ativas.
 * Recebe os tipos já resolvidos para não depender do registry.
 */
export function buildNavLinks(
  sections: { id: string; type: string; enabled: boolean }[],
  offerLabel?: string,
): NavLink[] {
  const seen = new Set<string>();
  const links: NavLink[] = [];
  for (const section of sections) {
    if (!section.enabled) continue;
    const label =
      section.type === 'offers' && offerLabel
        ? offerLabel
        : NAV_LABELS[section.type];
    if (!label || seen.has(section.type)) continue;
    seen.add(section.type);
    links.push({ label, href: `#${section.type}` });
  }
  return links.slice(0, 6);
}

export function siteTitle(site: SiteData): string {
  return site.seo.title || `${site.company.name} | ${site.company.tagline}`;
}

/* ------------------------------------------------------------------ */
/* Ações de CTA reutilizaveis                                          */
/* ------------------------------------------------------------------ */

export type CtaAction =
  | 'whatsapp'
  | 'phone'
  | 'email'
  | 'contact'
  | 'menu'
  | 'offers'
  | 'gallery'
  | 'map'
  | 'instagram';

/** Resolve a ação de um botao para uma URL concreta dos dados do cliente. */
export function ctaHref(company: Company, action: string, message?: string): string {
  switch (action) {
    case 'whatsapp':
      return whatsappUrl(company, message) || '#contact';
    case 'phone':
      return telUrl(company) || '#contact';
    case 'email':
      return mailUrl(company) || '#contact';
    case 'map':
      return mapLinkUrl(company);
    case 'instagram':
      return instagramUrl(company) || '#contact';
    case 'menu':
      return '#menu';
    case 'offers':
      return '#offers';
    case 'gallery':
      return '#gallery';
    default:
      return '#contact';
  }
}

/** Links externos precisam de target/rel; ancoras não. */
export function isExternal(href: string): boolean {
  return /^(https?:|tel:|mailto:)/i.test(href);
}

export const CTA_OPTIONS = [
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'Telefone', value: 'phone' },
  { label: 'E-mail', value: 'email' },
  { label: 'Ir para Contato', value: 'contact' },
  { label: 'Ir para Cardápio', value: 'menu' },
  { label: 'Ir para Serviços', value: 'offers' },
  { label: 'Ir para Galeria', value: 'gallery' },
  { label: 'Como chegar', value: 'map' },
  { label: 'Instagram', value: 'instagram' },
];
