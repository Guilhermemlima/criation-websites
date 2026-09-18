import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Project, ProjectSummary } from '@/types/project';
import { toSummary } from '@/types/project';
import type { ProjectStore } from './store';

/**
 * Armazenamento em arquivos JSON (data/projects).
 * Útil para desenvolvimento local sem banco. Não funciona na Vercel,
 * cujo sistema de arquivos é somente leitura.
 */
const DATA_DIR = path.join(process.cwd(), 'data', 'projects');

async function ensureDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function fileFor(id: string): string {
  // Evita path traversal a partir de um id manipulado.
  const safe = id.replace(/[^a-zA-Z0-9_-]/g, '');
  return path.join(DATA_DIR, `${safe}.json`);
}

async function readAll(): Promise<Project[]> {
  await ensureDir();
  const files = await fs.readdir(DATA_DIR);
  const projects: Project[] = [];
  for (const file of files) {
    if (!file.endsWith('.json')) continue;
    try {
      const raw = await fs.readFile(path.join(DATA_DIR, file), 'utf8');
      projects.push(JSON.parse(raw) as Project);
    } catch {
      // Arquivo corrompido não derruba a listagem inteira.
    }
  }
  return projects;
}

export class FileSystemProjectStore implements ProjectStore {
  readonly kind = 'filesystem' as const;

  async list(): Promise<ProjectSummary[]> {
    const projects = await readAll();
    return projects.map(toSummary).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async get(id: string): Promise<Project | null> {
    try {
      const raw = await fs.readFile(fileFor(id), 'utf8');
      return JSON.parse(raw) as Project;
    } catch {
      return null;
    }
  }

  async getBySlug(slug: string): Promise<Project | null> {
    const projects = await readAll();
    return projects.find((p) => p.slug === slug) ?? null;
  }

  async save(project: Project): Promise<Project> {
    await ensureDir();
    const next: Project = {
      ...project,
      updatedAt: new Date().toISOString(),
      revision: (project.revision ?? 0) + 1,
    };
    // Grava em arquivo temporário e renomeia: evita JSON truncado.
    const target = fileFor(next.id);
    const tmp = `${target}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(next, null, 2), 'utf8');
    await fs.rename(tmp, target);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    try {
      await fs.unlink(fileFor(id));
      return true;
    } catch {
      return false;
    }
  }

  async slugTaken(slug: string, ignoreId?: string): Promise<boolean> {
    const projects = await readAll();
    return projects.some((p) => p.slug === slug && p.id !== ignoreId);
  }
}
