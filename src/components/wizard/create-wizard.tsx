'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles, X } from 'lucide-react';
import type { SegmentId } from '@/site/types';
import { getPreset } from '@/site/theme/presets';
import { getTemplate, getTemplatesBySegment } from '@/site/registry/templates';
import { createProjectRequest } from '@/lib/projects/client';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { StepCompany } from './step-company';
import { StepBrand } from './step-brand';
import { StepTemplate } from './step-template';
import type { WizardPatch, WizardState } from './types';

const STEPS = [
  { title: 'Empresa', hint: 'Quem e o cliente' },
  { title: 'Identidade', hint: 'Logo e cores' },
  { title: 'Template', hint: 'Estrutura do site' },
];

function initialState(segment: SegmentId, templateId: string): WizardState {
  const template = getTemplate(templateId) ?? getTemplatesBySegment(segment)[0];
  const preset = template?.preset ?? 'modern';
  return {
    company: {
      name: '',
      tagline: '',
      description: '',
      logo: '',
      city: '',
      state: '',
      phone: '',
      whatsapp: '',
      email: '',
      address: '',
      instagram: '',
      facebook: '',
      currentSite: '',
    },
    segment,
    templateId: template?.id ?? '',
    branding: {
      ...(template?.palette ?? getPreset(preset).suggestedPalette),
      preset,
    },
    logoColors: [],
    useTemplatePalette: true,
  };
}

export function CreateWizard({
  initialSegment,
  initialTemplate,
}: {
  initialSegment: SegmentId;
  initialTemplate: string;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [state, setState] = useState<WizardState>(() =>
    initialState(initialSegment, initialTemplate),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function patch(value: WizardPatch) {
    setState((current) => {
      const next: WizardState = {
        ...current,
        ...value,
        company: { ...current.company, ...(value.company ?? {}) },
        branding: { ...current.branding, ...(value.branding ?? {}) },
      };
      // Trocar de segmento inválida o template escolhido.
      if (value.segment && value.segment !== current.segment) {
        const fallback = getTemplatesBySegment(value.segment)[0];
        next.templateId = fallback?.id ?? '';
        next.branding = {
          ...(fallback?.palette ?? next.branding),
          preset: fallback?.preset ?? next.branding.preset,
        };
      }
      return next;
    });
  }

  const nameMissing = !state.company.name.trim();
  const canAdvance = step === 0 ? !nameMissing : step === 2 ? Boolean(state.templateId) : true;

  async function generate() {
    if (!state.templateId || nameMissing) return;
    setBusy(true);
    setError('');
    try {
      const project = await createProjectRequest({
        company: state.company,
        segment: state.segment,
        templateId: state.templateId,
        branding: state.branding,
        useTemplatePalette: state.useTemplatePalette,
      });
      router.push(`/builder/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao criar o projeto.');
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-canvas">
      <header className="sticky top-0 z-30 border-b border-line bg-panel/90 backdrop-blur-md">
        <div className="mx-auto flex h-15 w-full max-w-5xl items-center gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-line text-ink-soft transition-colors hover:bg-line-soft"
            aria-label="Sair do wizard"
          >
            <X className="h-4 w-4" />
          </Link>

          <ol className="flex flex-1 items-center gap-1 overflow-x-auto sm:gap-2">
            {STEPS.map((item, index) => {
              const active = index === step;
              const done = index < step;
              return (
                <li key={item.title} className="flex shrink-0 items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => index <= step && setStep(index)}
                    disabled={index > step}
                    className={cn(
                      'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.8125rem] transition-colors',
                      active && 'bg-line-soft font-medium text-ink',
                      !active && done && 'text-ink-soft hover:bg-line-soft',
                      !active && !done && 'text-ink-faint',
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-5 w-5 shrink-0 place-items-center rounded-full text-[0.625rem] font-semibold',
                        active
                          ? 'bg-ink text-white'
                          : done
                            ? 'bg-emerald-500 text-white'
                            : 'bg-line text-ink-faint',
                      )}
                    >
                      {done ? <Check className="h-3 w-3" strokeWidth={3} /> : index + 1}
                    </span>
                    <span className="hidden sm:inline">{item.title}</span>
                  </button>
                  {index < STEPS.length - 1 ? (
                    <span className="h-px w-3 bg-line sm:w-6" aria-hidden="true" />
                  ) : null}
                </li>
              );
            })}
          </ol>

          <span className="hidden text-xs text-ink-faint lg:block">
            {STEPS[step].hint}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <div className="animate-panel-in" key={step}>
          {step === 0 ? <StepCompany state={state} patch={patch} /> : null}
          {step === 1 ? <StepBrand state={state} patch={patch} /> : null}
          {step === 2 ? <StepTemplate state={state} patch={patch} /> : null}
        </div>
      </main>

      <footer className="sticky bottom-0 border-t border-line bg-panel/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            {error ? (
              <p className="truncate text-xs text-red-600">{error}</p>
            ) : nameMissing ? (
              <p className="truncate text-xs text-ink-faint">
                Informe o nome da empresa para continuar.
              </p>
            ) : (
              <p className="truncate text-xs text-ink-faint">
                Apenas nome e segmento são obrigatórios — o resto o sistema preenche.
              </p>
            )}
          </div>

          <div className="flex shrink-0 gap-2">
            {step > 0 ? (
              <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Button>
            ) : null}

            {step < STEPS.length - 1 ? (
              <>
                <Button
                  variant="brand"
                  onClick={generate}
                  disabled={!state.templateId || nameMissing || busy}
                  title="Gerar direto com o template selecionado"
                >
                  {busy ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  Gerar agora
                </Button>
                <Button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canAdvance}
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Button onClick={generate} disabled={!canAdvance || busy}>
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                Gerar site
              </Button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
