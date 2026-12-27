export const DEFAULT_SITE_URL = 'https://jellyism.vercel.app';

export const SITE_META = {
  name: 'Jellyism',
  tagline: 'Jelly UI Design Language & Translucent CSS Components',
  ogImagePath: '/og-image.png',
  ogImageWidth: 1280,
  ogImageHeight: 720,
  repoUrl: 'https://github.com/braxys/jellyism',
  themeColor: '#fff4f5',
};

function stripTrailingSlash(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

export function getSiteUrl() {
  const fromNode = typeof process !== 'undefined' ? process.env?.VITE_SITE_URL : '';
  const fromVite = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : '';
  const raw = fromNode || fromVite || DEFAULT_SITE_URL;
  return stripTrailingSlash(raw);
}

export const SEO_ROUTES = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Jellyism — Jelly UI Design Language & Translucent CSS Components',
    description:
      'Explore Jellyism, an open UI design language for soft, translucent jelly components with spring physics, 12 copy-paste React & CSS demos, and a live flavor studio.',
    heading: 'Interfaces that squish, gloss & bounce.',
    summary:
      'Jellyism is an open UI design language and interactive documentation site for soft, translucent, tactile components built with React, Tailwind CSS, and vanilla CSS variables.',
  },
  {
    path: '/docs',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'What is Jellyism? Jelly UI vs Claymorphism & Glassmorphism',
    description:
      'Learn the five-layer translucent jelly material system, try the interactive layer dissector, and compare Jellyism with Claymorphism, Glassmorphism, and Neumorphism.',
    heading: 'What is Jellyism?',
    summary:
      'A practical breakdown of the five-layer translucent jelly material system, design principles, and how Jellyism compares with Claymorphism, Glassmorphism, and Neumorphism.',
  },
  {
    path: '/docs/installation',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Installation — Jellyism CSS Tokens, Fonts & SVG Goo Filter',
    description:
      'Set up Jellyism in minutes with Bagel Fat One and Figtree fonts, copy-paste CSS custom properties for translucent gel surfaces, and the optional SVG goo filter.',
    heading: 'Installation',
    summary:
      'Add rounded typography, core flavor CSS tokens, and the optional SVG goo metaball filter to integrate Jellyism into React, Tailwind CSS v4, or vanilla HTML/CSS projects.',
  },
  {
    path: '/docs/material-physics',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly UI Material & Spring Physics Curves | Jellyism',
    description:
      'Test Snappy, Bouncy, Wobbly, and Pudding CSS linear() spring curves and learn the volume-preserving squash-and-stretch rule behind responsive jelly interfaces.',
    heading: 'Material & Physics',
    summary:
      'Interactive comparison of four damped spring timing curves and volume-preserving GPU transform rules for tactile, layout-safe UI feedback.',
  },
  {
    path: '/docs/effects',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Jelly UI Hover Effects, Gooey Metaballs & Tilt Lab | Jellyism',
    description:
      'Interactive playground for per-letter jelly heading hover, wobble hover, cursor spotlight 3D tilt, SVG gooey metaball merging, bubble-pop clicks, and Web Audio bloop FX.',
    heading: 'Effects & Hover Lab',
    summary:
      'Hands-on lab showcasing Jellyism interaction patterns including per-letter jelly hover, magnetic tilt, SVG gooey metaball transitions, and optional Web Audio sound effects.',
  },
  {
    path: '/docs/flavors',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Jelly UI Theme Generator & Flavor Customizer | Jellyism',
    description:
      'Customize Strawberry, Matcha, Blueberry, Peach, and Grape jelly palettes live. Tune radius, gloss, translucency, and bounce, verify WCAG contrast, and export CSS or JSON.',
    heading: 'Flavor Customizer',
    summary:
      'Live theme studio for Jellyism color quartets with automatic WCAG contrast verification and one-click export to CSS Variables, Vanilla CSS, Tailwind v4, and JSON tokens.',
  },
  {
    path: '/docs/components',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Jelly UI Components — 12 Translucent React & CSS Demos | Jellyism',
    description:
      'Browse 12 copy-paste translucent jelly UI components including buttons, cards, badges, inputs, gooey switches, tabs, sliders, dialogs, toasts, tooltips, and accordions.',
    heading: 'All Components',
    summary:
      'Searchable catalog of all 12 canonical Jellyism UI components with live previews, React and HTML/CSS snippets, API tables, and accessibility guidance.',
  },
  {
    path: '/docs/components/button',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly Button Component — Glossy CSS & React | Jellyism',
    description:
      'Copy-paste translucent jelly button in React and vanilla CSS with wobble hover, volume-preserving press squish, magnetic 3D tilt, bubble-pop bursts, and reduced motion.',
    heading: 'Button',
    summary:
      'Translucent jelly button with juicy, soda, outline, and ghost variants, keyboard-accessible press feedback, optional magnetic tilt, and reduced-motion fallbacks.',
  },
  {
    path: '/docs/components/card',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly Card Component — Translucent Glass & Tilt | Jellyism',
    description:
      'Build soft frosted glass and juicy translucent jelly cards with subtle backdrop refraction, cursor-tracking spotlight sheen, and smooth 3D magnetic tilt.',
    heading: 'Card',
    summary:
      'Translucent glass, sticker, and juicy card surfaces with optional cursor-tracking spotlight sheen and gentle 3D tilt.',
  },
  {
    path: '/docs/components/badge',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Jelly Badge Component — Glossy Pills & Chips | Jellyism',
    description:
      'Plump translucent status pills and dismissible gummy chips with WCAG-tested fruit flavor colors and bubble-pop removal feedback in React and CSS.',
    heading: 'Badge',
    summary:
      'Compact translucent status pills with optional indicator dots and accessible dismiss buttons.',
  },
  {
    path: '/docs/components/input',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly Input & Textarea — Soft Mold Form Fields | Jellyism',
    description:
      'Recessed soft-mold text inputs and textareas with tinted focus glow, validation states, elastic error shake animation, and full ARIA label association.',
    heading: 'Input & Textarea',
    summary:
      'Accessible recessed-mold input and textarea controls with focus halos, helper text, and semantic validation feedback.',
  },
  {
    path: '/docs/components/switch',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Gooey Jelly Switch & Checkbox — SVG Morph CSS | Jellyism',
    description:
      'Tactile toggle switch with an SVG gooey liquid droplet transition and springy squircle checkbox, built on native accessible HTML inputs with crisp text.',
    heading: 'Switch & Checkbox',
    summary:
      'Accessible switch with optional SVG gooey droplet stretch and bouncy checkbox control using native checkbox semantics.',
  },
  {
    path: '/docs/components/tabs',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly Tabs Component — Sliding Liquid Pill | Jellyism',
    description:
      'Accessible tablist with a sliding translucent liquid pill indicator, optional SVG goo trail, roving keyboard arrow navigation, and bouncy tabpanel reveal.',
    heading: 'Tabs',
    summary:
      'Keyboard-navigable tabs featuring a sliding translucent pill indicator and smooth panel transitions.',
  },
  {
    path: '/docs/components/slider',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly Slider Component — Liquid Shimmer Range | Jellyism',
    description:
      'Squishy range slider with a translucent gradient track, subtle shimmer sweep, stretching bubble thumb, floating live value pill, and native range accessibility.',
    heading: 'Slider',
    summary:
      'Accessible range slider combining a recessed mold track, shimmering liquid fill, and floating drag value pill.',
  },
  {
    path: '/docs/components/dialog',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Jelly Dialog Component — Frosted Spring Modal | Jellyism',
    description:
      'Accessible React modal dialog rendered over a frosted blurred backdrop with a spring-bounce entrance, Escape dismissal, and background scroll locking.',
    heading: 'Dialog',
    summary:
      'Portal-based frosted modal dialog with Escape key close, backdrop dismiss, and ARIA modal semantics.',
  },
  {
    path: '/docs/components/toast',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Jelly Alert & Toast — Fruit-Tinted Notifications | Jellyism',
    description:
      'Inline translucent alerts and floating aria-live toast notifications in info, success, warning, and danger fruit-tinted tones for React and Tailwind CSS.',
    heading: 'Alert & Toast',
    summary:
      'Semantic inline alert banners and auto-dismissing corner toasts with icons and polite screen-reader announcements.',
  },
  {
    path: '/docs/components/tooltip',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Jelly Tooltip Component — Frosted Speech Bubble | Jellyism',
    description:
      'Lightweight translucent tooltip bubble supporting top, bottom, left, and right placements with hover and keyboard focus activation.',
    heading: 'Tooltip',
    summary:
      'Frosted floating tooltip supporting four placements with mouse hover and keyboard focus triggers.',
  },
  {
    path: '/docs/components/accordion',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Jelly Accordion Component — Soft Stacked Panels | Jellyism',
    description:
      'Stacked translucent FAQ accordion panels with rotating droplet chevrons, spring reveals, and accessible aria-expanded button triggers.',
    heading: 'Accordion',
    summary:
      'Accessible stacked disclosure panels built with frosted jelly cards and smooth spring chevrons.',
  },
  {
    path: '/docs/components/progress',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Jelly Progress Bar & Avatar — Liquid UI | Jellyism',
    description:
      'Liquid-filled translucent progressbar with subtle shimmer sweep plus plump rounded squircle avatars with monogram initials and status droplets.',
    heading: 'Progress & Avatar',
    summary:
      'Accessible liquid progress bars and squircle monogram avatars with optional status indicator dots.',
  },
];

