'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SectionProps } from '../../types';
import { Container, Logo, cx } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';

export function Component({ data, site, runtime }: SectionProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sticky = data.sticky !== false;

  useEffect(() => {
    if (!sticky) return;
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sticky]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cx(
        'z-50 w-full transition-all duration-300',
        sticky ? 'sticky top-0' : 'relative',
        scrolled
          ? 'border-b border-site-border bg-site-bg/90 backdrop-blur-md'
          : 'border-b border-transparent bg-site-bg',
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" aria-label={site.company.name} className="shrink-0">
          <Logo company={site.company} />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Menu principal">
          {runtime.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="k-link text-sm font-medium text-site-muted hover:text-site-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Cta
            company={site.company}
            action={String(data.ctaAction || 'whatsapp')}
            label={String(data.ctaLabel || '')}
            className="hidden text-sm sm:inline-flex"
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

      {open ? (
        <div className="border-t border-site-border bg-site-bg lg:hidden">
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
              company={site.company}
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
