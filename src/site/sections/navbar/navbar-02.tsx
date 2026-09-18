'use client';

import { useEffect, useState } from 'react';
import { Clock, Menu, MapPin, Phone, X } from 'lucide-react';
import type { SectionProps } from '../../types';
import { Container, Logo, cx } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { telUrl } from '../../lib/links';

export function Component({ data, site, runtime }: SectionProps) {
  const [open, setOpen] = useState(false);
  const { company } = site;
  const centered = data.centered !== false;
  const note = String(data.topNote || company.hours[0]?.value || '');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="relative z-50 w-full">
      <div className="bg-site-primary text-site-primary-fg">
        <Container className="flex h-10 items-center justify-between gap-4 text-xs">
          <span className="flex items-center gap-2 truncate">
            {note ? (
              <>
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{note}</span>
              </>
            ) : company.city ? (
              <>
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{company.city}</span>
              </>
            ) : null}
          </span>
          {company.phone ? (
            <a href={telUrl(company)} className="flex items-center gap-2 font-medium">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {company.phone}
            </a>
          ) : null}
        </Container>
      </div>

      <div className="border-b border-site-border bg-site-bg">
        <Container
          className={cx(
            'flex h-[4.75rem] items-center gap-6',
            centered ? 'justify-between lg:justify-center lg:gap-10' : 'justify-between',
          )}
        >
          {centered ? (
            <nav
              className="hidden flex-1 items-center justify-end gap-7 lg:flex"
              aria-label="Menu principal"
            >
              {runtime.nav.slice(0, 3).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="k-link text-[0.8rem] font-medium tracking-[0.12em] uppercase"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ) : null}

          <a href="#top" aria-label={company.name} className="shrink-0">
            <Logo company={company} />
          </a>

          <nav
            className={cx(
              'hidden items-center gap-7 lg:flex',
              centered ? 'flex-1 justify-start' : 'ml-auto',
            )}
            aria-label={centered ? 'Menu principal (continuação)' : 'Menu principal'}
          >
            {(centered ? runtime.nav.slice(3) : runtime.nav).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="k-link text-[0.8rem] font-medium tracking-[0.12em] uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel || '')}
              className="hidden text-xs lg:inline-flex"
            />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-site border border-site-border lg:hidden"
              aria-expanded={open}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </div>

      {open ? (
        <div className="absolute inset-x-0 top-full border-b border-site-border bg-site-bg shadow-site-lg lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {runtime.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-site px-2 py-3 text-base font-medium hover:bg-site-surface"
              >
                {link.label}
              </a>
            ))}
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel || '')}
              className="mt-3 w-full"
            />
          </Container>
        </div>
      ) : null}
    </header>
  );
}
