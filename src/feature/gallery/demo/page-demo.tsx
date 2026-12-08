import { useState, type FormEvent } from 'react';
import { BrowseLayout } from '../../../page/browse/browse-layout';
import { LoginLayout } from '../../../page/login/login-layout';
import { SettingLayout } from '../../../page/setting/setting-layout';
import { IconButton, SubmitButton } from '../../../shared/ui/button';
import { Icon } from '../../../shared/ui/icon';
import { PageHeader } from '../../../shared/ui/page-header';
import { RangeSlider } from '../../../shared/ui/range-slider';
import { SearchField } from '../../../shared/ui/search-field';
import { SegmentedControl } from '../../../shared/ui/segmented-control';
import { SettingRow, SettingSection } from '../../../shared/ui/setting-row';
import { Switch } from '../../../shared/ui/switch';
import { TextField } from '../../../shared/ui/text-field';
import { EmptyNotice } from '../../../shared/ui/placeholder';
import { SAMPLE_NAV_ENTRIES, SAMPLE_SITES, type SampleNavValue } from './sample-content';
import { SiteCardGrid } from './widget-demo';

const SIMULATED_LOGIN_MS = 1200;
const ALL_CATEGORY = '全部';

export function BrowsePageDemo() {
  const [currentNav, setCurrentNav] = useState<SampleNavValue>('home');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORY);
  const categories = [ALL_CATEGORY, ...new Set(SAMPLE_SITES.map(site => site.category))];
  const visibleSites = SAMPLE_SITES.filter(site =>
    (category === ALL_CATEGORY || site.category === category)
    && site.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <BrowseLayout
      productName="Hub"
      navLabel="主导航"
      navEntries={SAMPLE_NAV_ENTRIES}
      currentNav={currentNav}
      onNavigate={setCurrentNav}
      search={<SearchField query={query} onQueryChange={setQuery} placeholder="搜索站点" />}
      actions={<IconButton label="添加" tone="sunken" size="lg"><Icon name="plus" /></IconButton>}
    >
      <PageHeader
        title="站点"
        subtitle={`${visibleSites.length} 个站点`}
        toolbar={(
          <SegmentedControl
            label="分类"
            value={category}
            onValueChange={setCategory}
            options={categories.map(name => ({ value: name, label: name }))}
          />
        )}
      />
      {visibleSites.length > 0 ? <SiteCardGrid sites={visibleSites} /> : <EmptyNotice>没有匹配的站点</EmptyNotice>}
    </BrowseLayout>
  );
}

export function LoginPageDemo() {
  const [isSigningIn, setIsSigningIn] = useState(false);

  function simulateSignIn(event: FormEvent) {
    event.preventDefault();
    setIsSigningIn(true);
    window.setTimeout(() => setIsSigningIn(false), SIMULATED_LOGIN_MS);
  }

  return (
    <LoginLayout
      productName="Sheet"
      title="欢迎回来"
      subtitle="登录以同步你的乐谱与歌单。"
      actions={<IconButton label="切换语言"><Icon name="globe" /></IconButton>}
    >
      <form onSubmit={simulateSignIn} className="space-y-4">
        <TextField label="账号" autoComplete="username" placeholder="用户名或邮箱" />
        <TextField label="密码" type="password" autoComplete="current-password" placeholder="至少 8 位" />
        <SubmitButton pending={isSigningIn} className="mt-2 w-full">登录</SubmitButton>
      </form>
    </LoginLayout>
  );
}

type SettingSectionValue = 'general' | 'playback' | 'library';

const SETTING_SECTIONS = [
  { value: 'general', icon: 'sliders', label: '通用' },
  { value: 'playback', icon: 'play', label: '播放' },
  { value: 'library', icon: 'folder', label: '资料库' },
] as const;

export function SettingPageDemo() {
  const [section, setSection] = useState<SettingSectionValue>('general');
  const [language, setLanguage] = useState<'zh-CN' | 'en'>('zh-CN');
  const [isLaunchOnLoginOn, setIsLaunchOnLoginOn] = useState(false);
  const [isAutoplayOn, setIsAutoplayOn] = useState(true);
  const [volume, setVolume] = useState(70);

  return (
    <SettingLayout title="设置" navLabel="设置分区" sections={SETTING_SECTIONS} currentSection={section} onSelectSection={setSection}>
      {section === 'general' && (
        <SettingSection title="通用">
          <SettingRow
            title="界面语言"
            control={<SegmentedControl label="界面语言" value={language} onValueChange={setLanguage} options={[{ value: 'zh-CN', label: '中文' }, { value: 'en', label: 'English' }]} />}
          />
          <SettingRow title="开机启动" description="登录系统后在托盘中运行" control={<Switch checked={isLaunchOnLoginOn} onCheckedChange={setIsLaunchOnLoginOn} label="开机启动" />} />
        </SettingSection>
      )}
      {section === 'playback' && (
        <SettingSection title="播放">
          <SettingRow title="自动播放" description="打开后立即开始播放" control={<Switch checked={isAutoplayOn} onCheckedChange={setIsAutoplayOn} label="自动播放" />} />
          <SettingRow title="默认音量" control={<RangeSlider label="默认音量" value={volume} max={100} onValueChange={setVolume} className="w-36 text-accent" />} />
        </SettingSection>
      )}
      {section === 'library' && (
        <SettingSection title="资料库">
          <SettingRow title="D:\Music" description="1,204 个文件" control={<IconButton label="移除文件夹" tone="quietDanger"><Icon name="trash" /></IconButton>} />
          <SettingRow title="D:\Video" description="318 个文件" control={<IconButton label="移除文件夹" tone="quietDanger"><Icon name="trash" /></IconButton>} />
        </SettingSection>
      )}
    </SettingLayout>
  );
}
