import type { CreateProjectInput, Project, ProjectStatus, ProjectSummary } from '@/types/project';
import type { SiteData } from '@/site/types';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: init?.body ? { 'content-type': 'application/json' } : undefined,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error((payload as { error?: string }).error || 'Falha na requisicao.');
  }
  return payload as T;
}

export async function listProjects(): Promise<ProjectSummary[]> {
  const { projects } = await request<{ projects: ProjectSummary[] }>('/api/projects');
  return projects;
}

export async function createProjectRequest(input: CreateProjectInput): Promise<Project> {
  const { project } = await request<{ project: Project }>('/api/projects', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return project;
}

export interface ProjectPatch {
  name?: string;
  client?: string;
  slug?: string;
  status?: ProjectStatus;
  favorite?: boolean;
  site?: SiteData;
}

export async function patchProject(id: string, patch: ProjectPatch): Promise<Project> {
  const { project } = await request<{ project: Project }>(`/api/projects/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
  return project;
}

export async function deleteProject(id: string): Promise<void> {
  await request(`/api/projects/${id}`, { method: 'DELETE' });
}

export async function duplicateProjectRequest(
  id: string,
  name?: string,
): Promise<Project> {
  const { project } = await request<{ project: Project }>(
    `/api/projects/${id}/duplicate`,
    { method: 'POST', body: JSON.stringify({ name }) },
  );
  return project;
}

export async function uploadImage(file: File, projectId: string): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  form.append('projectId', projectId);
  const response = await fetch('/api/upload', { method: 'POST', body: form });
  const payload = (await response.json()) as { url?: string; error?: string };
  if (!response.ok || !payload.url) {
    throw new Error(payload.error || 'Falha ao enviar a imagem.');
  }
  return payload.url;
}

export function exportUrl(id: string): string {
  return `/api/projects/${id}/export`;
}
