'use client';

import { useConfirm } from '@/components/ui/confirm';
import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { getPreset } from '@/site/theme/presets';
import { getTemplate, getTemplatesBySegment } from '@/site/registry/templates';
import { contrastRatio, normalizeHex } from '@/site/theme/color';
import { applyTemplateToSite } from '@/lib/projects/factory';
import { Button } from '@/components/ui/button';
import { PanelGroup } from './panel-group';
import {
  DetectedColors,
  LogoField,
  PaletteEditor,
  PresetPicker,
} from './brand-controls';
import type { BuilderApi } from './use-builder';
import { cn } from '@/lib/utils';

export function PanelDesign({ builder }: { builder: BuilderApi }) {
  const { site, projectId } = builder;
  const [logoColors, setLogoColors] = useState<string[]>([]);
  const templates = getTemplatesBySegment(site.template.segment);
  const current = getTemplate(site.template.id);
  const confirm = useConfirm();

  return (
    <div className="flex flex-col">
      <PanelGroup title="Logo" defaultOpen>
        <LogoField
          value={site.company.logo}
          projectId={projectId}
          onChange={(logo) => builder.setCompany({ logo })}
          onColors={setLogoColors}
        />
        <DetectedColors
          colors={logoColors}
          branding={site.branding}
          onApply={(branding) => builder.setBranding(branding)}
        />
      </PanelGroup>

      <PanelGroup title="Estilo visual" badge={getPreset(site.branding.preset).name} defaultOpen>
        <PresetPicker
          columns={2}
          value={site.branding.preset}
          onChange={(preset, withPalette) => {
            const visual = getPreset(preset);
            builder.setBranding(
              withPalette ? { ...visual.suggestedPalette, preset } : { preset },
            );
          }}
        />
        <p className="text-[0.6875rem] leading-relaxed text-ink-faint">
          {getPreset(site.branding.preset).description}
        </p>
      </PanelGroup>

      <PanelGroup title="Cores" defaultOpen>
        <PaletteEditor
          branding={site.branding}
          onChange={(branding) => builder.setBranding(branding)}
        />
        <ContrastCheck
          background={site.branding.background}
          foreground={site.branding.foreground}
          primary={site.branding.primary}
        />
      </PanelGroup>

      <PanelGroup title="Template" badge={current?.tier}>
        <p className="text-[0.6875rem] leading-relaxed text-ink-faint">
          Trocar de template recria as seções mantendo empresa, marca e todo o conteúdo
          das listas. Textos específicos de cada seção são regerados.
        </p>
        <div className="flex flex-col gap-2">
          {templates.map((template) => {
            const active = template.id === site.template.id;
            return (
              <div
                key={template.id}
                className={cn(
                  'rounded-[10px] border p-3',
                  active ? 'border-ink bg-line-soft/60' : 'border-line',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[0.8125rem] font-medium">{template.name}</p>
                    <p className="mt-0.5 text-[0.6875rem] leading-snug text-ink-faint">
                      {template.sections.length} seções · estilo{' '}
                      {getPreset(template.preset).name}
                    </p>
                  </div>
                  {active ? (
                    <span className="shrink-0 rounded-full bg-ink px-2 py-0.5 text-[0.625rem] text-white">
                      atual
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={async () => {
                        const ok = await confirm({
                          title: `Aplicar "${template.name}"?`,
                          description:
                            'As seções atuais serão substituídas pela composição deste template. Empresa, cores e listas de conteúdo são mantidas.',
                          confirmLabel: 'Aplicar template',
                        });
                        if (!ok) return;
                        builder.replaceSite(
                          applyTemplateToSite(site, template.id),
                        );
                      }}
                    >
                      <RefreshCw className="h-3 w-3" />
                      Aplicar
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </PanelGroup>
    </div>
  );
}

/** Aviso objetivo de contraste — evita entregar site ilegivel ao cliente. */
function ContrastCheck({
  background,
  foreground,
  primary,
}: {
  background: string;
  foreground: string;
  primary: string;
}) {
  const textRatio = contrastRatio(normalizeHex(background), normalizeHex(foreground));
  const primaryRatio = contrastRatio(normalizeHex(background), normalizeHex(primary));

  const rows = [
    { label: 'Texto sobre o fundo', ratio: textRatio, min: 4.5 },
    { label: 'Primaria sobre o fundo', ratio: primaryRatio, min: 3 },
  ];

  return (
    <div className="flex flex-col gap-1.5 rounded-[10px] bg-line-soft/60 p-3">
      {rows.map((row) => {
        const ok = row.ratio >= row.min;
        return (
          <div key={row.label} className="flex items-center justify-between gap-2">
            <span className="text-[0.6875rem] text-ink-soft">{row.label}</span>
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-[0.625rem] font-medium tabular-nums',
                ok ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
              )}
            >
              {row.ratio.toFixed(1)}:1 {ok ? 'ok' : 'baixo'}
            </span>
          </div>
        );
      })}
    </div>
  );
}
