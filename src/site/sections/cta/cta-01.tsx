import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';

export const meta: SectionMeta = {
  id: 'cta-01',
  name: 'Chamada — Faixa',
  type: 'cta',
  style: 'Faixa na cor primaria com título e botoes',
  segments: 'all',
  fields: [
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    title: '',
    description: '',
    primaryLabel: 'Falar no WhatsApp',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Ligar agora',
    secondaryAction: 'phone',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company } = site;

  return (
    <SectionShell tone="primary" size="sm" label="Chamada para ação">
      <Container>
        <div className="flex flex-col items-center gap-7 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="max-w-2xl">
            <h2 className="k-title text-2xl sm:text-3xl">
              {String(data.title || `Fale com a ${company.name}`)}
            </h2>
            {data.description ? (
              <p className="mt-3 leading-relaxed opacity-85">{String(data.description)}</p>
            ) : null}
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              variant="invert"
              icon="message"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'phone')}
              label={String(data.secondaryLabel || '')}
              variant="onDark"
              icon="phone"
            />
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
