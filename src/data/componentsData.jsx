import React, { useState } from 'react';
import { Bell, Droplets, Heart, Mail, Search, Sparkles, Star, Wand2 } from 'lucide-react';
import { JellyDropIcon } from '../components/JellyDropIcon.jsx';
import {
  JellyAccordion,
  JellyAlert,
  JellyAvatar,
  JellyBadge,
  JellyButton,
  JellyCard,
  JellyCheckbox,
  JellyDialog,
  JellyInput,
  JellyProgress,
  JellySlider,
  JellySwitch,
  JellyTabs,
  JellyTextarea,
  JellyTooltip,
  useJellyToast,
} from '../components/jelly/index.js';

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <JellyButton magnetic onClick={() => setOpen(true)}>
        <Sparkles size={16} /> Open Jelly Dialog
      </JellyButton>
      <JellyDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Sweet Confirmation"
        description="Frosted glass backdrop + bouncy modal surface that opens with spring physics."
        footer={
          <>
            <JellyButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </JellyButton>
            <JellyButton size="sm" onClick={() => setOpen(false)}>
              Looks Yummy!
            </JellyButton>
          </>
        }
      >
        <p className="m-0">
          Press <kbd className="rounded-md border px-1.5 py-0.5 font-mono text-xs">Esc</kbd> or click
          the frosted backdrop to close cleanly. Focus and keyboard navigation stay accessible.
        </p>
      </JellyDialog>
    </>
  );
}

function ToastDemo() {
  const { showToast } = useJellyToast();
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <JellyButton
        size="sm"
        flavor="matcha"
        onClick={() =>
          showToast({
            tone: 'success',
            title: 'Saved to jar!',
            description: 'Your strawberry tokens are freshly chilled.',
          })
        }
      >
        Success Toast
      </JellyButton>
      <JellyButton
        size="sm"
        flavor="blueberry"
        onClick={() =>
          showToast({
            tone: 'info',
            title: 'New flavor unlocked',
            description: 'Try Blueberry Soda in the header swatch bar!',
          })
        }
      >
        Info Toast
      </JellyButton>
      <JellyButton
        size="sm"
        flavor="peach"
        onClick={() =>
          showToast({
            tone: 'warning',
            title: 'Extra bouncy!',
            description: 'High wobble feels fun on hero toys.',
          })
        }
      >
        Warning Toast
      </JellyButton>
      <JellyButton
        size="sm"
        flavor="strawberry"
        onClick={() =>
          showToast({
            tone: 'danger',
            title: 'Oops, spilled jelly!',
            description: 'Check the contrast badge before shipping.',
          })
        }
      >
        Danger Toast
      </JellyButton>
    </div>
  );
}

function SliderDemo() {
  const [val, setVal] = useState(68);
  return (
    <div className="w-full max-w-sm">
      <JellySlider label="Squish Intensity" value={val} onChange={setVal} unit="%" />
    </div>
  );
}

function SwitchDemo() {
  const [goo, setGoo] = useState(true);
  const [sound, setSound] = useState(false);
  const [check, setCheck] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <JellySwitch
        checked={goo}
        onChange={setGoo}
        label="Gooey liquid morph"
        description="Stretches the glossy droplet when toggled."
      />
      <JellySwitch
        checked={sound}
        onChange={setSound}
        label="Bloop sound FX"
        description="Optional Web Audio squish on interaction."
      />
      <JellyCheckbox
        checked={check}
        onChange={setCheck}
        label="Keep labels crystal clear"
        description="Never apply SVG goo blur directly to text."
      />
    </div>
  );
}

function BadgeDemo() {
  const [show, setShow] = useState(true);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <JellyBadge dot>Fresh Jelly</JellyBadge>
      <JellyBadge flavor="matcha" dot>Matcha Lime</JellyBadge>
      <JellyBadge flavor="blueberry" variant="soda">Ramune Soda</JellyBadge>
      <JellyBadge flavor="peach" variant="outline">Peach Glow</JellyBadge>
      {show ? (
        <JellyBadge flavor="grape" onDismiss={() => setShow(false)}>
          Pop me ×
        </JellyBadge>
      ) : (
        <button
          type="button"
          onClick={() => setShow(true)}
          className="cursor-pointer rounded-full border border-dashed px-3 py-1 font-mono text-xs font-semibold"
          style={{ borderColor: 'var(--jelly-primary)', color: 'var(--ink-muted)' }}
        >
          Restore badge
        </button>
      )}
    </div>
  );
}

function InputDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <JellyInput
        label="Favorite Jelly Flavor"
        placeholder="e.g. Strawberry Milk"
        icon={Search}
        hint="Puffs softly when focused."
      />
      <JellyInput
        label="Sweet Email"
        placeholder="jelli@candy.dev"
        icon={Mail}
        success="Looks deliciously valid!"
      />
      <JellyInput
        label="Error Shake Preview"
        defaultValue="too bitter"
        error="Needs more sugar and gloss!"
      />
    </div>
  );
}

export const COMPONENTS_DATA = [
  {
    slug: 'button',
    name: 'Button',
    tagline: 'Plump glossy pushable buttons with wobble hover, 3D tilt, press squish & bubble pop.',
    category: 'Actions',
    badge: 'Core',
    description:
      'The signature Jellyism control. Combines a 5-layer translucent surface, curved specular highlight, volume-preserving press compression, multi-bounce wobble hover, optional cursor-tracking spotlight tilt, and bubble-pop particles on click.',
    accessibilityNotes: [
      'Uses a native <button> element for full keyboard and screen-reader semantics.',
      'Space and Enter trigger the same visual squish state as pointer presses.',
      'Disabled buttons turn off wobble hover, tilt, pop particles, and lower opacity.',
      'Reduced motion replaces deformation with a crisp high-contrast outline.',
    ],
    PreviewComponent: () => (
      <div className="flex flex-wrap items-center justify-center gap-4">
        <JellyButton magnetic>
          <Sparkles size={16} /> Press &amp; Pop
        </JellyButton>
        <JellyButton variant="soda">Soda Clear</JellyButton>
        <JellyButton variant="outline">Gummy Rim</JellyButton>
        <JellyButton variant="ghost">Ghost</JellyButton>
      </div>
    ),
    VariantsComponent: () => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <JellyButton size="sm" flavor="strawberry"><JellyDropIcon flavor="strawberry" size="xs" bouncy={false} /> Small</JellyButton>
        <JellyButton size="md" flavor="matcha"><JellyDropIcon flavor="matcha" size="xs" bouncy={false} /> Medium</JellyButton>
        <JellyButton size="lg" flavor="blueberry" magnetic><JellyDropIcon flavor="blueberry" size="xs" bouncy={false} /> Large Tilt</JellyButton>
        <JellyButton flavor="peach"><JellyDropIcon flavor="peach" size="xs" bouncy={false} /> Peach</JellyButton>
        <JellyButton flavor="grape" disabled>Disabled</JellyButton>
      </div>
    ),
    reactCode: `import { JellyButton } from '@/components/jelly';

export function Demo() {
  return (
    <div className="flex flex-wrap gap-4">
      <JellyButton magnetic>Press & Pop</JellyButton>
      <JellyButton variant="soda">Soda Clear</JellyButton>
      <JellyButton variant="outline">Gummy Rim</JellyButton>
      <JellyButton flavor="matcha" size="lg">Matcha</JellyButton>
    </div>
  );
}`,
    htmlCssCode: `<button class="jelly-surface jelly-hover-wobble px-6 py-3 font-display font-semibold">
  <span class="jelly-content">Press &amp; Pop</span>
</button>

<!-- See /docs/installation for .jelly-surface and @keyframes jelly-jiggle -->`,
    propsTable: [
      { prop: 'variant', type: "'juicy' | 'soda' | 'outline' | 'ghost'", default: "'juicy'", description: 'Visual jelly finish.' },
      { prop: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Padding and typography scale.' },
      { prop: 'flavor', type: "'strawberry' | 'matcha' | 'blueberry' | 'peach' | 'grape'", default: 'site theme', description: 'Optional local flavor override.' },
      { prop: 'wobble', type: 'boolean', default: 'true', description: 'Multi-bounce elastic jiggle on hover.' },
      { prop: 'magnetic', type: 'boolean', default: 'false', description: 'Enables cursor-tracking spotlight & 3D tilt.' },
      { prop: 'pop', type: 'boolean', default: 'variant === "juicy"', description: 'Spawns glossy bubble-pop burst on click.' },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    tagline: 'Translucent glass and juicy candy cards with cursor-tracking shine & magnetic tilt.',
    category: 'Surfaces',
    badge: 'Popular',
    description:
      'Jellyism cards sit above colorful background blobs so their backdrop refraction and glossy edge rims stay unmistakably alive. Enable magnetic mode for a tactile 3D tilt + spotlight sheen.',
    accessibilityNotes: [
      'Text sits in .jelly-content above all gloss and spotlight pseudo-elements.',
      'Tilt and spotlight automatically turn off when Reduced Motion is active.',
      'Keep dense reading layouts in calm glass variant; reserve juicy variant for focal cards.',
    ],
    PreviewComponent: () => (
      <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        <JellyCard magnetic interactive>
          <p className="m-0 font-mono text-[11px] font-bold uppercase" style={{ color: 'var(--jelly-primary)' }}>
            Glass + Magnetic
          </p>
          <h4 className="mt-1 mb-2 font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
            Tilt my gloss
          </h4>
          <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Move your cursor across this card to feel the soft 3D magnetic tilt and specular spotlight.
          </p>
        </JellyCard>
        <JellyCard variant="juicy" flavor="blueberry" magnetic interactive>
          <p className="m-0 font-mono text-[11px] font-bold uppercase opacity-80">Juicy Card</p>
          <h4 className="mt-1 mb-2 font-display text-xl font-normal">Ramune Pop</h4>
          <p className="m-0 text-sm opacity-90">
            Rich translucent fruit tint with inner glow and glossy pill highlight.
          </p>
        </JellyCard>
      </div>
    ),
    VariantsComponent: () => (
      <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
        <JellyCard variant="glass"><strong className="font-display">Glass</strong><p className="mb-0 text-xs opacity-75">Milky frosted panel.</p></JellyCard>
        <JellyCard variant="sticker"><strong className="font-display">Sticker</strong><p className="mb-0 text-xs opacity-75">Tinted rim border.</p></JellyCard>
        <JellyCard variant="juicy" flavor="peach"><strong className="font-display">Juicy</strong><p className="mb-0 text-xs opacity-85">Full candy gel.</p></JellyCard>
      </div>
    ),
    reactCode: `<JellyCard magnetic interactive>
  <h4 className="font-display text-xl font-bold">Tilt my gloss</h4>
  <p>Translucent frosted jelly card with spotlight shine.</p>
</JellyCard>`,
    htmlCssCode: `<div class="jelly-glass jelly-spotlight jelly-tilt-target p-6">
  <div class="jelly-content">
    <h4>Tilt my gloss</h4>
    <p>Translucent frosted jelly card.</p>
  </div>
</div>`,
    propsTable: [
      { prop: 'variant', type: "'glass' | 'juicy' | 'sticker'", default: "'glass'", description: 'Surface translucency and border treatment.' },
      { prop: 'magnetic', type: 'boolean', default: 'false', description: 'Tracks cursor for specular gloss and gentle 3D tilt.' },
      { prop: 'interactive', type: 'boolean', default: 'false', description: 'Adds subtle hover lift and press squish.' },
      { prop: 'flavor', type: 'FlavorId', default: 'site theme', description: 'Optional local flavor override.' },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    tagline: 'Plump glossy gummy pills with pulsing status dots and pop-to-dismiss bubbles.',
    category: 'Display',
    description:
      'Tiny drops of fruit jelly for statuses, tags, flavor markers, and removable chips. Dismissible badges pop into glossy micro-bubbles when removed.',
    accessibilityNotes: [
      'Dismiss button carries an explicit aria-label="Remove badge".',
      'Color pairings automatically use high-contrast dark or white ink.',
    ],
    PreviewComponent: BadgeDemo,
    VariantsComponent: () => (
      <div className="flex flex-wrap gap-2">
        <JellyBadge size="sm" flavor="strawberry">New</JellyBadge>
        <JellyBadge size="sm" flavor="matcha" dot>Live</JellyBadge>
        <JellyBadge size="sm" flavor="blueberry">v2.0</JellyBadge>
        <JellyBadge size="sm" flavor="peach">Playful</JellyBadge>
        <JellyBadge size="sm" flavor="grape">Kawaii</JellyBadge>
      </div>
    ),
    reactCode: `<JellyBadge dot>Fresh Jelly</JellyBadge>
<JellyBadge flavor="matcha" variant="soda">Matcha</JellyBadge>
<JellyBadge flavor="grape" onDismiss={handleRemove}>Pop me</JellyBadge>`,
    htmlCssCode: `<span class="jelly-surface rounded-full px-3.5 py-1 text-xs font-bold">
  <span class="jelly-content">Fresh Jelly</span>
</span>`,
    propsTable: [
      { prop: 'variant', type: "'juicy' | 'soda' | 'outline'", default: "'juicy'", description: 'Pill finish.' },
      { prop: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Badge height and font size.' },
      { prop: 'dot', type: 'boolean', default: 'false', description: 'Shows a glowing live indicator dot.' },
      { prop: 'onDismiss', type: '() => void', default: 'undefined', description: 'Adds a bubble-pop dismiss button.' },
    ],
  },
  {
    slug: 'input',
    name: 'Input & Textarea',
    tagline: 'Recessed jelly mold fields that softly glow on focus and shake playfully on error.',
    category: 'Forms',
    description:
      'Instead of flat boxes, Jellyism inputs feel pressed into a soft silicone jelly mold with inner depth. Focusing adds a tinted flavor halo; validation errors trigger a cute elastic horizontal shake.',
    accessibilityNotes: [
      'Automatic label-to-input association via useId().',
      'Sets aria-invalid when an error message is present.',
      'High-contrast text colors work cleanly in both Light Cream and Dark Berry themes.',
    ],
    PreviewComponent: InputDemo,
    VariantsComponent: () => (
      <div className="w-full max-w-md">
        <JellyTextarea
          label="Tasting Notes"
          placeholder="Describe how squishy your UI should feel..."
          hint="Softly recessed mold with resizable corner."
        />
      </div>
    ),
    reactCode: `<JellyInput
  label="Favorite Flavor"
  placeholder="Strawberry Milk"
  icon={Search}
  hint="Puffs softly when focused."
/>
<JellyTextarea label="Notes" rows={4} />`,
    htmlCssCode: `<div class="jelly-mold flex items-center gap-2 px-4 py-2.5">
  <input class="w-full bg-transparent outline-none" placeholder="Strawberry Milk" />
</div>`,
    propsTable: [
      { prop: 'label', type: 'string', default: 'undefined', description: 'Visible field label.' },
      { prop: 'hint', type: 'string', default: 'undefined', description: 'Helper text below field.' },
      { prop: 'error', type: 'string', default: 'undefined', description: 'Displays danger message & shakes.' },
      { prop: 'success', type: 'boolean | string', default: 'false', description: 'Success border & optional message.' },
      { prop: 'icon', type: 'LucideIcon', default: 'undefined', description: 'Optional leading icon.' },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch & Checkbox',
    tagline: 'Gooey liquid metaball switches and bouncy squircle checkboxes.',
    category: 'Forms',
    badge: 'Gooey!',
    description:
      'JellySwitch uses an SVG goo filter strictly on its shape layer so the glossy droplet stretches and snaps like liquid gelatin while keeping text razor-sharp.',
    accessibilityNotes: [
      'Uses native <input type="checkbox" role="switch"> for keyboard & screen readers.',
      'Focus ring renders visibly around the recessed track mold.',
      'SVG goo filter is placed strictly inside an aria-hidden shape layer, never on labels.',
    ],
    PreviewComponent: SwitchDemo,
    VariantsComponent: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <JellySwitch defaultChecked label="On" />
        <JellySwitch label="Off" />
        <JellySwitch disabled defaultChecked label="Disabled" />
      </div>
    ),
    reactCode: `<JellySwitch
  checked={enabled}
  onChange={setEnabled}
  label="Gooey liquid morph"
  gooey
/>
<JellyCheckbox checked={ok} onChange={setOk} label="Keep text crisp" />`,
    htmlCssCode: `<!-- Include <JellyGooFilter /> once in your app root -->
<span class="jelly-mold relative inline-flex h-[34px] w-[66px] rounded-full">
  <span class="jelly-goo-layer pointer-events-none absolute inset-0">
    <!-- animated jelly thumb droplet -->
  </span>
</span>`,
    propsTable: [
      { prop: 'checked', type: 'boolean', default: 'undefined', description: 'Controlled toggle state.' },
      { prop: 'gooey', type: 'boolean', default: 'true', description: 'Enables SVG liquid stretch effect.' },
      { prop: 'label', type: 'string', default: 'undefined', description: 'Accessible label text.' },
      { prop: 'description', type: 'string', default: 'undefined', description: 'Secondary helper caption.' },
      { prop: 'disabled', type: 'boolean', default: 'false', description: 'Disables interaction.' },
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    tagline: 'Sliding liquid jelly pill tabs with roving keyboard focus and bouncy panels.',
    category: 'Navigation',
    badge: 'Gooey!',
    description:
      'Selecting a tab glides a glossy translucent jelly pill smoothly across the recessed mold track with spring overshoot while the tab panel bounces softly into view.',
    accessibilityNotes: [
      'Implements proper tablist, tab, tabpanel roles and aria-selected.',
      'Supports ArrowLeft, ArrowRight, Home, and End keyboard navigation.',
    ],
    PreviewComponent: () => (
      <div className="w-full max-w-lg">
        <JellyTabs
          tabs={[
            {
              value: 'taste',
              label: 'Flavor',
              icon: <Heart size={14} />,
              content: 'Pick from 5 juicy translucent presets or mix your own custom color inside the Flavor Customizer.',
            },
            {
              value: 'bounce',
              label: 'Physics',
              icon: <Sparkles size={14} />,
              content: 'Volume-preserving squash and stretch makes every click feel elastic without shifting layout.',
            },
            {
              value: 'glow',
              label: 'Gloss',
              icon: <Wand2 size={14} />,
              content: 'Dual top-left specular highlights and colored caustic shadows create convincing gelatin volume.',
            },
          ]}
        />
      </div>
    ),
    VariantsComponent: () => (
      <JellyTabs
        gooey={false}
        tabs={[
          { value: 'day', label: 'Daily' },
          { value: 'week', label: 'Weekly' },
          { value: 'month', label: 'Monthly' },
        ]}
      />
    ),
    reactCode: `<JellyTabs
  gooey
  tabs={[
    { value: 'taste', label: 'Flavor', content: 'Juicy presets!' },
    { value: 'bounce', label: 'Physics', content: 'Springy motion!' },
  ]}
/>`,
    htmlCssCode: `<div role="tablist" class="jelly-mold inline-flex p-1.5 rounded-full">
  <button role="tab" aria-selected="true" class="jelly-surface rounded-full px-4 py-2">
    <span class="jelly-content">Flavor</span>
  </button>
</div>`,
    propsTable: [
      { prop: 'tabs', type: 'Array<{ value, label, icon?, content? }>', default: '[]', description: 'List of tab items.' },
      { prop: 'gooey', type: 'boolean', default: 'true', description: 'Applies liquid metaball sheen to active pill.' },
      { prop: 'value / onChange', type: 'string / fn', default: 'uncontrolled', description: 'Controlled active tab value.' },
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    tagline: 'Liquid-filled shimmer track with a squishy bubble thumb & floating value pill.',
    category: 'Forms',
    description:
      'Dragging stretches the glossy bubble thumb slightly horizontally as if pinched between two fingers, pops a live value pill overhead, and sweeps a soft specular shimmer through the liquid fill.',
    accessibilityNotes: [
      'Uses an invisible native <input type="range"> overlay for full keyboard and screen reader support.',
      'Floating value badge supplements the always-visible pill counter.',
    ],
    PreviewComponent: SliderDemo,
    VariantsComponent: () => (
      <div className="grid w-full max-w-sm gap-5">
        <JellySlider label="Gloss Shine" defaultValue={85} unit="%" />
        <JellySlider label="Corner Puffiness" min={8} max={48} defaultValue={26} unit="px" />
      </div>
    ),
    reactCode: `<JellySlider
  label="Squish Intensity"
  min={0}
  max={100}
  value={val}
  onChange={setVal}
  unit="%"
/>`,
    htmlCssCode: `<div class="jelly-mold relative h-4 w-full overflow-hidden rounded-full">
  <div class="h-full w-2/3 rounded-full" style="background: var(--jelly-primary)"></div>
</div>`,
    propsTable: [
      { prop: 'label', type: 'string', default: 'undefined', description: 'Visible slider label.' },
      { prop: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: 'Range bounds.' },
      { prop: 'unit', type: 'string', default: "''", description: 'Suffix shown on value pills.' },
      { prop: 'showBubble', type: 'boolean', default: 'true', description: 'Shows floating bubble badge while dragging.' },
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    tagline: 'Spring-bounce frosted modal with blurred candy backdrop & Esc close.',
    category: 'Overlays',
    description:
      'Renders via React portal over a blurred frosted veil. The dialog pops in using jelly-bounce-in spring keyframes and displays a colorful glossy ribbon along its top rim.',
    accessibilityNotes: [
      'Uses role="dialog", aria-modal="true", and aria-labelledby.',
      'Closes on Escape key press and backdrop click.',
      'Locks background scroll while open and restores on unmount.',
    ],
    PreviewComponent: DialogDemo,
    VariantsComponent: () => (
      <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
        Click <strong>Open Jelly Dialog</strong> in the main preview above to experience the spring
        modal entrance and frosted backdrop!
      </p>
    ),
    reactCode: `<JellyDialog
  open={open}
  onClose={() => setOpen(false)}
  title="Sweet Confirmation"
  description="Spring-bounce modal dialog."
  footer={<JellyButton onClick={() => setOpen(false)}>Done</JellyButton>}
>
  <p>Your changes are freshly chilled!</p>
</JellyDialog>`,
    htmlCssCode: `<div role="dialog" aria-modal="true" class="jelly-glass animate-jelly-bounce-in p-7">
  <h3>Sweet Confirmation</h3>
  <p>Your changes are freshly chilled!</p>
</div>`,
    propsTable: [
      { prop: 'open', type: 'boolean', default: 'false', description: 'Controls modal visibility.' },
      { prop: 'onClose', type: '() => void', default: 'undefined', description: 'Fired on Esc, X button, or backdrop click.' },
      { prop: 'title / description', type: 'string', default: 'undefined', description: 'Header copy.' },
      { prop: 'footer', type: 'ReactNode', default: 'undefined', description: 'Action button slot.' },
    ],
  },
  {
    slug: 'toast',
    name: 'Alert & Toast',
    tagline: 'Glossy fruit-tinted alerts and floating corner toasts that bounce in like bubbles.',
    category: 'Feedback',
    description:
      'Communicate states with warmth instead of harsh warning boxes. Use JellyAlert inline or call useJellyToast().showToast() anywhere inside JellyToastProvider.',
    accessibilityNotes: [
      'Toast container uses aria-live="polite" so assistive tech announces updates.',
      'Includes clear icons alongside color so states are never color-only.',
    ],
    PreviewComponent: ToastDemo,
    VariantsComponent: () => (
      <div className="grid w-full max-w-lg gap-3">
        <JellyAlert tone="success" title="All set!">Your flavor config passed contrast checks.</JellyAlert>
        <JellyAlert tone="info" title="Tip">Try enabling Bloop Sound FX in the top navbar!</JellyAlert>
        <JellyAlert tone="warning" title="Heads up">Very high translucency needs clean background contrast.</JellyAlert>
        <JellyAlert tone="danger" title="Oops!">That label contrast dropped below 4.5:1.</JellyAlert>
      </div>
    ),
    reactCode: `const { showToast } = useJellyToast();

showToast({
  tone: 'success',
  title: 'Saved!',
  description: 'Your strawberry tokens are ready.',
});`,
    htmlCssCode: `<div role="status" class="jelly-glass flex items-start gap-3 p-4">
  <strong>All set!</strong>
  <p>Your flavor config passed contrast checks.</p>
</div>`,
    propsTable: [
      { prop: 'tone', type: "'info' | 'success' | 'warning' | 'danger'", default: "'info'", description: 'Semantic fruit color + icon.' },
      { prop: 'title', type: 'string', default: 'undefined', description: 'Bold alert heading.' },
      { prop: 'onDismiss', type: '() => void', default: 'undefined', description: 'Shows dismiss button.' },
      { prop: 'duration', type: 'number (toast)', default: '3200', description: 'Auto-dismiss delay in ms.' },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    tagline: 'Cute floating glossy speech bubbles that pop in on hover and focus.',
    category: 'Overlays',
    description:
      'Lightweight, zero-dependency speech bubble tooltips that gently bounce into position from any side.',
    accessibilityNotes: [
      'Opens on both mouse hover and keyboard focus.',
      'Marked with role="tooltip" for screen readers.',
    ],
    PreviewComponent: () => (
      <div className="flex flex-wrap items-center justify-center gap-4 py-4">
        <JellyTooltip content="Boing from the top!" placement="top">
          <JellyButton size="sm" variant="soda">Top</JellyButton>
        </JellyTooltip>
        <JellyTooltip content="Pop below!" placement="bottom">
          <JellyButton size="sm" variant="soda">Bottom</JellyButton>
        </JellyTooltip>
        <JellyTooltip content="Left squish!" placement="left">
          <JellyButton size="sm" variant="outline">Left</JellyButton>
        </JellyTooltip>
        <JellyTooltip content="Right sparkle!" placement="right">
          <JellyButton size="sm" variant="outline">Right</JellyButton>
        </JellyTooltip>
      </div>
    ),
    VariantsComponent: () => (
      <JellyTooltip content="New flavor alert!" placement="top">
        <JellyBadge dot>Hover or focus me</JellyBadge>
      </JellyTooltip>
    ),
    reactCode: `<JellyTooltip content="Boing!" placement="top">
  <JellyButton size="sm">Hover me</JellyButton>
</JellyTooltip>`,
    htmlCssCode: `<span role="tooltip" class="animate-jelly-bounce-in rounded-full px-3.5 py-1.5 shadow-lg">
  Boing!
</span>`,
    propsTable: [
      { prop: 'content', type: 'ReactNode', default: 'undefined', description: 'Tooltip bubble message.' },
      { prop: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Side relative to trigger.' },
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    tagline: 'Stacked soft jelly pillows that expand with a bouncy reveal & rotating droplet chevron.',
    category: 'Disclosure',
    description:
      'Ideal for FAQs, recipes, and progressive disclosure. Each panel is its own translucent glass pillow with a glossy icon pill that spins playfully when opened.',
    accessibilityNotes: [
      'Uses native <button> headers with aria-expanded.',
      'Full keyboard activation via Enter and Space.',
    ],
    PreviewComponent: () => (
      <div className="w-full max-w-lg">
        <JellyAccordion
          items={[
            {
              title: 'What makes UI feel like Jelly?',
              content:
                'Five material layers (translucent fill, blur refraction, subsurface inner glow, curved gloss pill, colored shadow) paired with volume-preserving spring physics.',
            },
            {
              title: 'Is Jellyism accessible?',
              content:
                'Yes! Every component supports keyboard navigation, crisp label contrast (never blurred by goo filters), and full Reduced Motion fallbacks.',
            },
            {
              title: 'Can I use it with Tailwind or plain CSS?',
              content:
                'Both! Grab React components here or switch to the HTML + CSS tab or Flavor Customizer to export vanilla CSS variables.',
            },
          ]}
        />
      </div>
    ),
    VariantsComponent: () => (
      <p className="m-0 text-sm" style={{ color: 'var(--ink-muted)' }}>
        Supports custom <code>defaultOpen</code> index (pass <code>-1</code> to start all collapsed).
      </p>
    ),
    reactCode: `<JellyAccordion
  items={[
    { title: 'Why Jelly?', content: 'Because software should feel joyful!' },
    { title: 'Accessible?', content: 'Keyboard & reduced-motion ready.' },
  ]}
/>`,
    htmlCssCode: `<div class="jelly-glass overflow-hidden">
  <button aria-expanded="true" class="w-full px-5 py-4 text-left font-bold">
    Why Jelly?
  </button>
  <div class="px-5 pb-5">Because software should feel joyful!</div>
</div>`,
    propsTable: [
      { prop: 'items', type: 'Array<{ id?, title, content }>', default: '[]', description: 'Accordion panels.' },
      { prop: 'defaultOpen', type: 'number', default: '0', description: 'Initially expanded index (-1 for none).' },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress & Avatar',
    tagline: 'Liquid shimmer progress tubes and plump glossy squircle avatars with status droplets.',
    category: 'Display',
    description:
      'JellyProgress turns dull loading bars into glossy juice tubes with diagonal light shimmer. JellyAvatar molds initials or emojis into bouncy rounded gummy drops.',
    accessibilityNotes: [
      'Progress bar uses role="progressbar" with aria-valuenow/min/max.',
      'Avatar status droplets include descriptive aria-label attributes.',
    ],
    PreviewComponent: () => (
      <div className="grid w-full max-w-md gap-6">
        <div className="grid gap-3">
          <JellyProgress label="Sugar Level" value={84} />
          <JellyProgress label="Matcha Mix" value={62} flavor="matcha" size="lg" />
          <JellyProgress label="Fizz Charge" value={45} flavor="blueberry" size="sm" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <JellyAvatar icon={<JellyDropIcon flavor="strawberry" size="md" bouncy={false} />} flavor="strawberry" size="lg" status="online" />
          <JellyAvatar initials="ML" flavor="matcha" size="md" status="away" />
          <JellyAvatar icon={<JellyDropIcon flavor="blueberry" size="sm" bouncy={false} />} flavor="blueberry" size="md" status="online" />
          <JellyAvatar initials="PM" flavor="peach" size="md" status="busy" />
          <JellyAvatar initials="GG" flavor="grape" size="sm" />
        </div>
      </div>
    ),
    VariantsComponent: () => (
      <div className="flex items-center gap-3">
        <JellyAvatar icon={<Sparkles size={15} />} size="sm" />
        <JellyAvatar icon={<Droplets size={18} />} flavor="peach" size="md" />
        <JellyAvatar icon={<JellyDropIcon flavor="blueberry" size="md" bouncy={false} />} flavor="blueberry" size="lg" />
      </div>
    ),
    reactCode: `<JellyProgress label="Sugar Level" value={84} size="lg" />
<JellyAvatar initials="SB" flavor="strawberry" size="lg" status="online" />`,
    htmlCssCode: `<div role="progressbar" aria-valuenow="84" class="jelly-mold h-5 w-full rounded-full overflow-hidden">
  <div class="h-full rounded-full" style="width:84%; background:var(--jelly-primary)"></div>
</div>`,
    propsTable: [
      { prop: 'value / max', type: 'number (Progress)', default: '60 / 100', description: 'Fill amount.' },
      { prop: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Bar height or avatar box size.' },
      { prop: 'initials / icon', type: 'string / ReactNode (Avatar)', default: "'JL'", description: 'Avatar center content.' },
      { prop: 'status', type: "'online' | 'away' | 'busy'", default: 'undefined', description: 'Optional corner status droplet.' },
    ],
  },
];

export const COMPONENT_BY_SLUG = Object.fromEntries(
  COMPONENTS_DATA.map((item) => [item.slug, item]),
);
