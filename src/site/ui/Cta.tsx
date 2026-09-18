import type { Company } from '../types';
import { ctaHref, isExternal } from '../lib/links';
import { cx } from './primitives';
import { Icon } from './Icon';

type Variant = 'primary' | 'accent' | 'outline' | 'invert' | 'onDark';

const VARIANTS: Record<Variant, string> = {
  primary: 'k-btn-primary',
  accent: 'k-btn-accent',
  outline: 'k-btn-outline',
  invert: 'k-btn-invert',
  onDark: 'k-btn-on-dark',
};

/**
 * Botao de ação ligado aos dados reais do cliente.
 * Se a ação não tiver dado correspondente (ex: sem WhatsApp), o botao
 * cai para a ancora de contato em vez de gerar um link quebrado.
 */
export function Cta({
  company,
  action,
  label,
  variant = 'primary',
  icon,
  className,
  message,
}: {
  company: Company;
  action: string;
  label: string;
  variant?: Variant;
  icon?: string;
  className?: string;
  message?: string;
}) {
  if (!label) return null;
  const href = ctaHref(company, action, message);
  const external = isExternal(href);

  return (
    <a
      href={href}
      className={cx('k-btn', VARIANTS[variant], className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {icon ? <Icon name={icon} className="h-[1.05em] w-[1.05em]" /> : null}
      {label}
    </a>
  );
}
