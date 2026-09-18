import type { ReactNode } from 'react';
import type { Company } from '../types';
import { Icon } from './Icon';
import { initials } from '../lib/links';

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

/* ------------------------------------------------------------------ */
/* Estrutura                                                           */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  narrow,
  className,
}: {
  children: ReactNode;
  narrow?: boolean;
  className?: string;
}) {
  return (
    <div className={cx('k-container', narrow && 'k-container-narrow', className)}>
      {children}
    </div>
  );
}

export function SectionShell({
  id,
  children,
  tone = 'base',
  size = 'default',
  className,
  label,
}: {
  id?: string;
  children: ReactNode;
  tone?: 'base' | 'surface' | 'primary' | 'secondary';
  size?: 'default' | 'sm';
  className?: string;
  label?: string;
}) {
  const toneClass =
    tone === 'surface'
      ? 'bg-site-surface'
      : tone === 'primary'
        ? 'bg-site-primary text-site-primary-fg'
        : tone === 'secondary'
          ? 'bg-site-secondary text-site-secondary-fg'
          : 'bg-site-bg';

  return (
    <section
      id={id}
      aria-label={label}
      className={cx(
        size === 'sm' ? 'k-section-sm' : 'k-section',
        toneClass,
        className,
      )}
    >
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cabecalho de seção                                                  */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  inverted,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: 'center' | 'left';
  inverted?: boolean;
}) {
  if (!eyebrow && !title && !description) return null;
  return (
    <header
      className={cx(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center mx-auto max-w-2xl' : 'items-start',
      )}
    >
      {eyebrow ? (
        <span className={cx('k-eyebrow', inverted && 'text-current opacity-75')}>
          {eyebrow}
        </span>
      ) : null}
      {title ? <h2 className="k-title">{title}</h2> : null}
      {description ? (
        <p className={cx('k-lead', inverted && 'text-current opacity-80')}>
          {description}
        </p>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Imagens                                                             */
/* ------------------------------------------------------------------ */

/**
 * Imagem com proporção fixa e placeholder temático quando não há arquivo.
 * Evita layout shift e evita imagem quebrada em demonstrações.
 *
 * `ratio="fill"` ignora a proporção e ocupa 100% da altura do pai —
 * necessário em grades com linhas de altura fixa (mosaicos), onde uma
 * proporção própria desalinharia as células.
 */
export function Media({
  src,
  alt,
  ratio = '4/3',
  className,
  icon = 'camera',
  priority,
  zoom,
  rounded = 'default',
}: {
  src?: string;
  alt: string;
  ratio?: string;
  className?: string;
  icon?: string;
  priority?: boolean;
  zoom?: boolean;
  rounded?: 'default' | 'lg' | 'none' | 'full';
}) {
  const radius =
    rounded === 'lg'
      ? 'rounded-site-lg'
      : rounded === 'none'
        ? 'rounded-none'
        : rounded === 'full'
          ? 'rounded-full'
          : 'rounded-site';

  return (
    <div
      className={cx('k-media', zoom && 'k-zoom', radius, ratio === 'fill' && 'h-full', className)}
      style={ratio === 'fill' ? undefined : { aspectRatio: ratio }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
        />
      ) : (
        <div
          className="absolute inset-0 grid place-items-center"
          style={{
            background:
              'linear-gradient(135deg, var(--k-surface-2), var(--k-accent-soft))',
          }}
        >
          <Icon name={icon} className="h-8 w-8 text-site-muted opacity-50" />
          <span className="sr-only">{alt}</span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Marca                                                               */
/* ------------------------------------------------------------------ */

export function Logo({
  company,
  className,
  inverted,
}: {
  company: Company;
  className?: string;
  inverted?: boolean;
}) {
  if (company.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={company.logo}
        alt={company.name}
        className={cx('h-9 w-auto object-contain md:h-10', className)}
      />
    );
  }
  return (
    <span className={cx('flex items-center gap-2.5', className)}>
      <span
        className={cx(
          'grid h-9 w-9 place-items-center rounded-site text-sm font-bold',
          inverted
            ? 'bg-white/15 text-white'
            : 'bg-site-primary text-site-primary-fg',
        )}
        aria-hidden="true"
      >
        {initials(company.name) || 'K'}
      </span>
      <span
        className="font-site-heading text-[1.05rem] leading-tight font-semibold"
        style={{ letterSpacing: 'var(--k-heading-tracking)' }}
      >
        {company.name}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Avaliação                                                           */
/* ------------------------------------------------------------------ */

export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  const value = Math.max(0, Math.min(5, Math.round(rating || 5)));
  return (
    <div
      className={cx('flex gap-0.5 text-site-accent', className)}
      role="img"
      aria-label={`${value} de 5 estrelas`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill={i < value ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m12 3 2.6 5.5 5.9.8-4.3 4.2 1 6-5.2-2.8L6.8 19.5l1-6L3.5 9.3l5.9-.8L12 3Z" />
        </svg>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Badge / pill                                                        */
/* ------------------------------------------------------------------ */

export function Pill({
  children,
  tone = 'primary',
  className,
}: {
  children: ReactNode;
  tone?: 'primary' | 'accent' | 'glass';
  className?: string;
}) {
  const toneClass =
    tone === 'accent'
      ? 'bg-site-accent-soft text-site-fg'
      : tone === 'glass'
        ? 'bg-white/12 text-white ring-1 ring-white/25'
        : 'bg-site-primary-soft text-site-primary';
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold',
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}
