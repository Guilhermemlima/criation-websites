import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findProject } from '@/lib/projects/store';
import { LivePreview } from '@/components/builder/live-preview';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) return { title: { absolute: 'Preview' } };

  const { seo, company } = project.site;
  // `absolute` evita que o template do painel apareca no link mostrado ao cliente.
  return {
    title: { absolute: seo.title || company.name },
    description: seo.description,
    keywords: seo.keywords,
    robots: { index: false, follow: false },
    openGraph: {
      title: seo.title || company.name,
      description: seo.description,
      type: 'website',
      locale: 'pt_BR',
      images: seo.ogImage ? [seo.ogImage] : undefined,
    },
  };
}

export default async function PreviewPage({ params }: Params) {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) notFound();

  return <LivePreview initial={project.site} />;
}
