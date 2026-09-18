import type { SectionMeta } from '../../types';

/*
 * O componente e 'use client'. Em modulos client, TODOS os exports viram
 * referências de cliente — o objeto `meta` chegaria vazio no servidor.
 * Por isso os metadados moram neste arquivo, que permanece universal.
 */
export const meta: SectionMeta = {
  id: 'navbar-01',
  name: 'Navbar Moderna',
  type: 'navbar',
  style: 'Logo a esquerda, menu a direita, fica solida ao rolar',
  segments: 'all',
  fields: [
    { key: 'ctaLabel', label: 'Texto do botao', type: 'text', placeholder: 'Fale conosco' },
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
    { key: 'sticky', label: 'Fixar no topo', type: 'boolean' },
  ],
  defaults: {
    ctaLabel: 'Fale conosco',
    ctaAction: 'whatsapp',
    sticky: true,
  },
};
