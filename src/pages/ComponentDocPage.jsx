import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { COMPONENT_BY_SLUG } from '../data/componentsData.jsx';
import { DEFAULT_SITE_URL } from '../utils/seoConfig.js';
import { JellyText } from '../components/JellyText.jsx';
import { JellyBadge, JellyCard } from '../components/jelly/index.js';
import { ComponentPreview } from '../components/docs/ComponentPreview.jsx';
import { PackageManagerCommand } from '../components/docs/PackageManagerCommand.jsx';

export function ComponentDocPage() {
  const { slug } = useParams();
  const item = COMPONENT_BY_SLUG[slug];

  if (!item) {
    return <Navigate to="/docs/components" replace />;
  }

  const Preview = item.PreviewComponent;
  const Variants = item.VariantsComponent;

  return (
    <div className="grid gap-8">
      {/* Header */}
      <header className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <JellyBadge size="sm" variant="soda">{item.category}</JellyBadge>
          {item.badge && <JellyBadge size="sm" dot>{item.badge}</JellyBadge>}
        </div>
        <h1 className="m-0 font-display text-4xl font-normal sm:text-5xl" style={{ color: 'var(--ink)' }}>
          <JellyText text={item.name} />
        </h1>
        <p className="m-0 max-w-2xl text-base leading-relaxed font-medium" style={{ color: 'var(--ink-muted)' }}>
          {item.description}
        </p>
      </header>

      {/* Main Live Preview + Copy Code Tabs */}
      <ComponentPreview
        title={item.name}
        reactCode={item.reactCode}
        htmlCssCode={item.htmlCssCode}
      >
        <Preview />
      </ComponentPreview>

      {/* CLI Installation */}
      <section className="grid gap-3">
        <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          Installation
        </h2>
        <PackageManagerCommand
          action="add"
          url={`${DEFAULT_SITE_URL}/r/${item.slug}.json`}
          title={`Install ${item.name}`}
        />
        <p className="m-0 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
          Need the flavor tokens and satin jelly CSS first?{' '}
          <Link to="/docs/installation" className="font-bold underline" style={{ color: 'var(--jelly-primary)' }}>
            Follow the styling setup guide
          </Link>
          .
        </p>
      </section>

      {/* Variants */}
      {Variants && (
        <section className="grid gap-3">
          <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            Variants &amp; Flavors
          </h2>
          <JellyCard className="flex flex-wrap items-center justify-center p-8">
            <Variants />
          </JellyCard>
        </section>
      )}

      {/* Props Table */}
      {item.propsTable?.length > 0 && (
        <section className="grid gap-3">
          <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            API &amp; Props
          </h2>
          <JellyCard className="overflow-x-auto p-0">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr
                  className="border-b font-mono text-[11px] uppercase"
                  style={{ borderColor: 'var(--glass-outline)', color: 'var(--ink-subtle)' }}
                >
                  <th className="px-5 py-3.5">Prop</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5">Default</th>
                  <th className="px-5 py-3.5">Description</th>
                </tr>
              </thead>
              <tbody>
                {item.propsTable.map((row) => (
                  <tr
                    key={row.prop}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--glass-outline)' }}
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-bold" style={{ color: 'var(--jelly-primary)' }}>
                      {row.prop}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {row.type}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs" style={{ color: 'var(--ink-subtle)' }}>
                      {row.default}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                      {row.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </JellyCard>
        </section>
      )}

      {/* Accessibility */}
      {item.accessibilityNotes?.length > 0 && (
        <section className="grid gap-3">
          <h2 className="m-0 font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
            Accessibility Notes
          </h2>
          <JellyCard className="grid gap-2.5">
            {item.accessibilityNotes.map((note) => (
              <div key={note} className="flex items-start gap-2.5 text-sm font-semibold" style={{ color: 'var(--ink-muted)' }}>
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-500" />
                <span>{note}</span>
              </div>
            ))}
          </JellyCard>
        </section>
      )}
    </div>
  );
}
