export const DOCS_NAV = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Introduction', to: '/docs' },
      { label: 'Installation', to: '/docs/installation' },
      { label: 'Material & Physics', to: '/docs/material-physics' },
    ],
  },
  {
    title: 'Signature Fun',
    items: [
      { label: 'Effects & Hover Lab', to: '/docs/effects', badge: 'Fun' },
      { label: 'Flavor Customizer', to: '/docs/flavors', badge: 'Live' },
    ],
  },
  {
    title: 'Components',
    items: [
      { label: 'All Components', to: '/docs/components' },
      { label: 'Button', to: '/docs/components/button' },
      { label: 'Card', to: '/docs/components/card' },
      { label: 'Badge', to: '/docs/components/badge' },
      { label: 'Input & Textarea', to: '/docs/components/input' },
      { label: 'Switch & Checkbox', to: '/docs/components/switch' },
      { label: 'Tabs', to: '/docs/components/tabs' },
      { label: 'Slider', to: '/docs/components/slider' },
      { label: 'Dialog', to: '/docs/components/dialog' },
      { label: 'Alert & Toast', to: '/docs/components/toast' },
      { label: 'Tooltip', to: '/docs/components/tooltip' },
      { label: 'Accordion', to: '/docs/components/accordion' },
      { label: 'Progress & Avatar', to: '/docs/components/progress' },
    ],
  },
];

export const FLAT_DOCS_NAV = DOCS_NAV.flatMap((group) => group.items);
