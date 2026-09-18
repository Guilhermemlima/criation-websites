import JSZip from 'jszip';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Project } from '@/types/project';
import type { SiteData } from '@/site/types';
import { googleFontsHref } from '@/site/theme/theme';
import { slugify } from '../utils';

/**
 * Gera um projeto Next.js autonomo.
 *
 * A pasta src/site é copiada inteira: é a mesma que o painel usa para
 * renderizar o preview, o que garante que o exportado e o preview são
 * exatamente o mesmo site. O projeto resultante não importa nada do painel.
 */
export async function exportProjectZip(project: Project): Promise<Uint8Array> {
  const zip = new JSZip();
  const site = project.site;
  const root = slugify(project.slug || project.name) || 'site';
  const folder = zip.folder(root);
  if (!folder) throw new Error('Falha ao criar a pasta do projeto.');

  // 1. Runtime do site (componentes, registries, tema)
  await addDirectory(folder, path.join(process.cwd(), 'src', 'site'), 'src/site');

  // 2. Dados do cliente
  folder.file('src/data/site-data.json', JSON.stringify(site, null, 2));

  // 3. Aplicacao
  folder.file('src/app/globals.css', GLOBALS_CSS);
  folder.file('src/app/layout.tsx', layoutFile(site));
  folder.file('src/app/page.tsx', PAGE_FILE);

  // 4. Configuracao
  folder.file('package.json', packageJson(root));
  folder.file('tsconfig.json', TSCONFIG);
  folder.file('next.config.ts', NEXT_CONFIG);
  folder.file('postcss.config.mjs', POSTCSS);
  folder.file('next-env.d.ts', NEXT_ENV);
  folder.file('.gitignore', GITIGNORE);
  folder.file('README.md', readme(project));

  // 5. Apenas as imagens realmente referenciadas pelo projeto
  await addReferencedUploads(folder, site);

  return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}

/* ------------------------------------------------------------------ */
/* Copia de arquivos                                                   */
/* ------------------------------------------------------------------ */

async function addDirectory(
  zip: JSZip,
  absoluteDir: string,
  zipPrefix: string,
): Promise<void> {
  let entries: string[];
  try {
    entries = await fs.readdir(absoluteDir, { recursive: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const abs = path.join(absoluteDir, entry);
    const stat = await fs.stat(abs).catch(() => null);
    if (!stat?.isFile()) continue;
    const content = await fs.readFile(abs);
    const relative = entry.split(path.sep).join('/');
    zip.file(`${zipPrefix}/${relative}`, content);
  }
}

/** Coleta todo caminho /uploads/... citado no JSON do site. */
function collectUploadPaths(value: unknown, found: Set<string> = new Set()): Set<string> {
  if (typeof value === 'string') {
    if (value.startsWith('/uploads/')) found.add(value);
    return found;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectUploadPaths(item, found);
    return found;
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectUploadPaths(item, found);
  }
  return found;
}

async function addReferencedUploads(zip: JSZip, site: SiteData): Promise<void> {
  const paths = collectUploadPaths(site);
  for (const publicPath of paths) {
    const relative = publicPath.replace(/^\//, '');
    const abs = path.join(process.cwd(), 'public', ...relative.split('/'));
    try {
      const content = await fs.readFile(abs);
      zip.file(`public/${relative}`, content);
    } catch {
      // Imagem ausente não interrompe a exportação.
    }
  }
}

/* ------------------------------------------------------------------ */
/* Arquivos gerados                                                    */
/* ------------------------------------------------------------------ */

const GLOBALS_CSS = `@import 'tailwindcss';
@import '../site/site.css';

html,
body {
  margin: 0;
  padding: 0;
}
`;

function layoutFile(site: SiteData): string {
  const fontsHref = googleFontsHref(site.branding);
  return `import type { Metadata } from 'next';
import './globals.css';
import siteData from '../data/site-data.json';
import type { SiteData } from '../site/types';

const site = siteData as unknown as SiteData;

export const metadata: Metadata = {
  title: site.seo.title || site.company.name,
  description: site.seo.description,
  keywords: site.seo.keywords,
  openGraph: {
    title: site.seo.title || site.company.name,
    description: site.seo.description,
    type: 'website',
    locale: 'pt_BR',
    ${'images: site.seo.ogImage ? [site.seo.ogImage] : undefined,'}
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="${fontsHref}" />
      </head>
      <body>{children}</body>
    </html>
  );
}
`;
}

const PAGE_FILE = `import siteData from '../data/site-data.json';
import { SiteRenderer } from '../site/SiteRenderer';
import type { SiteData } from '../site/types';

const site = siteData as unknown as SiteData;

export default function Page() {
  return <SiteRenderer site={site} />;
}
`;

function packageJson(name: string): string {
  return `${JSON.stringify(
    {
      name,
      version: '1.0.0',
      private: true,
      scripts: {
        dev: 'next dev',
        build: 'next build',
        start: 'next start',
      },
      dependencies: {
        next: '16.3.5',
        react: '19.2.8',
        'react-dom': '19.2.8',
        'lucide-react': '^1.47.0',
      },
      devDependencies: {
        '@tailwindcss/postcss': '^4',
        '@types/node': '^20',
        '@types/react': '^19',
        '@types/react-dom': '^19',
        tailwindcss: '^4',
        typescript: '^5',
      },
    },
    null,
    2,
  )}\n`;
}

const TSCONFIG = `${JSON.stringify(
  {
    compilerOptions: {
      target: 'ES2017',
      lib: ['dom', 'dom.iterable', 'esnext'],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: 'esnext',
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: 'react-jsx',
      incremental: true,
      plugins: [{ name: 'next' }],
      paths: { '@/*': ['./src/*'] },
    },
    include: [
      'next-env.d.ts',
      '**/*.ts',
      '**/*.tsx',
      '.next/types/**/*.ts',
      '.next/dev/types/**/*.ts',
    ],
    exclude: ['node_modules'],
  },
  null,
  2,
)}\n`;

const NEXT_CONFIG = `import type { NextConfig } from 'next';

const nextConfig: NextConfig = {};

export default nextConfig;
`;

const POSTCSS = `const config = {
  plugins: ['@tailwindcss/postcss'],
};

export default config;
`;

const NEXT_ENV = `/// <reference types="next" />
/// <reference types="next/image-types/global" />
`;

const GITIGNORE = `node_modules
.next
out
.env*
.DS_Store
`;

function readme(project: Project): string {
  return `# ${project.name}

Site gerado pelo Koda Site Builder. **Este projeto é independente** — não precisa
do painel para rodar, publicar ou evoluir.

## Rodar localmente

\`\`\`bash
npm install
npm run dev
\`\`\`

Abra http://localhost:3000

## Publicar

\`\`\`bash
npm run build
npm start
\`\`\`

## Onde mexer

| O que | Arquivo |
|---|---|
| Textos, contatos, cores, seções | \`src/data/site-data.json\` |
| Componentes das seções | \`src/site/sections/\` |
| Tokens de tema | \`src/site/theme/\` |
| Estilos base do site | \`src/site/site.css\` |
| Ordem das seções | campo \`sections\` do \`site-data.json\` |

As cores saem todas de \`branding\` no \`site-data.json\`: trocar ali atualiza o site inteiro.

- Segmento: ${project.segment}
- Template: ${project.templateId}
- Exportado em: ${new Date().toLocaleString('pt-BR')}
`;
}
