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
  { slug: 'button', name: 'Button', category: 'widget', summary: '六种语气 × 三种尺寸；触屏自动放大到 44px 点击区，按下轻微回弹。', sourcePaths: ['shared/ui/button.tsx', 'shared/ui/control-class.ts'], Demo: ButtonDemo },
  { slug: 'card', name: 'Card', category: 'widget', summary: '集合项的承载面：悬停抬起一级，按下下沉；骨架屏与卡片共享外壳，切换不跳动。', sourcePaths: ['shared/ui/card.tsx', 'shared/ui/placeholder.tsx'], Demo: CardDemo },
  { slug: 'switch', name: 'Switch', category: 'widget', summary: '二元开关，语义来自 role="switch" 与 aria-checked。', sourcePaths: ['shared/ui/switch.tsx'], Demo: SwitchDemo },
  { slug: 'segmented-control', name: 'Segmented Control', category: 'widget', summary: '单选分段，Tab 进入、方向键切换（roving focus）。', sourcePaths: ['shared/ui/segmented-control.tsx'], Demo: SegmentedControlDemo },
  { slug: 'text-field', name: 'Text Field', category: 'widget', summary: '标签 + 输入框；聚焦时墨色描边与柔光，触屏 16px 字号避免 iOS 缩放。', sourcePaths: ['shared/ui/text-field.tsx', 'shared/ui/control-class.ts'], Demo: TextFieldDemo },
  { slug: 'search-field', name: 'Search Field', category: 'widget', summary: '胶囊搜索框，/ 快捷聚焦，Esc 清空，输入法确认回车不会误提交。', sourcePaths: ['shared/ui/search-field.tsx', 'shared/ui/kbd.tsx'], Demo: SearchFieldDemo },
  { slug: 'select-menu', name: 'Select Menu', category: 'widget', summary: '基于 <details> 的下拉单选，点击外部或 Esc 关闭并归还焦点。', sourcePaths: ['shared/ui/select-menu.tsx'], Demo: SelectMenuDemo },
  { slug: 'range-slider', name: 'Range Slider', category: 'widget', summary: '原生 range 的重绘，轨道与滑块跟随 currentColor。', sourcePaths: ['shared/ui/range-slider.tsx'], Demo: RangeSliderDemo },
  { slug: 'tag', name: 'Tag', category: 'widget', summary: '分类与状态的短标签。', sourcePaths: ['shared/ui/tag.tsx'], Demo: TagDemo },
  { slug: 'modal', name: 'Modal', category: 'widget', summary: '原生 <dialog>：顶层、焦点约束、Esc 均来自平台；窄屏自动变为底部抽屉。', sourcePaths: ['shared/ui/modal.tsx'], Demo: ModalDemo },
  { slug: 'toast', name: 'Toast', category: 'widget', summary: '全局单槽提示，以 popover 置于顶层，可覆盖在打开的对话框之上。', sourcePaths: ['shared/ui/toast.tsx'], Demo: ToastDemo },
  { slug: 'placeholder', name: 'Placeholder', category: 'widget', summary: '空状态、错误横幅与骨架条：安静、不打断。', sourcePaths: ['shared/ui/placeholder.tsx'], Demo: PlaceholderDemo },
  { slug: 'nav-list', name: 'Nav List', category: 'widget', summary: '侧边导航，选中态由 aria-current 驱动，语义与视觉不会脱节。', sourcePaths: ['shared/ui/nav-list.tsx', 'shared/ui/control-class.ts'], Demo: NavListDemo },
  { slug: 'setting-row', name: 'Setting Row', category: 'widget', summary: '设置项：左侧标题与说明，右侧控件；分组卡片自动分隔。', sourcePaths: ['shared/ui/setting-row.tsx'], Demo: SettingRowDemo },
  { slug: 'icon', name: 'Icon', category: 'widget', summary: '24px 网格的描边图标，颜色跟随 currentColor。', sourcePaths: ['shared/ui/icon.tsx'], Demo: IconDemo },
  { slug: 'brand', name: 'Brand', category: 'widget', summary: 'Mu 系列字标：Mu 实色，产品名弱化。', sourcePaths: ['shared/ui/brand.tsx'], Demo: BrandDemo },

  { slug: 'browse-page', name: 'Browse Page', category: 'page', summary: '顶栏 + 侧边栏 + 卡片网格的浏览壳；容器变窄时侧栏变为底部标签栏。', sourcePaths: ['page/browse/browse-layout.tsx', 'shared/ui/page-header.tsx'], Demo: BrowsePageDemo },
  { slug: 'login-page', name: 'Login Page', category: 'page', summary: '品牌页头 + 居中单卡片表单。', sourcePaths: ['page/login/login-layout.tsx'], Demo: LoginPageDemo },
  { slug: 'setting-page', name: 'Setting Page', category: 'page', summary: '分区侧栏 + 可读宽度的设置分组；窄容器改用分段切换。', sourcePaths: ['page/setting/setting-layout.tsx', 'shared/ui/setting-row.tsx'], Demo: SettingPageDemo },

  { slug: 'gooey-subscribe', name: 'Gooey Subscribe', category: 'interaction', summary: '胶囊按钮像液体一样分裂成输入框与提交圆钮（SVG 模糊 + Alpha 阈值）。', sourcePaths: ['shared/motion/gooey-subscribe.tsx'], Demo: GooeySubscribeDemo },
  { slug: 'spotlight-card', name: 'Spotlight Card', category: 'interaction', summary: '卡片表面跟随指针亮起柔光，直接写 CSS 变量，不触发重渲染。', sourcePaths: ['shared/motion/spotlight-card.tsx'], Demo: SpotlightCardDemo },
  { slug: 'magnetic', name: 'Magnetic', category: 'interaction', summary: '内容被指针吸引轻微偏移，离开后以 expo 曲线回弹；仅鼠标生效。', sourcePaths: ['shared/motion/magnetic.tsx'], Demo: MagneticDemo },
  { slug: 'stagger-reveal', name: 'Stagger Reveal', category: 'interaction', summary: '子项依次上浮、去模糊入场。点击右上角重播。', sourcePaths: ['shared/motion/stagger-reveal.tsx'], Demo: StaggerRevealDemo },
  { slug: 'hover-lift', name: 'Hover Lift', category: 'interaction', summary: '悬停抬起：边框加深 + 阴影扩散 + 上移 2px；按下缩到 98%。', sourcePaths: ['shared/ui/card.tsx'], Demo: HoverLiftDemo },
  { slug: 'equalizer-bars', name: 'Equalizer Bars', category: 'interaction', summary: '正在播放指示：负延迟错相起跳，暂停时原地定格。', sourcePaths: ['shared/motion/equalizer-bars.tsx'], Demo: EqualizerBarsDemo },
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
