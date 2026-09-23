import type { Segment, SegmentId } from '../types';

/**
 * Registro de segmentos.
 * Adicionar um segmento novo = adicionar uma entrada aqui + templates que o referenciem.
 */
export const SEGMENTS: Record<SegmentId, Segment> = {
  restaurant: {
    id: 'restaurant',
    name: 'Restaurantes',
    description: 'Restaurantes, cafes, pizzarias, bistros e casas noturnas.',
    icon: 'utensils',
    schemaType: 'Restaurant',
    offerLabel: 'Destaques',
    accent: '#c2410c',
  },
  clinic: {
    id: 'clinic',
    name: 'Clínicas e Saúde',
    description: 'Clínicas, consultórios, odontologia, estetica e laboratorios.',
    icon: 'stethoscope',
    schemaType: 'MedicalBusiness',
    offerLabel: 'Especialidades',
    accent: '#0d9488',
  },
  services: {
    id: 'services',
    name: 'Prestadores de Serviços',
    description: 'Assistencia técnica, reformas, instalações e serviços locais.',
    icon: 'wrench',
    schemaType: 'LocalBusiness',
    offerLabel: 'Serviços',
    accent: '#ea580c',
  },
  store: {
    id: 'store',
    name: 'Lojas',
    description: 'Lojas fisicas, boutiques, distribuidoras e comercio local.',
    icon: 'shoppingBag',
    schemaType: 'Store',
    offerLabel: 'Produtos',
    accent: '#7c3aed',
  },
  corporate: {
    id: 'corporate',
    name: 'Empresas / Institucional',
    description: 'Indústrias, consultorias, escritorios e sites institucionais.',
    icon: 'building',
    schemaType: 'Organization',
    offerLabel: 'Soluções',
    accent: '#0f4c81',
  },
  music: {
    id: 'music',
    name: 'Instrumentos Musicais',
    description: 'Lojas de gaitas, instrumentos musicais, aulas e acessórios.',
    icon: 'music',
    schemaType: 'MusicStore',
    offerLabel: 'Produtos',
    accent: '#b45309',
  },
};

export const SEGMENT_LIST: Segment[] = Object.values(SEGMENTS);

export const SEGMENT_IDS = Object.keys(SEGMENTS) as SegmentId[];

export function getSegment(id: SegmentId): Segment {
  return SEGMENTS[id] ?? SEGMENTS.corporate;
}

export function isSegmentId(value: string): value is SegmentId {
  return value in SEGMENTS;
}
