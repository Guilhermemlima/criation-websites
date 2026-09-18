import type { Branding, SectionInstance, SiteData } from '@/site/types';
import { getTemplate } from '@/site/registry/templates';
import { createSectionInstance } from '@/site/registry/sections';
import { getPreset } from '@/site/theme/presets';
import type { CreateProjectInput, Project } from '@/types/project';
import {
  buildCompanyDefaults,
  buildContentLibrary,
  buildSeo,
  generateSectionData,
} from '../content/generator';
import { slugify, uid } from '../utils';

/**
 * Monta um projeto completo a partir dos dados do wizard.
 *
 * Aqui acontece a regra central do sistema:
 * CLIENT DATA + BRAND + TEMPLATE + COMPONENT LIBRARY = SITE
 */
export function createProject(input: CreateProjectInput): Project {
  const template = getTemplate(input.templateId);
  if (!template) {
    throw new Error(`Template desconhecido: ${input.templateId}`);
  }

  const company = buildCompanyDefaults(input.segment, input.company);
  const branding = resolveBranding(input, template.preset, template.palette);
  const content = buildContentLibrary(input.segment, company);
  const seo = buildSeo(input.segment, company);
  const sections = buildSections(template.id, input.segment, company);

  const now = new Date().toISOString();
  const site: SiteData = {
    company,
    branding,
    seo,
    content,
    template: { segment: input.segment, id: template.id },
    sections,
  };

  return {
    id: uid('prj'),
    slug: slugify(company.name) || uid('site'),
    name: company.name || 'Novo projeto',
    client: company.name || 'Cliente',
    segment: input.segment,
    templateId: template.id,
    status: input.status ?? 'demo',
    favorite: false,
    createdAt: now,
    updatedAt: now,
    revision: 1,
    site,
  };
}

function resolveBranding(
  input: CreateProjectInput,
  presetId: Branding['preset'],
  palette: Omit<Branding, 'preset'>,
): Branding {
  const preset = input.branding?.preset ?? presetId;
  if (input.useTemplatePalette) {
    return { ...palette, preset };
  }
  return {
    ...palette,
    ...input.branding,
    preset,
  } as Branding;
}

/** Instancia as seções do template, já com conteúdo do segmento. */
export function buildSections(
  templateId: string,
  segment: SiteData['template']['segment'],
  company: SiteData['company'],
): SectionInstance[] {
  const template = getTemplate(templateId);
  if (!template) return [];

  return template.sections.map((ref) =>
    createSectionInstance(ref.componentId, {
      data: generateSectionData(ref.componentId, segment, company, ref.data ?? {}),
    }),
  );
}

/**
 * Troca o template preservando empresa, marca e conteúdo das coleções.
 * Apenas os textos específicos de cada seção são regerados para o novo layout.
 */
export function applyTemplateToSite(
  site: SiteData,
  templateId: string,
  options: { applyPalette?: boolean } = {},
): SiteData {
  const template = getTemplate(templateId);
  if (!template) return site;

  const sections = buildSections(templateId, template.segment, site.company);
  const branding: Branding = options.applyPalette
    ? { ...template.palette, preset: template.preset }
    : { ...site.branding, preset: template.preset };

  return {
    ...site,
    branding,
    template: { segment: template.segment, id: templateId },
    sections,
  };
}

export function applyTemplate(
  project: Project,
  templateId: string,
  options: { applyPalette?: boolean } = {},
): Project {
  const template = getTemplate(templateId);
  if (!template) return project;

  return {
    ...project,
    templateId,
    segment: template.segment,
    updatedAt: new Date().toISOString(),
    site: applyTemplateToSite(project.site, templateId, options),
  };
}

/** Aplica um preset visual, opcionalmente trazendo a paleta sugerida. */
export function applyPreset(
  site: SiteData,
  preset: Branding['preset'],
  withPalette: boolean,
): SiteData {
  const visual = getPreset(preset);
  return {
    ...site,
    branding: withPalette
      ? { ...visual.suggestedPalette, preset }
      : { ...site.branding, preset },
  };
}

export function duplicateProject(project: Project, name?: string): Project {
  const now = new Date().toISOString();
  const nextName = name?.trim() || `${project.name} (copia)`;
  return {
    ...project,
    id: uid('prj'),
    slug: `${slugify(nextName)}-${Math.random().toString(36).slice(2, 6)}`,
    name: nextName,
    status: 'demo',
    favorite: false,
    createdAt: now,
    updatedAt: now,
    revision: 1,
    site: structuredClone(project.site),
  };
}
