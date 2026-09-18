'use client';

import { getTemplatesBySegment } from '@/site/registry/templates';
import { getSegment } from '@/site/registry/segments';
import { getSectionMeta } from '@/site/registry/sections';
import { TemplateCard } from '@/components/dashboard/template-card';
import { Switch } from '@/components/ui/field';
import type { WizardPatch, WizardState } from './types';

export function StepTemplate({
  state,
  patch,
}: {
  state: WizardState;
  patch: (value: WizardPatch) => void;
}) {
  const segment = getSegment(state.segment);
  const templates = getTemplatesBySegment(state.segment);
  const selected = templates.find((t) => t.id === state.templateId);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-[0.8125rem] font-semibold">
          Templates para {segment.name}
        </h2>
        <p className="text-xs text-ink-faint">
          Cada template usa uma composição diferente de componentes — não é a mesma
          página com outra cor.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={state.templateId === template.id}
            onSelect={() =>
              patch({
                templateId: template.id,
                branding: { preset: template.preset },
              })
            }
          />
        ))}
      </div>

      {selected ? (
        <div className="flex flex-col gap-4 rounded-panel border border-line bg-panel p-4 shadow-card">
          <Switch
            checked={state.useTemplatePalette}
            onChange={(useTemplatePalette) => patch({ useTemplatePalette })}
            label="Usar a paleta sugerida do template (ignora as cores escolhidas)"
          />
          <div>
            <p className="text-[0.8125rem] font-medium">Seções que serão criadas</p>
            <ol className="mt-2.5 flex flex-wrap gap-1.5">
              {selected.sections.map((ref, index) => {
                const meta = getSectionMeta(ref.componentId);
                return (
                  <li
                    key={`${ref.componentId}-${index}`}
                    className="rounded-md bg-line-soft px-2 py-1 text-[0.6875rem] text-ink-soft"
                  >
                    {meta?.name ?? ref.componentId}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      ) : null}
    </div>
  );
}
