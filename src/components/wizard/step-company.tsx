'use client';

import { SEGMENT_LIST } from '@/site/registry/segments';
import { Field, Input, Textarea } from '@/components/ui/field';
import { Icon } from '@/site/ui/Icon';
import { cn } from '@/lib/utils';
import type { WizardPatch, WizardState } from './types';

export function StepCompany({
  state,
  patch,
}: {
  state: WizardState;
  patch: (value: WizardPatch) => void;
}) {
  const set = (key: keyof WizardState['company']) => (value: string) =>
    patch({ company: { [key]: value } });

  return (
    <div className="flex flex-col gap-7">
      <section className="flex flex-col gap-3">
        <h2 className="text-[0.8125rem] font-semibold">Segmento do negocio</h2>
        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {SEGMENT_LIST.map((segment) => {
            const active = state.segment === segment.id;
            return (
              <button
                key={segment.id}
                type="button"
                onClick={() => patch({ segment: segment.id, templateId: '' })}
                aria-pressed={active}
                className={cn(
                  'flex flex-col items-start gap-2.5 rounded-panel border bg-panel p-3.5 text-left transition-all',
                  active
                    ? 'border-ink shadow-pop'
                    : 'border-line hover:border-ink/25 hover:shadow-card',
                )}
              >
                <span
                  className="grid h-8 w-8 place-items-center rounded-[9px] text-white"
                  style={{ backgroundColor: segment.accent }}
                >
                  <Icon name={segment.icon} className="h-4 w-4" />
                </span>
                <span className="text-[0.8125rem] leading-tight font-medium">
                  {segment.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-[0.8125rem] font-semibold">Dados da empresa</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nome da empresa *" htmlFor="w-name" className="sm:col-span-2">
            <Input
              id="w-name"
              value={state.company.name}
              onChange={(e) => set('name')(e.target.value)}
              placeholder="Bella Italia"
              autoFocus
            />
          </Field>

          <Field label="Cidade" htmlFor="w-city">
            <Input
              id="w-city"
              value={state.company.city}
              onChange={(e) => set('city')(e.target.value)}
              placeholder="Guarapuava"
            />
          </Field>

          <Field label="Estado" htmlFor="w-state">
            <Input
              id="w-state"
              value={state.company.state}
              onChange={(e) => set('state')(e.target.value)}
              placeholder="PR"
              maxLength={2}
              className="uppercase"
            />
          </Field>

          <Field
            label="Descrição curta"
            htmlFor="w-tagline"
            className="sm:col-span-2"
            help="Deixe em branco para o sistema gerar a partir do segmento."
          >
            <Input
              id="w-tagline"
              value={state.company.tagline}
              onChange={(e) => set('tagline')(e.target.value)}
              placeholder="Cozinha italiana no centro da cidade"
            />
          </Field>

          <Field label="Telefone" htmlFor="w-phone">
            <Input
              id="w-phone"
              value={state.company.phone}
              onChange={(e) => set('phone')(e.target.value)}
              placeholder="(42) 3623-0000"
              inputMode="tel"
            />
          </Field>

          <Field label="WhatsApp" htmlFor="w-whatsapp">
            <Input
              id="w-whatsapp"
              value={state.company.whatsapp}
              onChange={(e) => set('whatsapp')(e.target.value)}
              placeholder="(42) 99999-0000"
              inputMode="tel"
            />
          </Field>

          <Field label="E-mail" htmlFor="w-email">
            <Input
              id="w-email"
              type="email"
              value={state.company.email}
              onChange={(e) => set('email')(e.target.value)}
              placeholder="contato@empresa.com.br"
            />
          </Field>

          <Field label="Instagram" htmlFor="w-instagram">
            <Input
              id="w-instagram"
              value={state.company.instagram}
              onChange={(e) => set('instagram')(e.target.value)}
              placeholder="@suaempresa"
            />
          </Field>

          <Field label="Facebook" htmlFor="w-facebook">
            <Input
              id="w-facebook"
              value={state.company.facebook}
              onChange={(e) => set('facebook')(e.target.value)}
              placeholder="/suaempresa"
            />
          </Field>

          <Field label="Site atual" htmlFor="w-site">
            <Input
              id="w-site"
              value={state.company.currentSite}
              onChange={(e) => set('currentSite')(e.target.value)}
              placeholder="https://..."
            />
          </Field>

          <Field label="Endereço" htmlFor="w-address" className="sm:col-span-2">
            <Input
              id="w-address"
              value={state.company.address}
              onChange={(e) => set('address')(e.target.value)}
              placeholder="Rua XV de Novembro, 1200"
            />
          </Field>

          <Field
            label="Sobre a empresa"
            htmlFor="w-description"
            className="sm:col-span-2"
            help="Opcional. Se ficar vazio, geramos um texto coerente com o segmento."
          >
            <Textarea
              id="w-description"
              value={state.company.description}
              onChange={(e) => set('description')(e.target.value)}
              placeholder="Conte em poucas linhas o que a empresa faz."
            />
          </Field>
        </div>
      </section>
    </div>
  );
}
