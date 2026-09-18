import type { CSSProperties } from 'react';
import type { SectionRuntime, SiteData } from './types';
import { getSection } from './registry/sections';
import { getSegment } from './registry/segments';
import { buildThemeVars } from './theme/theme';
import { buildNavLinks, fullAddress } from './lib/links';

/**
 * Renderiza um site completo a partir do SiteData.
 *
 * Este e o único ponto que conhece a ordem das seções; os componentes
 * não sabem onde estao na página.
 */
export function SiteRenderer({ site }: { site: SiteData }) {
  const segment = getSegment(site.template.segment);
  const themeVars = buildThemeVars(site.branding) as CSSProperties;

  const resolved = site.sections
    .map((instance) => {
      const entry = getSection(instance.componentId);
      return entry ? { instance, entry } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const runtime: SectionRuntime = {
    segment,
    nav: buildNavLinks(
      resolved.map(({ instance, entry }) => ({
        id: instance.id,
        type: entry.meta.type,
        enabled: instance.enabled,
      })),
      segment.offerLabel,
    ),
  };

  return (
    <div className="koda-site" style={themeVars}>
      <a href="#main" className="k-skip">
        Ir para o conteúdo
      </a>
      {resolved
        .filter(({ entry }) => entry.meta.type === 'navbar')
        .filter(({ instance }) => instance.enabled)
        .map(({ instance, entry }) => (
          <entry.Component
            key={instance.id}
            data={instance.data}
            site={site}
            runtime={runtime}
          />
        ))}

      <main id="main">
        {resolved
          .filter(({ entry }) => entry.meta.type !== 'navbar' && entry.meta.type !== 'footer')
          .filter(({ instance }) => instance.enabled)
          .map(({ instance, entry }) => (
            <entry.Component
              key={instance.id}
              data={instance.data}
              site={site}
              runtime={runtime}
            />
          ))}
      </main>

      {resolved
        .filter(({ entry }) => entry.meta.type === 'footer')
        .filter(({ instance }) => instance.enabled)
        .map(({ instance, entry }) => (
          <entry.Component
            key={instance.id}
            data={instance.data}
            site={site}
            runtime={runtime}
          />
        ))}

      <SiteSchema site={site} />
    </div>
  );
}

/** Dados estruturados schema.org de acordo com o segmento. */
export function SiteSchema({ site }: { site: SiteData }) {
  const { company, seo } = site;
  const address = fullAddress(company);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': seo.schemaType,
    name: company.name,
    description: seo.description || company.description,
  };

  if (company.logo) schema.logo = company.logo;
  if (company.phone) schema.telephone = company.phone;
  if (company.email) schema.email = company.email;
  if (company.currentSite) schema.url = company.currentSite;

  if (address || company.city) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: company.address || undefined,
      addressLocality: company.city || undefined,
      addressRegion: company.state || undefined,
      addressCountry: 'BR',
    };
  }

  if (company.hours.length) {
    schema.openingHours = company.hours.map((h) => `${h.label} ${h.value}`);
  }

  const socials = [company.instagram, company.facebook].filter(Boolean);
  if (socials.length) schema.sameAs = socials;

  return (
    <script
      type="application/ld+json"
      // Conteúdo controlado pelo próprio projeto, não vem de terceiros.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
