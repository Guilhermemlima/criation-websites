'use client';

import type { Branding } from '@/site/types';
import { getPreset } from '@/site/theme/presets';
import { buildThemeVars } from '@/site/theme/theme';
import {
  DetectedColors,
  LogoField,
  PaletteEditor,
  PresetPicker,
} from '@/components/builder/brand-controls';
import type { WizardPatch, WizardState } from './types';

export function StepBrand({
  state,
  patch,
}: {
  state: WizardState;
  patch: (value: WizardPatch) => void;
}) {
  const setBranding = (branding: Branding) =>
    patch({ branding, useTemplatePalette: false });

  return (
    <div className="grid gap-7 lg:grid-cols-[1fr_20rem] lg:gap-8">
      <div className="flex flex-col gap-7">
        <section className="flex flex-col gap-4">
          <LogoField
            value={state.company.logo}
            projectId="shared"
            onChange={(logo) => patch({ company: { logo } })}
            onColors={(logoColors) => patch({ logoColors })}
          />
          <DetectedColors
            colors={state.logoColors}
            branding={state.branding}
            onApply={setBranding}
          />
        </section>

        <section>
          <PresetPicker
            value={state.branding.preset}
            onChange={(preset, withPalette) => {
              const visual = getPreset(preset);
              patch({
                branding: withPalette
                  ? { ...visual.suggestedPalette, preset }
                  : { preset },
                useTemplatePalette: false,
              });
            }}
          />
        </section>

        <section className="flex flex-col gap-3">
          <p className="text-[0.8125rem] font-medium">Paleta</p>
          <PaletteEditor branding={state.branding} onChange={setBranding} />
        </section>
      </div>

      <BrandPreview branding={state.branding} name={state.company.name} />
    </div>
  );
}

/** Amostra viva dos tokens — usa exatamente as mesmas variaveis do site. */
function BrandPreview({ branding, name }: { branding: Branding; name: string }) {
  const vars = buildThemeVars(branding) as React.CSSProperties;
  const preset = getPreset(branding.preset);

  return (
    <aside className="lg:sticky lg:top-6 lg:self-start">
      <p className="mb-3 text-[0.8125rem] font-medium">Prévia da identidade</p>
      <div
        className="koda-site overflow-hidden rounded-panel border border-line shadow-card"
        style={vars}
      >
        <div className="flex items-center justify-between border-b border-site-border px-4 py-3">
          <span className="font-site-heading text-sm font-semibold">
            {name || 'Sua Empresa'}
          </span>
          <span className="k-btn k-btn-primary !px-3 !py-1.5 !text-[0.6875rem]">
            Contato
          </span>
        </div>
        <div className="px-4 py-6">
          <span className="k-eyebrow">Sobretítulo</span>
          <h3 className="mt-2 font-site-heading text-xl">
            Título de exemplo da página
          </h3>
          <p className="k-lead mt-2 !text-[0.8125rem]">
            Este bloco usa os mesmos tokens do site final: tipografia, raio, sombra e
            espacamento vem do estilo {preset.name}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="k-btn k-btn-primary !py-2 !text-xs">Ação principal</span>
            <span className="k-btn k-btn-outline !py-2 !text-xs">Secundaria</span>
          </div>
          <div className="k-card mt-5 p-3.5">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-site bg-site-accent-soft" />
              <div className="flex-1">
                <div className="h-2 w-2/3 rounded bg-site-border" />
                <div className="mt-1.5 h-2 w-1/3 rounded bg-site-border" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
