'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { SectionProps } from '../../types';
import { Container, Logo, cx } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { instagramHandle } from '../../lib/links';

export function Component({ data, site, runtime }: SectionProps) {
  const [open, setOpen] = useState(false);
  const { company } = site;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-site-border bg-site-bg/85 backdrop-blur-md">
        <Container className="flex h-[4.5rem] items-center justify-between gap-6">
          <a href="#top" aria-label={company.name}>
            <Logo company={company} />
          </a>
          <div className="flex items-center gap-3">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel || '')}
              variant="outline"
              className="hidden text-sm sm:inline-flex"
            />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 rounded-site-btn bg-site-fg px-4 py-2.5 text-sm font-semibold text-site-bg"
              aria-label="Abrir menu"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </Container>
      </header>

      <div
        className={cx(
          'fixed inset-0 z-[60] transition-opacity duration-300',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
      >
        <div className="absolute inset-0 bg-site-fg" />
        <Container className="relative flex h-full flex-col py-6 text-site-bg">
          <div className="flex items-center justify-between">
            <span className="text-sm tracking-[0.2em] uppercase opacity-70">
              {company.name}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full border border-current/30"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col justify-center gap-2"
            aria-label="Menu principal"
          >
            {runtime.nav.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-current/15 py-4"
              >
                <span className="font-site-heading text-3xl sm:text-5xl">
                  {link.label}
                </span>
                <span className="flex items-center gap-4 opacity-50">
                  <span className="text-xs">0{i + 1}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm opacity-75">
            {company.phone ? <span>{company.phone}</span> : null}
            {company.instagram ? <span>{instagramHandle(company)}</span> : null}
            {company.city ? <span>{company.city}</span> : null}
          </div>
        </Container>
      </div>
    </>
  );
}
