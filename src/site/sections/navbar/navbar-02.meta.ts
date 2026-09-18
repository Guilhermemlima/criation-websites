import type { SectionMeta } from '../../types';

/*
 * O componente e 'use client'. Em modulos client, TODOS os exports viram
 * referências de cliente — o objeto `meta` chegaria vazio no servidor.
 * Por isso os metadados moram neste arquivo, que permanece universal.
 */
export const meta: SectionMeta = {
  id: 'navbar-02',
  name: 'Navbar com Barra de Contato',
  type: 'navbar',
  style: 'Faixa superior com telefone e horário, logo centralizada',
  segments: 'all',
  fields: [
    { key: 'topNote', label: 'Aviso da faixa superior', type: 'text', placeholder: 'Aberto de ter a dom' },
    { key: 'ctaLabel', label: 'Texto do botao', type: 'text' },
    {
      key: 'ctaAction',
      label: 'Ação do botao',
      type: 'select',
      options: [
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Telefone', value: 'phone' },
        { label: 'Ir para Contato', value: 'contact' },
        { label: 'Ir para Cardápio', value: 'menu' },
      ],
    },
    { key: 'centered', label: 'Centralizar logo', type: 'boolean' },
  ],
  defaults: {
    topNote: '',
    ctaLabel: 'Reservar',
    ctaAction: 'whatsapp',
    centered: true,
  },
};
