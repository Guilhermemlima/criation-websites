import type { SectionMeta, SectionProps } from '../../types';
import { Container, Logo } from '../../ui/primitives';
import { FacebookIcon, InstagramIcon, WhatsappIcon } from '../../ui/Icon';
import {
  facebookUrl,
  fullAddress,
  instagramUrl,
  telUrl,
  whatsappUrl,
} from '../../lib/links';

export const meta: SectionMeta = {
  id: 'footer-02',
  name: 'Rodapé — Centralizado',
  type: 'footer',
  style: 'Marca centralizada, menu em linha e assinatura discreta',
  segments: 'all',
  fields: [
    { key: 'tagline', label: 'Frase da marca', type: 'text' },
    { key: 'credit', label: 'Crédito do desenvolvedor', type: 'text' },
    { key: 'dark', label: 'Fundo escuro', type: 'boolean' },
  ],
  defaults: {
    tagline: '',
    credit: '',
    dark: true,
  },
};

export function Component({ data, site, runtime }: SectionProps) {
  const { company } = site;
  const address = fullAddress(company);
  const year = new Date().getFullYear();
  const dark = data.dark !== false;

  return (
    <footer
      className={
        dark
          ? 'bg-site-fg text-site-bg'
          : 'border-t border-site-border bg-site-surface text-site-fg'
      }
    >
      <Container className="flex flex-col items-center gap-8 py-14 text-center">
        <Logo company={company} inverted={dark} />

        {data.tagline || company.tagline ? (
          <p className="max-w-md text-sm leading-relaxed opacity-70">
            {String(data.tagline || company.tagline)}
          </p>
        ) : null}

        {runtime.nav.length ? (
          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2.5">
              {runtime.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs font-medium tracking-wider uppercase opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="flex gap-3">
          {company.whatsapp || company.phone ? (
            <SocialLink href={whatsappUrl(company)} label="WhatsApp" dark={dark}>
              <WhatsappIcon className="h-4 w-4" />
            </SocialLink>
          ) : null}
          {company.instagram ? (
            <SocialLink href={instagramUrl(company)} label="Instagram" dark={dark}>
              <InstagramIcon className="h-4 w-4" />
            </SocialLink>
          ) : null}
          {company.facebook ? (
            <SocialLink href={facebookUrl(company)} label="Facebook" dark={dark}>
              <FacebookIcon className="h-4 w-4" />
            </SocialLink>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5 text-xs opacity-60">
          {address ? <p>{address}</p> : null}
          {company.phone ? (
            <p>
              <a href={telUrl(company)}>{company.phone}</a>
            </p>
          ) : null}
        </div>

        <div
          className={`mt-2 w-full border-t pt-6 text-xs opacity-55 ${
            dark ? 'border-white/15' : 'border-site-border'
          }`}
        >
          <p>
            &copy; {year} {company.name}
            {data.credit ? ` — ${String(data.credit)}` : ''}
          </p>
        </div>
      </Container>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  dark,
  children,
}: {
  href: string;
  label: string;
  dark: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
        dark
          ? 'border-white/20 hover:border-white/50'
          : 'border-site-border hover:border-site-primary'
      }`}
    >
      {children}
    </a>
  );
}
