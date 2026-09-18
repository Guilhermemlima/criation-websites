import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Icon } from '../../ui/Icon';
import {
  fullAddress,
  mailUrl,
  mapEmbedUrl,
  mapLinkUrl,
  telUrl,
  whatsappUrl,
} from '../../lib/links';

export const meta: SectionMeta = {
  id: 'contact-02',
  name: 'Contato — Cartões de Ação',
  type: 'contact',
  style: 'Cartões clicaveis de contato e mapa em largura total abaixo',
  segments: 'all',
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'showMap', label: 'Mostrar mapa', type: 'boolean' },
  ],
  defaults: {
    eyebrow: 'Contato',
    title: '',
    description: '',
    showMap: true,
  },
};

interface Card {
  icon: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export function Component({ data, site }: SectionProps) {
  const { company } = site;
  const address = fullAddress(company);

  const cards: Card[] = [];
  if (company.whatsapp || company.phone) {
    cards.push({
      icon: 'message',
      label: 'WhatsApp',
      value: company.whatsapp || company.phone,
      href: whatsappUrl(company),
      external: true,
    });
  }
  if (company.phone) {
    cards.push({
      icon: 'phone',
      label: 'Telefone',
      value: company.phone,
      href: telUrl(company),
      external: true,
    });
  }
  if (company.email) {
    cards.push({
      icon: 'mail',
      label: 'E-mail',
      value: company.email,
      href: mailUrl(company),
      external: true,
    });
  }
  if (address) {
    cards.push({
      icon: 'mapPin',
      label: 'Endereço',
      value: address,
      href: mapLinkUrl(company),
      external: true,
    });
  }

  const showMap = data.showMap !== false && Boolean(address || company.city);

  return (
    <SectionShell id="contact" label="Contato">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Contato')}
          title={String(data.title || 'Como falar com a gente')}
          description={String(data.description || '')}
        />

        {cards.length ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="k-card group flex flex-col gap-3 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-site-primary"
              >
                <span className="grid h-11 w-11 place-items-center rounded-site bg-site-primary-soft text-site-primary transition-colors group-hover:bg-site-primary group-hover:text-site-primary-fg">
                  <Icon name={card.icon} className="h-5 w-5" />
                </span>
                <span className="text-xs tracking-wider text-site-muted uppercase">
                  {card.label}
                </span>
                <span className="text-sm leading-snug font-medium break-words">
                  {card.value}
                </span>
              </a>
            ))}
          </div>
        ) : null}

        {company.hours.length ? (
          <dl className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-3 rounded-site-lg bg-site-surface px-6 py-5 text-sm">
            {company.hours.map((hour) => (
              <div key={hour.id} className="flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-site-primary" />
                <dt className="font-medium">{hour.label}:</dt>
                <dd className="text-site-muted">{hour.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>

      {showMap ? (
        <div className="mt-14 h-[20rem] w-full sm:h-[24rem]">
          <iframe
            src={mapEmbedUrl(company)}
            title={`Localização de ${company.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 grayscale-[.25]"
          />
        </div>
      ) : null}
    </SectionShell>
  );
}
