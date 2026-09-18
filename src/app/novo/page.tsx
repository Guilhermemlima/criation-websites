import { CreateWizard } from '@/components/wizard/create-wizard';
import { isSegmentId } from '@/site/registry/segments';
import { getTemplate } from '@/site/registry/templates';
import type { SegmentId } from '@/site/types';

export const metadata = { title: 'Novo projeto' };

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ segmento?: string; template?: string }>;
}) {
  const params = await searchParams;

  const segment: SegmentId =
    params.segmento && isSegmentId(params.segmento) ? params.segmento : 'restaurant';

  const template = params.template ? getTemplate(params.template) : undefined;
  const templateId = template && template.segment === segment ? template.id : '';

  return <CreateWizard initialSegment={segment} initialTemplate={templateId} />;
}
