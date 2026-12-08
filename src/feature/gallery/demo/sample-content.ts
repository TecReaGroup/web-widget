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
  { title: 'Mudio', host: 'mudio.local', description: 'Local video and music player with playlists and gapless resume.', category: 'Media', icon: 'music' },
  { title: 'MuSheet', host: 'sheet.local', description: 'Sheet music library and performance mode, with page turning, annotations and a metronome.', category: 'Music', icon: 'layers' },
  { title: 'MuVision', host: 'vision.local', description: 'Video catalog and streaming, organized by creator and album.', category: 'Media', icon: 'eye' },
  { title: 'MuHub', host: 'hub.local', description: 'Personal navigation and chart hub with drag-to-sort and quick search.', category: 'Tools', icon: 'grid' },
  { title: 'Design Tokens', host: 'tokens.local', description: 'Warm paper neutrals, ink accent, four radius levels and unified motion curves.', category: 'Design', icon: 'sparkle' },
  { title: 'Folders', host: 'files.local', description: 'Keep frequent folders in one place, ready to open.', category: 'Tools', icon: 'folder' },
];

export type SampleNavValue = 'home' | 'library' | 'notice' | 'setting';

export const SAMPLE_NAV_ENTRIES: readonly NavListEntry<SampleNavValue>[] = [
  { value: 'home', icon: 'home', label: 'Home' },
  { value: 'library', icon: 'folder', label: 'Library' },
  { value: 'notice', icon: 'bell', label: 'Notifications' },
  { value: 'setting', icon: 'sliders', label: 'Settings' },
];
