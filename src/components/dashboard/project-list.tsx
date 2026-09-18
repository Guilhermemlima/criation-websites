'use client';

import { useMemo, useState } from 'react';
import { PanelsTopLeft, Plus, Search } from 'lucide-react';
import type { ProjectSummary } from '@/types/project';
import { PROJECT_STATUSES } from '@/types/project';
import { SEGMENT_LIST } from '@/site/registry/segments';
import { ProjectCard } from './project-card';
import { Input, Select } from '@/components/ui/field';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/surfaces';

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [segment, setSegment] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (status && project.status !== status) return false;
      if (segment && project.segment !== segment) return false;
      if (!term) return true;
      return (
        project.name.toLowerCase().includes(term) ||
        project.client.toLowerCase().includes(term) ||
        project.city.toLowerCase().includes(term)
      );
    });
  }, [projects, query, status, segment]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, cliente ou cidade"
            className="pl-9"
            type="search"
            aria-label="Buscar projetos"
          />
        </div>
        <Select
          value={segment}
          onChange={(e) => setSegment(e.target.value)}
          aria-label="Filtrar por segmento"
          className="sm:w-48"
        >
          <option value="">Todos os segmentos</option>
          {SEGMENT_LIST.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </Select>
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filtrar por status"
          className="sm:w-44"
        >
          <option value="">Todos os status</option>
          {PROJECT_STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length ? (
        <>
          <p className="text-xs text-ink-faint">
            {filtered.length} de {projects.length} projetos
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState
          icon={<PanelsTopLeft className="h-5 w-5" />}
          title={projects.length ? 'Nada encontrado' : 'Nenhum projeto ainda'}
          description={
            projects.length
              ? 'Ajuste a busca ou limpe os filtros.'
              : 'Crie o primeiro projeto para começar.'
          }
          action={
            projects.length ? null : (
              <ButtonLink href="/novo">
                <Plus className="h-4 w-4" />
                Criar projeto
              </ButtonLink>
            )
          }
        />
      )}
    </div>
  );
}
