# Koda Site Builder

Fábrica de sites semiautomatizada: dados do cliente + identidade visual + template
+ biblioteca de componentes = site pronto, real e editável.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

Sem configuração nenhuma, os projetos ficam em arquivos (`data/projects/`). Para usar
o banco, siga a seção abaixo.

## Banco de dados (Supabase)

1. **Crie a tabela.** No painel do Supabase, abra *SQL Editor*, cole o conteúdo de
   `supabase/migrations/20260918000000_create_projects.sql` e execute.
   (Com a CLI do Supabase: `supabase db push`.)
2. **Configure as variáveis.** Copie `.env.example` para `.env.local` e preencha
   `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (*Project Settings → API*).
   A chave de serviço **nunca** pode ter prefixo `NEXT_PUBLIC_`.
3. **Reinicie** o `npm run dev`. Em *Configurações* o painel mostra
   "Armazenamento: Supabase (Postgres)".
4. **(Opcional) Traga os projetos locais:** `npm run db:import` copia tudo de
   `data/projects/` para o Supabase. Pode rodar mais de uma vez sem duplicar.

Na Vercel, a integração oficial Supabase ↔ Vercel já cria as variáveis. Se o app
subir na Vercel sem Supabase configurado, ele falha com uma mensagem explicando o
motivo — lá não existe disco gravável para o modo arquivo.

A tabela usa RLS ligado e nenhuma política: só o servidor, com a chave de serviço,
lê e grava. A chave pública (`anon`) não enxerga nada.

## Fluxo

1. **Criar projeto** → wizard de 3 etapas (Empresa → Identidade → Template).
   Só nome e segmento são obrigatórios; o resto o sistema preenche.
   O botão **Gerar agora** pula direto para o site, para uso em reunião comercial.
2. **Builder** (`/builder/<id>`) → painel esquerdo (Conteúdo / Design / Seções / Config)
   e preview ao vivo no centro, com Desktop / Tablet / Mobile / recarregar / tela cheia.
3. **Modo apresentação** → `/preview/<slug>` mostra só o site, sem nenhum sinal do painel.
4. **Exportar** → ZIP com um projeto Next.js independente.

## Onde as coisas moram

| O quê | Onde |
|---|---|
| Runtime do site (exportável, não importa nada do painel) | `src/site/` |
| Componentes de seção | `src/site/sections/<tipo>/<id>.tsx` |
| Registro de componentes | `src/site/registry/sections.ts` |
| Registro de templates | `src/site/registry/templates.ts` |
| Registro de segmentos | `src/site/registry/segments.ts` |
| Presets visuais e tokens de tema | `src/site/theme/` |
| Pacotes de conteúdo por segmento | `src/lib/content/packs.ts` |
| Painel (dashboard, wizard, builder) | `src/app`, `src/components` |
| Projetos salvos | `data/projects/<id>.json` |
| Imagens enviadas | `public/uploads/<projeto>/` |

## Adicionar coisas novas

**Um template novo** — só listar ids de componentes existentes em
`src/site/registry/templates.ts`. Nenhum código de componente é necessário.

**Um componente de seção novo** — criar o arquivo em `src/site/sections/<tipo>/`,
exportando `meta` (com `fields`, que geram o formulário do editor automaticamente)
e `Component`; depois incluir o import em `src/site/registry/sections.ts`.
Se o componente precisar de estado, o `meta` vai num arquivo `<id>.meta.ts` irmão
(ver ARCHITECTURE.md).

**Um segmento novo** — entrada em `segments.ts`, pacote de conteúdo em `packs.ts`
e templates combinando componentes que já existem.

Detalhes de arquitetura, decisões e riscos: [ARCHITECTURE.md](ARCHITECTURE.md).
