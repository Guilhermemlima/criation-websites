import type { SupabaseClient } from '@supabase/supabase-js';
import type { SegmentId, SiteData } from '@/site/types';
import type { Project, ProjectStatus, ProjectSummary } from '@/types/project';
import { getSupabaseAdmin } from '../supabase/admin';
import type { ProjectStore } from './store';

/**
 * Armazenamento no Supabase (Postgres).
 *
 * Os metadados ficam em colunas próprias (para listar, filtrar e ordenar
 * sem ler o site inteiro) e o SiteData completo fica em `site` (jsonb).
 * Esquema em supabase/migrations.
 */

const TABLE = 'projects';

interface ProjectRow {
  id: string;
  slug: string;
  name: string;
  client: string;
  segment: string;
  template_id: string;
  status: string;
  favorite: boolean;
  revision: number;
  site: SiteData;
  created_at: string;
  updated_at: string;
}

interface SummaryRow {
  id: string;
  slug: string;
  name: string;
  client: string;
  segment: string;
  template_id: string;
  status: string;
  favorite: boolean;
  created_at: string;
  updated_at: string;
  logo: string | null;
  primary_color: string | null;
  city: string | null;
}

// Campos do JSON lidos direto pelo Postgres: a listagem não baixa o site inteiro.
const SUMMARY_COLUMNS = [
  'id',
  'slug',
  'name',
  'client',
  'segment',
  'template_id',
  'status',
  'favorite',
  'created_at',
  'updated_at',
  'logo:site->company->>logo',
  'primary_color:site->branding->>primary',
  'city:site->company->>city',
].join(',');

function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    client: row.client,
    segment: row.segment as SegmentId,
    templateId: row.template_id,
    status: row.status as ProjectStatus,
    favorite: row.favorite,
    revision: row.revision,
    site: row.site,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toRow(project: Project): ProjectRow {
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    client: project.client,
    segment: project.segment,
    template_id: project.templateId,
    status: project.status,
    favorite: project.favorite,
    revision: project.revision,
    site: project.site,
    created_at: project.createdAt,
    updated_at: project.updatedAt,
  };
}

function toSummary(row: SummaryRow): ProjectSummary {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    client: row.client,
    segment: row.segment as SegmentId,
    templateId: row.template_id,
    status: row.status as ProjectStatus,
    favorite: row.favorite,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    logo: row.logo ?? '',
    primary: row.primary_color ?? '#111111',
    city: row.city ?? '',
  };
}

function fail(action: string, error: { message: string }): never {
  throw new Error(`Supabase (${action}): ${error.message}`);
}

export class SupabaseProjectStore implements ProjectStore {
  readonly kind = 'supabase' as const;

  constructor(private readonly db: SupabaseClient = getSupabaseAdmin()) {}

  async list(): Promise<ProjectSummary[]> {
    const { data, error } = await this.db
      .from(TABLE)
      .select(SUMMARY_COLUMNS)
      .order('updated_at', { ascending: false });
    if (error) fail('listar', error);
    return ((data ?? []) as unknown as SummaryRow[]).map(toSummary);
  }

  async get(id: string): Promise<Project | null> {
    const { data, error } = await this.db.from(TABLE).select('*').eq('id', id).maybeSingle();
    if (error) fail('buscar', error);
    return data ? toProject(data as ProjectRow) : null;
  }

  async getBySlug(slug: string): Promise<Project | null> {
    const { data, error } = await this.db
      .from(TABLE)
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (error) fail('buscar por slug', error);
    return data ? toProject(data as ProjectRow) : null;
  }

  async save(project: Project): Promise<Project> {
    const next: Project = {
      ...project,
      updatedAt: new Date().toISOString(),
      revision: (project.revision ?? 0) + 1,
    };
    const { data, error } = await this.db
      .from(TABLE)
      .upsert(toRow(next), { onConflict: 'id' })
      .select('*')
      .single();
    if (error) fail('salvar', error);
    return toProject(data as ProjectRow);
  }

  async remove(id: string): Promise<boolean> {
    const { data, error } = await this.db.from(TABLE).delete().eq('id', id).select('id');
    if (error) fail('excluir', error);
    return (data ?? []).length > 0;
  }

  async slugTaken(slug: string, ignoreId?: string): Promise<boolean> {
    let query = this.db.from(TABLE).select('id').eq('slug', slug).limit(1);
    if (ignoreId) query = query.neq('id', ignoreId);
    const { data, error } = await query;
    if (error) fail('verificar slug', error);
    return (data ?? []).length > 0;
  }
}
