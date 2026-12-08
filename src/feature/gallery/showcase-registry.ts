import { log } from '../../shared/lib/logger';
import {
  EqualizerBarsDemo,
  GooeySubscribeDemo,
  HoverLiftDemo,
  MagneticDemo,
  SpotlightCardDemo,
  StaggerRevealDemo,
} from './demo/interaction-demo';
import { BrowsePageDemo, LoginPageDemo, SettingPageDemo } from './demo/page-demo';
import {
  BrandDemo,
  ButtonDemo,
  CardDemo,
  IconDemo,
  ModalDemo,
  NavListDemo,
  PlaceholderDemo,
  RangeSliderDemo,
  SearchFieldDemo,
  SegmentedControlDemo,
  SelectMenuDemo,
  SettingRowDemo,
  SwitchDemo,
  TagDemo,
  TextFieldDemo,
  ToastDemo,
} from './demo/widget-demo';
import type { Showcase } from './showcase';

// Raw text of every library file, so the Code tab always shows exactly what ships.
const LIBRARY_SOURCES = import.meta.glob<string>(['/src/shared/**/*.{ts,tsx}', '/src/page/**/*.tsx'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const SHOWCASES: readonly Showcase[] = [
  { slug: 'button', name: 'Button', category: 'widget', summary: 'Six tones × three sizes; touch screens enlarge the hit area to 44px, with a subtle press bounce.', sourcePaths: ['shared/ui/button.tsx', 'shared/ui/control-class.ts'], Demo: ButtonDemo },
  { slug: 'card', name: 'Card', category: 'widget', summary: 'Surface for collection items: lifts one level on hover, sinks on press; skeleton and card share a shell so swapping never jumps.', sourcePaths: ['shared/ui/card.tsx', 'shared/ui/placeholder.tsx'], Demo: CardDemo },
  { slug: 'switch', name: 'Switch', category: 'widget', summary: 'Binary toggle whose semantics come from role="switch" and aria-checked.', sourcePaths: ['shared/ui/switch.tsx'], Demo: SwitchDemo },
  { slug: 'segmented-control', name: 'Segmented Control', category: 'widget', summary: 'Single-select segments: Tab to enter, arrow keys to switch (roving focus).', sourcePaths: ['shared/ui/segmented-control.tsx'], Demo: SegmentedControlDemo },
  { slug: 'text-field', name: 'Text Field', category: 'widget', summary: 'Label + input; ink outline and soft glow on focus, 16px text on touch screens to avoid iOS zoom.', sourcePaths: ['shared/ui/text-field.tsx', 'shared/ui/control-class.ts'], Demo: TextFieldDemo },
  { slug: 'search-field', name: 'Search Field', category: 'widget', summary: 'Pill search box: / to focus, Esc to clear, IME confirmation Enter never submits by mistake.', sourcePaths: ['shared/ui/search-field.tsx', 'shared/ui/kbd.tsx'], Demo: SearchFieldDemo },
  { slug: 'select-menu', name: 'Select Menu', category: 'widget', summary: 'Dropdown single-select built on <details>; clicking outside or Esc closes it and restores focus.', sourcePaths: ['shared/ui/select-menu.tsx'], Demo: SelectMenuDemo },
  { slug: 'range-slider', name: 'Range Slider', category: 'widget', summary: 'Restyled native range; track and thumb follow currentColor.', sourcePaths: ['shared/ui/range-slider.tsx'], Demo: RangeSliderDemo },
  { slug: 'tag', name: 'Tag', category: 'widget', summary: 'Short labels for categories and status.', sourcePaths: ['shared/ui/tag.tsx'], Demo: TagDemo },
  { slug: 'modal', name: 'Modal', category: 'widget', summary: 'Native <dialog>: top layer, focus trapping and Esc all come from the platform; becomes a bottom sheet on narrow screens.', sourcePaths: ['shared/ui/modal.tsx'], Demo: ModalDemo },
  { slug: 'toast', name: 'Toast', category: 'widget', summary: 'Global single-slot notice placed in the top layer as a popover, so it can sit above an open dialog.', sourcePaths: ['shared/ui/toast.tsx'], Demo: ToastDemo },
  { slug: 'placeholder', name: 'Placeholder', category: 'widget', summary: 'Empty states, error banners and skeleton bars: quiet and non-intrusive.', sourcePaths: ['shared/ui/placeholder.tsx'], Demo: PlaceholderDemo },
  { slug: 'nav-list', name: 'Nav List', category: 'widget', summary: 'Side navigation whose selected state is driven by aria-current, so semantics and visuals never drift apart.', sourcePaths: ['shared/ui/nav-list.tsx', 'shared/ui/control-class.ts'], Demo: NavListDemo },
  { slug: 'setting-row', name: 'Setting Row', category: 'widget', summary: 'Setting item: title and description on the left, control on the right; grouped cards separate automatically.', sourcePaths: ['shared/ui/setting-row.tsx'], Demo: SettingRowDemo },
  { slug: 'icon', name: 'Icon', category: 'widget', summary: 'Stroke icons on a 24px grid; color follows currentColor.', sourcePaths: ['shared/ui/icon.tsx'], Demo: IconDemo },
  { slug: 'brand', name: 'Brand', category: 'widget', summary: 'Mu family wordmark: solid Mu, muted product name.', sourcePaths: ['shared/ui/brand.tsx'], Demo: BrandDemo },

  { slug: 'browse-page', name: 'Browse Page', category: 'page', summary: 'Browse shell with top bar, sidebar and card grid; the sidebar becomes a bottom tab bar when the container narrows.', sourcePaths: ['page/browse/browse-layout.tsx', 'shared/ui/page-header.tsx'], Demo: BrowsePageDemo },
  { slug: 'login-page', name: 'Login Page', category: 'page', summary: 'Brand header + centered single-card form.', sourcePaths: ['page/login/login-layout.tsx'], Demo: LoginPageDemo },
  { slug: 'setting-page', name: 'Setting Page', category: 'page', summary: 'Section sidebar + readable-width setting groups; narrow containers switch to a segmented control.', sourcePaths: ['page/setting/setting-layout.tsx', 'shared/ui/setting-row.tsx'], Demo: SettingPageDemo },

  { slug: 'gooey-subscribe', name: 'Gooey Subscribe', category: 'interaction', summary: 'A pill button splits like liquid into an input and a round submit button (SVG blur + alpha threshold).', sourcePaths: ['shared/motion/gooey-subscribe.tsx'], Demo: GooeySubscribeDemo },
  { slug: 'spotlight-card', name: 'Spotlight Card', category: 'interaction', summary: 'Card surface lights up with a soft glow following the pointer, writing CSS variables directly without re-rendering.', sourcePaths: ['shared/motion/spotlight-card.tsx'], Demo: SpotlightCardDemo },
  { slug: 'magnetic', name: 'Magnetic', category: 'interaction', summary: 'Content is pulled slightly toward the pointer and springs back on an expo curve when it leaves; mouse only.', sourcePaths: ['shared/motion/magnetic.tsx'], Demo: MagneticDemo },
  { slug: 'stagger-reveal', name: 'Stagger Reveal', category: 'interaction', summary: 'Children float up and unblur in sequence. Click the top-right corner to replay.', sourcePaths: ['shared/motion/stagger-reveal.tsx'], Demo: StaggerRevealDemo },
  { slug: 'hover-lift', name: 'Hover Lift', category: 'interaction', summary: 'Hover lift: darker border + spreading shadow + 2px rise; shrinks to 98% on press.', sourcePaths: ['shared/ui/card.tsx'], Demo: HoverLiftDemo },
  { slug: 'equalizer-bars', name: 'Equalizer Bars', category: 'interaction', summary: 'Now-playing indicator: negative delays offset the phases, and it freezes in place when paused.', sourcePaths: ['shared/motion/equalizer-bars.tsx'], Demo: EqualizerBarsDemo },
];

for (const showcase of SHOWCASES) {
  for (const path of showcase.sourcePaths) {
    if (!(`/src/${path}` in LIBRARY_SOURCES)) log('error', 'Gallery', 'Showcase source missing', { slug: showcase.slug, path });
  }
}

export function readLibrarySource(path: string): string {
  return LIBRARY_SOURCES[`/src/${path}`] ?? '';
}

export function findShowcase(slug: string): Showcase | undefined {
  return SHOWCASES.find(showcase => showcase.slug === slug);
}
