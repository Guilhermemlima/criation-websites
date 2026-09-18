import { getTemplatesBySegment } from '@/site/registry/templates';
import { SEGMENT_LIST } from '@/site/registry/segments';
import { TemplateCard } from '@/components/dashboard/template-card';
import { PageHeader, SectionLabel } from '@/components/ui/surfaces';
import { Icon } from '@/site/ui/Icon';

export const metadata = { title: 'Templates' };

export default function TemplatesPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Templates"
        description="Cada template é uma composição de componentes da biblioteca. Escolher um aqui já abre o wizard com ele pré-selecionado."
      />

      {SEGMENT_LIST.map((segment) => {
        const templates = getTemplatesBySegment(segment.id);
        if (!templates.length) return null;

        return (
          <section key={segment.id} className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-7 w-7 place-items-center rounded-lg text-white"
                style={{ backgroundColor: segment.accent }}
              >
                <Icon name={segment.icon} className="h-3.5 w-3.5" />
              </span>
              <SectionLabel>{segment.name}</SectionLabel>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  href={`/novo?segmento=${segment.id}&template=${template.id}`}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
