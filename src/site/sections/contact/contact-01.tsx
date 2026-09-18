import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { Icon, InstagramIcon, FacebookIcon } from '../../ui/Icon';
import {
  facebookUrl,
  fullAddress,
  instagramHandle,
  instagramUrl,
  mailUrl,
  mapEmbedUrl,
  telUrl,
} from '../../lib/links';

export const meta: SectionMeta = {
  id: 'contact-01',
  name: 'Contato — Dados e Mapa',
  type: 'contact',
  style: 'Coluna com telefone, endereço e horários ao lado do mapa',
  segments: 'all',
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'ctaLabel', label: 'Botao principal', type: 'text' },
    { key: 'showMap', label: 'Mostrar mapa', type: 'boolean' },
  ],
  defaults: {
    eyebrow: 'Contato',
    title: '',
    description: '',
    ctaLabel: 'Chamar no WhatsApp',
    showMap: true,
  },
};

export function Component({ data, site }: SectionProps) {
  const { company } = site;
  const address = fullAddress(company);
  const showMap = data.showMap !== false && Boolean(address || company.city);

  return (
    <SectionShell id="contact" tone="surface" label="Contato">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow={String(data.eyebrow || 'Contato')}
              title={String(data.title || 'Fale com a gente')}
              description={String(data.description || '')}
            />

            <ul className="mt-9 flex flex-col gap-5">
              {company.phone ? (
                <ContactRow icon="phone" label="Telefone">
                  <a href={telUrl(company)} className="k-link font-medium">
                    {company.phone}
                  </a>
                </ContactRow>
              ) : null}
              {company.email ? (
                <ContactRow icon="mail" label="E-mail">
                  <a href={mailUrl(company)} className="k-link font-medium break-all">
                    {company.email}
                  </a>
                </ContactRow>
              ) : null}
              {address ? (
                <ContactRow icon="mapPin" label="Endereço">
                  <span className="font-medium">{address}</span>
                </ContactRow>
              ) : null}
              {company.hours.length ? (
                <ContactRow icon="clock" label="Horários">
                  <dl className="flex flex-col gap-1">
                    {company.hours.map((hour) => (
                      <div key={hour.id} className="flex gap-2 text-sm">
                        <dt className="font-medium">{hour.label}:</dt>
                        <dd className="text-site-muted">{hour.value}</dd>
                      </div>
                    ))}
                  </dl>
                </ContactRow>
              ) : null}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {data.ctaLabel ? (
                <Cta
                  company={company}
                  action="whatsapp"
                  label={String(data.ctaLabel)}
                  icon="message"
                />
              ) : null}
              {company.instagram ? (
                <a
                  href={instagramUrl(company)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-site-btn border border-site-border px-4 py-2.5 text-sm font-medium"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {instagramHandle(company)}
                </a>
              ) : null}
              {company.facebook ? (
                <a
                  href={facebookUrl(company)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-site-btn border border-site-border"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          {showMap ? (
            <div className="overflow-hidden rounded-site-lg border border-site-border">
              <iframe
                src={mapEmbedUrl(company)}
                title={`Localização de ${company.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[22rem] w-full"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </SectionShell>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-site bg-site-bg text-site-primary shadow-site">
        <Icon name={icon} className="h-4.5 w-4.5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs tracking-wider text-site-muted uppercase">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </li>
  );
}
