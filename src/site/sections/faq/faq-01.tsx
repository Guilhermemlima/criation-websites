import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'faq-01',
  name: 'Dúvidas — Acordeão',
  type: 'faq',
  style: 'Lista de perguntas que abrem ao clicar (sem JavaScript)',
  segments: 'all',
  collections: ['faq'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'ctaLabel', label: 'Botao final', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    eyebrow: 'Dúvidas frequentes',
    title: '',
    description: '',
    ctaLabel: 'Ainda tenho dúvidas',
    ctaAction: 'whatsapp',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const items = content.faq;
  if (!items.length) return null;

  return (
    <SectionShell id="faq" label="Dúvidas frequentes">
      <Container narrow>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Dúvidas frequentes')}
          title={String(data.title || 'Perguntas frequentes')}
          description={String(data.description || '')}
        />

        <div className="mt-11 flex flex-col gap-3">
          {items.map((item) => (
            <details
              key={item.id}
              className="group rounded-site border border-site-border bg-site-bg px-5 open:shadow-site"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4.5 text-left font-medium [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 shrink-0 rotate-90 text-site-muted transition-transform duration-200 group-open:-rotate-90"
                />
              </summary>
              <p className="pb-5 text-sm leading-[1.75] text-site-muted">{item.answer}</p>
            </details>
          ))}
        </div>

        {data.ctaLabel ? (
          <div className="mt-10 flex justify-center">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
              variant="outline"
              icon="message"
            />
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
