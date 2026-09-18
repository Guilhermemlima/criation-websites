import type { SectionMeta } from '../../types';

/*
 * O componente e 'use client'. Em modulos client, TODOS os exports viram
 * referências de cliente — o objeto `meta` chegaria vazio no servidor.
 * Por isso os metadados moram neste arquivo, que permanece universal.
 */
export const meta: SectionMeta = {
  id: 'navbar-03',
  name: 'Navbar Overlay',
  type: 'navbar',
  style: 'Minimalista com menu em tela cheia — visual editorial',
  segments: 'all',
  fields: [
    { key: 'ctaLabel', label: 'Texto do botao', type: 'text' },
    {
      key: 'ctaAction',
      label: 'Ação do botao',
      type: 'select',
      options: [
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Telefone', value: 'phone' },
        { label: 'Ir para Contato', value: 'contact' },
      ],
    },
  ],
  defaults: {
    ctaLabel: 'Fale conosco',
    ctaAction: 'whatsapp',
  },
};
