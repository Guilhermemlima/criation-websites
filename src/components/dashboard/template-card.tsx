import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { TemplateDef } from '@/site/types';
import { getSectionMeta } from '@/site/registry/sections';
import { getPreset } from '@/site/theme/presets';
import { cn } from '@/lib/utils';

/**
 * Miniatura esquematica do template.
 * Não é screenshot: desenha a composição real das seções com a paleta real.
 */
export function TemplateThumb({ template }: { template: TemplateDef }) {
  const { palette } = template;
  const preset = getPreset(template.preset);
  const blocks = template.sections
    .map((ref) => getSectionMeta(ref.componentId))
    .filter((meta): meta is NonNullable<typeof meta> => Boolean(meta))
    .slice(0, 7);

  return (
    <div
      className="flex h-36 flex-col gap-1 overflow-hidden p-2.5"
      style={{ backgroundColor: palette.background, borderRadius: 'inherit' }}
      aria-hidden="true"
    >
      {blocks.map((meta, index) => {
        const isNavbar = meta.type === 'navbar';
        const isHero = meta.type === 'hero';
        const isBand = meta.type === 'stats' || meta.type === 'cta';

        if (isNavbar) {
          return (
            <div
              key={index}
              className="flex shrink-0 items-center justify-between px-1.5"
              style={{ height: 8 }}
            >
              <span
                style={{
                  width: 16,
                  height: 4,
                  borderRadius: 1,
                  backgroundColor: palette.primary,
                }}
              />
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: 6,
                      height: 2,
                      borderRadius: 1,
                      backgroundColor: palette.muted,
                      opacity: 0.6,
                    }}
                  />
                ))}
              </span>
            </div>
          );
        }

        if (isHero) {
          return (
            <div
              key={index}
              className="flex shrink-0 flex-col justify-end gap-1 p-2"
              style={{
                height: 46,
                borderRadius: preset.radius,
                backgroundColor: palette.primary,
              }}
            >
              <span
                style={{
                  width: '62%',
                  height: 5,
                  borderRadius: 2,
                  backgroundColor: palette.background,
                  opacity: 0.92,
                }}
              />
              <span
                style={{
                  width: '40%',
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: palette.background,
                  opacity: 0.55,
                }}
              />
              <span
                style={{
                  width: 22,
                  height: 6,
                  borderRadius: preset.radiusBtn === '999px' ? 999 : 2,
                  backgroundColor: palette.accent,
                  marginTop: 2,
                }}
              />
            </div>
          );
        }

        if (isBand) {
          return (
            <div
              key={index}
              className="shrink-0"
              style={{
                height: 10,
                borderRadius: preset.radius,
                backgroundColor: palette.accent,
                opacity: 0.85,
              }}
            />
          );
        }

        return (
          <div key={index} className="flex shrink-0 gap-1" style={{ height: 14 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="flex-1"
                style={{
                  borderRadius: preset.radius,
                  backgroundColor: palette.secondary,
                  border: `1px solid ${palette.muted}22`,
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function TemplateCard({
  template,
  href,
  selected,
  onSelect,
}: {
  template: TemplateDef;
  href?: string;
  selected?: boolean;
  onSelect?: () => void;
}) {
  const preset = getPreset(template.preset);

  const body = (
    <>
      <div className="overflow-hidden rounded-t-[11px] border-b border-line">
        <TemplateThumb template={template} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-semibold tracking-tight">{template.name}</h3>
          <span className="shrink-0 rounded-full bg-line-soft px-2 py-0.5 text-[0.625rem] font-medium text-ink-soft">
            {template.tier}
          </span>
        </div>
        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-faint">
          {template.description}
        </p>
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-line pt-3">
          <span className="text-[0.6875rem] text-ink-faint">
            {template.sections.length} seções · estilo {preset.name}
          </span>
          {href ? (
            <ArrowRight className="h-3.5 w-3.5 text-ink-faint transition-transform group-hover:translate-x-0.5" />
          ) : null}
        </div>
      </div>
    </>
  );

  const className = cn(
    'group flex flex-col overflow-hidden rounded-panel border bg-panel text-left shadow-card transition-all duration-200',
    selected
      ? 'border-ink shadow-pop'
      : 'border-line hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-pop',
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {body}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onSelect} aria-pressed={selected} className={className}>
      {body}
    </button>
  );
}
