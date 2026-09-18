# Koda Site Builder — Arquitetura

## Regra fundamental

```
CLIENT DATA + BRAND + TEMPLATE + COMPONENT LIBRARY  ->  SITE
```

Nenhum conteúdo é acoplado a um componente. Um componente de seção recebe:

- `site` — todos os dados do cliente (empresa, branding, coleções de conteúdo);
- `data` — apenas a *cópia local* daquela instância de seção (eyebrow, título, CTA...).

Trocar `hero-01` por `hero-03` não perde nada: o conteúdo continua em `site`.

## Camadas

| Camada | Local | Depende de | Exportável |
|---|---|---|---|
| **Site runtime** | `src/site/**` | nada fora de `src/site` | **sim** — é copiado inteiro no export |
| **Builder/painel** | `src/app`, `src/components`, `src/lib` | site runtime | não |
| **Persistência** | `src/lib/projects/store.ts` (interface) + `fs-store.ts` / `supabase-store.ts` | arquivos locais ou Supabase | escolhida por variável de ambiente |

A regra "o projeto exportado não pode depender do painel" é garantida estruturalmente:
`src/site` nunca importa de `@/components`, `@/lib` ou `@/app`.

## Modelo de dados

- `Project` (metadados: id, slug, status, datas, favorito) **envolve** `SiteData`.
- `SiteData` separa: `company` (conteúdo) / `branding` (design) / `sections` (estrutura) /
  `content` (coleções reutilizáveis) / `seo`.
- `SectionInstance = { id, componentId, enabled, data }` — a ordem do array é a ordem da página.

## Template Registry

`src/site/registry/templates.ts` — um template é só uma composição:
`{ id, name, segment, sections: [{componentId, data?}], branding preset }`.
Criar um template novo = listar ids de componentes. Zero código novo.

## Component Registry

`src/site/registry/sections.ts` — cada entrada declara `meta` + `Component`.
O `meta.fields` (FieldDef[]) **dirige o editor automaticamente**: o painel de conteúdo é
gerado a partir do registry, não escrito à mão por seção.
`meta.type` + `meta.segments` alimentam a função "Trocar design" (lista compatíveis).

## Sistema de temas

Zero cor hardcoded nas seções. `buildThemeVars(branding, preset)` produz CSS custom properties
(`--k-primary`, `--k-radius`, `--k-font-heading`, `--k-shadow`, `--k-section-y`...). Os presets
visuais alteram tipografia, raio, sombra, espaçamento e tratamento das seções — não só cor.

## Preview

Preview roda em **iframe** apontando para `/preview/[slug]`. Motivo: largura real de viewport,
logo media queries e `@container` funcionam de verdade em tablet/mobile — o que não acontece
ao apenas encolher uma `div`. Atualização em tempo real por `postMessage` (sem reload).

## Exportação

`/api/projects/[id]/export` monta um ZIP com um projeto Next.js autônomo:
`src/site/**` copiado + `app/page.tsx` + `app/layout.tsx` + `globals.css` com os tokens já
resolvidos + `site-data.json` + `package.json` (4 deps) + imagens do projeto.

## Riscos técnicos identificados

1. **Deriva entre painel e site exportado** — mitigado: uma única cópia dos componentes (`src/site`).
2. **Perda de conteúdo ao trocar template** — mitigado: `company`/`content` vivem fora das seções.
3. **Preview lento com muitos dados** — mitigado: postMessage com debounce, sem reload de iframe.
4. **Registry crescendo sem controle** — mitigado: meta tipada + página `/components` que lista tudo.
5. **Storage local não concorrente** — resolvido: `SupabaseProjectStore` (Postgres) implementa a mesma interface; o modo arquivo ficou só para desenvolvimento.
6. **Undo/redo** — implementado na sessão (reducer puro em `use-builder.ts`); histórico persistido ainda não.

## Duas armadilhas que a implementacao revelou (e como estao resolvidas)

### 1. `'use client'` transforma TODOS os exports em referencias de cliente

O component registry le `meta` de cada componente no servidor. Componentes com
estado (as navbars) sao `'use client'` — e nesse caso o React Server Components
substitui **todo** export do modulo por uma referencia opaca, nao so o componente.
`meta.fields` chegava `undefined` no servidor e a pagina `/componentes` quebrava.

**Convencao adotada:** componente de secao que precise de estado declara o `meta`
num arquivo irmao `<id>.meta.ts` (universal). O registry importa o componente de um
arquivo e o meta do outro. Componentes sem estado mantem os dois no mesmo arquivo.

### 2. CSS sem `@layer` vence qualquer utilitario do Tailwind

As classes `.k-btn`, `.k-media` etc. estavam fora de camada. Pela cascata do CSS,
regra sem layer ganha de regra em `@layer` — entao `.k-btn { display: inline-flex }`
anulava o `hidden` do Tailwind no mesmo elemento, e botoes que deveriam sumir no
mobile continuavam ocupando espaco (overflow horizontal de 26px).

**Solucao:** todo o conteudo de `site.css` vive em `@layer components`. Os
utilitarios do Tailwind (layer `utilities`) voltam a ter precedencia.

## Verificacoes feitas nesta entrega

- `npm run build` do painel: sem erros.
- `npx tsc --noEmit`: sem erros.
- Os 10 templates renderizados a 375px: **zero** overflow horizontal em todos.
- Projeto exportado (`restaurant-premium`): `npm install && npm run build` roda
  isolado e pre-renderiza o site como conteudo estatico, com os tokens `--k-*`
  resolvidos no HTML e o JSON-LD presente.
- "Trocar design" validado na pratica: hero editorial -> hero de imagem cheia
  preservando eyebrow, titulo, subtitulo, rotulos e acoes dos botoes.

## Persistência no Supabase

- Tabela `projects`: metadados em colunas (id, slug único, status, favorito, revisão,
  datas) e o `SiteData` inteiro em `site jsonb`.
- A listagem lê só o necessário direto do JSON pelo Postgres
  (`logo:site->company->>logo`, `city:...`), sem baixar o site inteiro.
- Acesso **somente pelo servidor** com a chave de serviço; RLS ligado sem políticas
  bloqueia a chave pública.
- Escolha do armazenamento (`store.ts`): `KODA_STORAGE` força; senão Supabase se houver
  `SUPABASE_URL` + chave; na Vercel sem Supabase, erro explícito.
- O preview do builder carrega por **id** (`/preview/<id>`), que nunca muda. O slug é
  editável e só vale depois de salvo; usá-lo no iframe causava 404 durante a edição.

## Estado do builder

`use-builder.ts` é um reducer puro. Nenhuma função de estado faz I/O: o salvamento
automático é um efeito que observa um contador de versão, salva uma vez por vez,
reagenda se houver mudança durante o envio e tenta de novo em caso de falha.
(A versão anterior fazia efeitos dentro de `setState`; o React em desenvolvimento
executa esses callbacks duas vezes, duplicando histórico e salvamentos.)

## Reordenação

`use-sortable.ts` substitui o drag and drop nativo do HTML5. O arraste começa só pela
alça (pointer events: mouse, toque e caneta) e as setas ↑/↓ movem o item. Com
`draggable` no item inteiro, não era possível selecionar texto nos campos dentro dele.
