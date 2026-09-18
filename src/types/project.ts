import type { Company, SegmentId, SiteData } from '@/site/types';

export type ProjectStatus =
  | 'demo'
  | 'negotiation'
  | 'approved'
  | 'development'
  | 'finished';

export interface ProjectStatusMeta {
  id: ProjectStatus;
  label: string;
  /** Classes utilitarias do painel (não do site gerado). */
  className: string;
}

export const PROJECT_STATUSES: ProjectStatusMeta[] = [
  { id: 'demo', label: 'Demonstração', className: 'bg-amber-500/12 text-amber-700 ring-amber-600/20' },
  { id: 'negotiation', label: 'Em negociação', className: 'bg-blue-500/12 text-blue-700 ring-blue-600/20' },
  { id: 'approved', label: 'Aprovado', className: 'bg-violet-500/12 text-violet-700 ring-violet-600/20' },
  { id: 'development', label: 'Em desenvolvimento', className: 'bg-sky-500/12 text-sky-700 ring-sky-600/20' },
  { id: 'finished', label: 'Finalizado', className: 'bg-emerald-500/12 text-emerald-700 ring-emerald-600/20' },
];

export function getStatusMeta(status: ProjectStatus): ProjectStatusMeta {
  return PROJECT_STATUSES.find((s) => s.id === status) ?? PROJECT_STATUSES[0];
}

export interface Project {
  id: string;
  /** Usado em /preview/[slug]. Único. */
  slug: string;
  name: string;
  client: string;
  segment: SegmentId;
  templateId: string;
  status: ProjectStatus;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
  /** Incrementado a cada gravacao — base para histórico futuro. */
  revision: number;
  site: SiteData;
}

/** Versão leve usada nas listagens do painel. */
export interface ProjectSummary {
  id: string;
  slug: string;
  name: string;
  client: string;
  segment: SegmentId;
  templateId: string;
  status: ProjectStatus;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
  logo: string;
  primary: string;
  city: string;
}

export function toSummary(project: Project): ProjectSummary {
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    client: project.client,
    segment: project.segment,
    templateId: project.templateId,
    status: project.status,
    favorite: project.favorite,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    logo: project.site.company.logo,
    primary: project.site.branding.primary,
    city: project.site.company.city,
  };
}

/** Dados coletados no wizard de criacao. */
export interface CreateProjectInput {
  company: Partial<Company>;
  segment: SegmentId;
  templateId: string;
  branding?: Partial<SiteData['branding']>;
  status?: ProjectStatus;
  /** Quando true, usa a paleta do template em vez da informada. */
  useTemplatePalette?: boolean;
}
