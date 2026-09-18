import type {
  SectionEntry,
  SectionInstance,
  SectionMeta,
  SectionType,
  SegmentId,
} from '../types';

// Navbars são componentes de cliente: o meta vem de um modulo universal
// irmao, porque em modulos 'use client' todos os exports viram referências.
import { Component as Navbar01 } from '../sections/navbar/navbar-01';
import { meta as navbar01Meta } from '../sections/navbar/navbar-01.meta';
import { Component as Navbar02 } from '../sections/navbar/navbar-02';
import { meta as navbar02Meta } from '../sections/navbar/navbar-02.meta';
import { Component as Navbar03 } from '../sections/navbar/navbar-03';
import { meta as navbar03Meta } from '../sections/navbar/navbar-03.meta';

import * as Hero01 from '../sections/hero/hero-01';
import * as Hero02 from '../sections/hero/hero-02';
import * as HeroRestaurant01 from '../sections/hero/hero-restaurant-01';
import * as HeroRestaurant02 from '../sections/hero/hero-restaurant-02';
import * as HeroClinic01 from '../sections/hero/hero-clinic-01';
import * as HeroStore01 from '../sections/hero/hero-store-01';
import * as HeroCorporate01 from '../sections/hero/hero-corporate-01';

import * as About01 from '../sections/about/about-01';
import * as About02 from '../sections/about/about-02';
import * as About03 from '../sections/about/about-03';

import * as Features01 from '../sections/features/features-01';

import * as Offers01 from '../sections/offers/offers-01';
import * as Offers02 from '../sections/offers/offers-02';
import * as Offers03 from '../sections/offers/offers-03';
import * as Offers04 from '../sections/offers/offers-04';

import * as Menu01 from '../sections/menu/menu-01';
import * as Menu02 from '../sections/menu/menu-02';

import * as Gallery01 from '../sections/gallery/gallery-01';
import * as Gallery02 from '../sections/gallery/gallery-02';

import * as Team01 from '../sections/team/team-01';
import * as Team02 from '../sections/team/team-02';

import * as Stats01 from '../sections/stats/stats-01';

import * as Testimonials01 from '../sections/testimonials/testimonials-01';
import * as Testimonials02 from '../sections/testimonials/testimonials-02';

import * as Faq01 from '../sections/faq/faq-01';

import * as Cta01 from '../sections/cta/cta-01';
import * as Cta02 from '../sections/cta/cta-02';

import * as Contact01 from '../sections/contact/contact-01';
import * as Contact02 from '../sections/contact/contact-02';

import * as Footer01 from '../sections/footer/footer-01';
import * as Footer02 from '../sections/footer/footer-02';

const MODULES = [
  { meta: navbar01Meta, Component: Navbar01 },
  { meta: navbar02Meta, Component: Navbar02 },
  { meta: navbar03Meta, Component: Navbar03 },
  Hero01,
  Hero02,
  HeroRestaurant01,
  HeroRestaurant02,
  HeroClinic01,
  HeroStore01,
  HeroCorporate01,
  About01,
  About02,
  About03,
  Features01,
  Offers01,
  Offers02,
  Offers03,
  Offers04,
  Menu01,
  Menu02,
  Gallery01,
  Gallery02,
  Team01,
  Team02,
  Stats01,
  Testimonials01,
  Testimonials02,
  Faq01,
  Cta01,
  Cta02,
  Contact01,
  Contact02,
  Footer01,
  Footer02,
] as unknown as SectionEntry[];

/**
 * Registro central de componentes de seção.
 * Adicionar um componente = criar o arquivo e incluir o import acima.
 */
export const SECTION_REGISTRY: Record<string, SectionEntry> = Object.fromEntries(
  MODULES.map((mod) => [mod.meta.id, mod]),
);

export const SECTION_LIST: SectionEntry[] = MODULES;

export function getSection(id: string): SectionEntry | undefined {
  return SECTION_REGISTRY[id];
}

export function getSectionMeta(id: string): SectionMeta | undefined {
  return SECTION_REGISTRY[id]?.meta;
}

export function getSectionType(id: string): SectionType | undefined {
  return SECTION_REGISTRY[id]?.meta.type;
}

export function sectionSupportsSegment(meta: SectionMeta, segment: SegmentId): boolean {
  return meta.segments === 'all' || meta.segments.includes(segment);
}

/**
 * Alternativas compatíveis para o recurso "Trocar design":
 * mesmo tipo de seção e compativel com o segmento do projeto.
 */
export function getAlternatives(componentId: string, segment: SegmentId): SectionMeta[] {
  const current = getSectionMeta(componentId);
  if (!current) return [];
  return SECTION_LIST.map((entry) => entry.meta)
    .filter((meta) => meta.type === current.type)
    .filter((meta) => sectionSupportsSegment(meta, segment));
}

/** Componentes disponíveis para adicionar, agrupados por tipo. */
export function getSectionsBySegment(segment: SegmentId): SectionMeta[] {
  return SECTION_LIST.map((entry) => entry.meta).filter((meta) =>
    sectionSupportsSegment(meta, segment),
  );
}

/** Cria uma instancia com os valores padrão do componente. */
export function createSectionInstance(
  componentId: string,
  overrides: Partial<SectionInstance> = {},
): SectionInstance {
  const meta = getSectionMeta(componentId);
  return {
    id: `s_${Math.random().toString(36).slice(2, 10)}`,
    componentId,
    enabled: true,
    data: { ...(meta?.defaults ?? {}) },
    ...overrides,
  };
}

/**
 * Ao trocar o design de uma seção, mantem os campos que existem nos dois
 * componentes e preenche o restante com os padrões do novo.
 */
export function swapSectionComponent(
  instance: SectionInstance,
  nextComponentId: string,
): SectionInstance {
  const nextMeta = getSectionMeta(nextComponentId);
  if (!nextMeta) return instance;
  const data = { ...nextMeta.defaults };
  for (const field of nextMeta.fields) {
    const existing = instance.data[field.key];
    if (existing !== undefined && existing !== '') {
      data[field.key] = existing;
    }
  }
  return { ...instance, componentId: nextComponentId, data };
}
