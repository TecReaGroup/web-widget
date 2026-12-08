import type { IconName } from '../../../shared/ui/icon';
import type { NavListEntry } from '../../../shared/ui/nav-list';

export interface SampleSite {
  title: string;
  host: string;
  description: string;
  category: string;
  icon: IconName;
}

export const SAMPLE_SITES: readonly SampleSite[] = [
  { title: 'Mudio', host: 'mudio.local', description: '本地视频与音乐播放器，支持歌单与无缝续播。', category: '媒体', icon: 'music' },
  { title: 'MuSheet', host: 'sheet.local', description: '乐谱库与演出模式，翻页、批注、节拍器一应俱全。', category: '音乐', icon: 'layers' },
  { title: 'MuVision', host: 'vision.local', description: '视频目录与在线观看，按作者和专辑整理。', category: '媒体', icon: 'eye' },
  { title: 'MuHub', host: 'hub.local', description: '个人导航与图表中心，拖拽排序，快速搜索。', category: '工具', icon: 'grid' },
  { title: '设计令牌', host: 'tokens.local', description: '暖纸色中性色、墨色强调、四级圆角与统一动效曲线。', category: '设计', icon: 'sparkle' },
  { title: '文件夹', host: 'files.local', description: '把常用目录收进一处，随手打开。', category: '工具', icon: 'folder' },
];

export type SampleNavValue = 'home' | 'library' | 'notice' | 'setting';

export const SAMPLE_NAV_ENTRIES: readonly NavListEntry<SampleNavValue>[] = [
  { value: 'home', icon: 'home', label: '首页' },
  { value: 'library', icon: 'folder', label: '资料库' },
  { value: 'notice', icon: 'bell', label: '通知' },
  { value: 'setting', icon: 'sliders', label: '设置' },
];
