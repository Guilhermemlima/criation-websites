'use client';

import { useEffect, useState } from 'react';
import type { SiteData } from '@/site/types';
import { SiteRenderer } from '@/site/SiteRenderer';
import { googleFontsHref } from '@/site/theme/theme';
import { normalizeHex } from '@/site/theme/color';

export const PREVIEW_MESSAGE = 'koda:site';
export const PREVIEW_READY = 'koda:ready';

/**
 * Renderiza o site dentro do iframe de preview.
 *
 * O HTML inicial vem do servidor (bom para o link de demonstração);
 * depois disso, o builder envia atualizacoes por postMessage — sem reload,
 * sem perder posicao de rolagem.
 */
export function LivePreview({ initial }: { initial: SiteData }) {
  const [site, setSite] = useState<SiteData>(initial);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; site?: SiteData };
      if (data?.type === PREVIEW_MESSAGE && data.site) {
        setSite(data.site);
      }
    }

    window.addEventListener('message', onMessage);
    window.parent?.postMessage({ type: PREVIEW_READY }, window.location.origin);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Fonte do preset e cor de fundo da página acompanham o projeto.
  useEffect(() => {
    const id = 'koda-preview-fonts';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    const href = googleFontsHref(site.branding);
    if (link.href !== href) link.href = href;
    document.body.style.backgroundColor = normalizeHex(site.branding.background);
  }, [site.branding]);

  return <SiteRenderer site={site} />;
}