export const SEO_ROUTE_MAP = Object.fromEntries(SEO_ROUTES.map((r) => [r.path, r]));

export function normalizePathname(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteSeo(pathname = '/') {
  const key = normalizePathname(pathname);
  return SEO_ROUTE_MAP[key] || SEO_ROUTE_MAP['/'];
}

export const HOME_FAQS = [
  {
    question: 'What is Jellyism?',
    answer:
      'Jellyism is an open UI design language and interactive documentation reference for soft, translucent, tactile components built with CSS custom properties, React, and Tailwind CSS.',
  },
  {
    question: 'How is Jellyism different from Claymorphism and Glassmorphism?',
    answer:
      'Claymorphism uses opaque matte puffy shapes and Glassmorphism focuses on rigid blurred glass. Jellyism pairs translucent tinted surfaces with soft satin highlights, colored caustic shadows, and restrained elastic spring feedback.',
  },
  {
    question: 'Can I use Jellyism components with plain HTML and CSS?',
    answer:
      'Yes. Every component page includes copyable React and HTML + CSS tabs, and the Flavor Customizer exports standalone CSS Variables, Vanilla CSS, Tailwind v4 theme tokens, and JSON.',
  },
  {
    question: 'Is Jellyism accessible and reduced-motion friendly?',
    answer:
      'Yes. All five flavor presets are tested for at least 4.5:1 label contrast, controls use native HTML semantics, SVG goo filters never touch text nodes, and animations disable cleanly under prefers-reduced-motion.',
  },
];

export function buildJsonLd(route, siteUrl = getSiteUrl()) {
  const canonicalUrl = route.path === '/' ? `${siteUrl}/` : `${siteUrl}${route.path}`;
  const ogImageUrl = `${siteUrl}${SITE_META.ogImagePath}`;

  if (route.path === '/') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_META.name,
        url: `${siteUrl}/`,
        description: route.description,
        inLanguage: 'en',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'Jellyism',
        description: route.description,
        url: `${siteUrl}/`,
        codeRepository: SITE_META.repoUrl,
        programmingLanguage: ['JavaScript', 'CSS', 'HTML'],
        runtimePlatform: 'Web Browser',
        image: ogImageUrl,
        keywords:
          'jelly ui, jellyism, translucent css components, squishy ui, design system, react ui components, tailwind css v4, spring physics ui',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ];
  }

  const segments = route.path.split('/').filter(Boolean);
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${siteUrl}/`,
    },
  ];
  let acc = '';
  segments.forEach((seg, idx) => {
    acc += `/${seg}`;
    const label =
      seg === 'docs'
        ? 'Docs'
        : seg === 'components'
          ? 'Components'
          : seg === 'material-physics'
            ? 'Material & Physics'
            : seg === 'effects'
              ? 'Effects Lab'
              : seg === 'flavors'
                ? 'Flavor Customizer'
                : seg.charAt(0).toUpperCase() + seg.slice(1);
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: idx + 2,
      name: label,
      item: `${siteUrl}${acc}`,
    });
  });

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: route.title,
      description: route.description,
      url: canonicalUrl,
      image: ogImageUrl,
      author: {
        '@type': 'Organization',
        name: SITE_META.name,
        url: `${siteUrl}/`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];
}
