import type { Project, ProjectSummary } from '@/types/project';
import { readSupabaseConfig } from '../supabase/admin';
import { FileSystemProjectStore } from './fs-store';
import { SupabaseProjectStore } from './supabase-store';

/**
 * Contrato de persistência. As telas e rotas só conhecem esta interface;
 * a implementação concreta é escolhida por variável de ambiente.
 */
export interface ProjectStore {
  readonly kind: 'filesystem' | 'supabase';
  list(): Promise<ProjectSummary[]>;
  get(id: string): Promise<Project | null>;
  getBySlug(slug: string): Promise<Project | null>;
  save(project: Project): Promise<Project>;
  remove(id: string): Promise<boolean>;
  slugTaken(slug: string, ignoreId?: string): Promise<boolean>;
}

/**
 * Regra de escolha:
 * - KODA_STORAGE=supabase|filesystem força uma das duas;
 * - sem essa variável, usa Supabase quando SUPABASE_URL + chave existem;
 * - na Vercel, sem Supabase, falha com mensagem clara (lá o disco é somente leitura).
 */
function createStore(): ProjectStore {
  const forced = process.env.KODA_STORAGE;
  const supabase = readSupabaseConfig();

  if (forced === 'filesystem') return new FileSystemProjectStore();
  if (forced === 'supabase' || supabase) return new SupabaseProjectStore();

  if (process.env.VERCEL) {
    throw new Error(
      'Na Vercel é obrigatório usar o Supabase: configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.',
    );
  }
  return new FileSystemProjectStore();
}

let instance: ProjectStore | null = null;

function store(): ProjectStore {
  instance ??= createStore();
  return instance;
}

/** Fachada preguiçosa: o store só é criado na primeira chamada, nunca no build. */
export const projectStore: ProjectStore = {
  get kind() {
    return store().kind;
  },
  list: () => store().list(),
  get: (id) => store().get(id),
  getBySlug: (slug) => store().getBySlug(slug),
  save: (project) => store().save(project),
  remove: (id) => store().remove(id),
  slugTaken: (slug, ignoreId) => store().slugTaken(slug, ignoreId),
};

/** Garante que o slug não colida com outro projeto. */
export async function uniqueSlug(base: string, ignoreId?: string): Promise<string> {
  if (!(await projectStore.slugTaken(base, ignoreId))) return base;
  let i = 2;
  while (await projectStore.slugTaken(`${base}-${i}`, ignoreId)) i += 1;
  return `${base}-${i}`;
}

/** Busca por slug e, se não achar, por id — o builder usa o id (estável). */
export async function findProject(slugOrId: string): Promise<Project | null> {
  return (await projectStore.getBySlug(slugOrId)) ?? (await projectStore.get(slugOrId));
}
