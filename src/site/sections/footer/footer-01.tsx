import type { SectionMeta, SectionProps } from '../../types';
import { Container, Logo } from '../../ui/primitives';
import { FacebookIcon, Icon, InstagramIcon, WhatsappIcon } from '../../ui/Icon';
import {
  facebookUrl,
  fullAddress,
  instagramUrl,
  mailUrl,
  telUrl,
  whatsappUrl,
} from '../../lib/links';

export const meta: SectionMeta = {
  id: 'footer-01',
  name: 'Rodapé — Completo',
  type: 'footer',
  style: 'Quatro colunas com marca, menu, contato e horários',
  segments: 'all',
  fields: [
    { key: 'about', label: 'Texto da marca', type: 'textarea' },
    { key: 'note', label: 'Aviso legal', type: 'text' },
    { key: 'credit', label: 'Crédito do desenvolvedor', type: 'text' },
  ],
  defaults: {
    about: '',
    note: '',
    credit: '',
  },
};

export function Component({ data, site, runtime }: SectionProps) {
  const { company } = site;
  const address = fullAddress(company);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-site-border bg-site-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="lg:col-span-1">
          <Logo company={company} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-site-muted">
            {String(data.about || company.tagline || company.description)}
          </p>
          <div className="mt-5 flex gap-2.5">
            {company.whatsapp || company.phone ? (
              <SocialLink href={whatsappUrl(company)} label="WhatsApp">
                <WhatsappIcon className="h-4 w-4" />
              </SocialLink>
            ) : null}
            {company.instagram ? (
              <SocialLink href={instagramUrl(company)} label="Instagram">
                <InstagramIcon className="h-4 w-4" />
              </SocialLink>
            ) : null}
            {company.facebook ? (
              <SocialLink href={facebookUrl(company)} label="Facebook">
                <FacebookIcon className="h-4 w-4" />
              </SocialLink>
            ) : null}
          </div>
        </div>

        {runtime.nav.length ? (
          <nav aria-label="Rodapé">
            <h2 className="text-xs font-semibold tracking-wider uppercase">Navegação</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {runtime.nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="k-link text-sm text-site-muted">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div>
          <h2 className="text-xs font-semibold tracking-wider uppercase">Contato</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-site-muted">
            {company.phone ? (
              <li>
                <a href={telUrl(company)} className="k-link">
                  {company.phone}
                </a>
              </li>
            ) : null}
            {company.email ? (
              <li>
                <a href={mailUrl(company)} className="k-link break-all">
                  {company.email}
                </a>
              </li>
            ) : null}
            {address ? <li className="leading-relaxed">{address}</li> : null}
          </ul>
        </div>

        {company.hours.length ? (
          <div>
            <h2 className="text-xs font-semibold tracking-wider uppercase">Horários</h2>
            <dl className="mt-4 flex flex-col gap-2.5 text-sm text-site-muted">
              {company.hours.map((hour) => (
                <div key={hour.id} className="flex items-start gap-2">
                  <Icon name="clock" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <dt className="font-medium text-site-fg">{hour.label}:</dt>
                  <dd>{hour.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </Container>

      <div className="border-t border-site-border">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-site-muted sm:flex-row">
          <p>
            &copy; {year} {company.name}. Todos os direitos reservados.
          </p>
          <p className="text-center sm:text-right">
            {String(data.note || '')}
            {data.note && data.credit ? ' — ' : ''}
            {String(data.credit || '')}
          </p>
        </Container>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-site border border-site-border text-site-muted transition-colors hover:border-site-primary hover:text-site-primary"
    >
      {children}
    </a>
  );
}
