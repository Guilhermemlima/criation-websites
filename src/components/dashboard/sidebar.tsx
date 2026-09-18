'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  Blocks,
  LayoutDashboard,
  LayoutTemplate,
  Menu,
  PanelsTopLeft,
  Plus,
  Settings,
  Shapes,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/projetos', label: 'Projetos', icon: PanelsTopLeft },
  { href: '/templates', label: 'Templates', icon: LayoutTemplate },
  { href: '/segmentos', label: 'Segmentos', icon: Shapes },
  { href: '/componentes', label: 'Componentes', icon: Blocks },
  { href: '/configurações', label: 'Configurações', icon: Settings },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed top-3.5 left-3.5 z-40 grid h-9 w-9 place-items-center rounded-[10px] border border-line bg-panel shadow-card lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-ink/30 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Fechar menu"
        />
      ) : null}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[15.5rem] flex-col border-r border-line bg-panel transition-transform duration-200 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-15 items-center justify-between gap-2 border-b border-line px-4">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-ink text-[0.8125rem] font-bold text-white">
              K
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[0.875rem] font-semibold tracking-tight">Koda</span>
              <span className="mt-0.5 text-[0.6875rem] text-ink-faint">Site Builder</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-8 w-8 place-items-center rounded-lg text-ink-faint hover:bg-line-soft lg:hidden"
            aria-label="Fechar menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-3 py-3">
          <Link
            href="/novo"
            onClick={() => setOpen(false)}
            className="flex h-9.5 w-full items-center justify-center gap-2 rounded-[10px] bg-ink text-sm font-medium text-white transition-colors hover:bg-ink/90"
          >
            <Plus className="h-4 w-4" />
            Criar projeto
          </Link>
        </div>

        <nav className="scroll-slim flex-1 overflow-y-auto px-3 pb-4">
          <ul className="flex flex-col gap-0.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <NavItem {...item} onNavigate={() => setOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-line px-4 py-3.5">
          <p className="text-[0.6875rem] leading-relaxed text-ink-faint">
            Ferramenta interna — projetos ficam em{' '}
            <code className="rounded bg-line-soft px-1 py-0.5">data/projects</code>
          </p>
        </div>
      </aside>
    </>
  );
}

function NavItem({
  href,
  label,
  icon: Icon,
  exact,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'relative flex h-9 items-center gap-2.5 rounded-[9px] px-2.5 text-sm transition-colors',
        active
          ? 'bg-line-soft font-medium text-ink'
          : 'text-ink-soft hover:bg-line-soft/70 hover:text-ink',
      )}
    >
      {active ? (
        <span className="absolute top-1/2 -left-3 h-4.5 w-[3px] -translate-y-1/2 rounded-r-full bg-brand" />
      ) : null}
      <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.75} />
      {label}
    </Link>
  );
}
