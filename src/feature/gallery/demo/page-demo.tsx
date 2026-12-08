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
const ALL_CATEGORY = 'All';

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
      navLabel="Main navigation"
      navEntries={SAMPLE_NAV_ENTRIES}
      currentNav={currentNav}
      onNavigate={setCurrentNav}
      search={<SearchField query={query} onQueryChange={setQuery} placeholder="Search sites" />}
      actions={<IconButton label="Add" tone="sunken" size="lg"><Icon name="plus" /></IconButton>}
    >
      <PageHeader
        title="Sites"
        subtitle={`${visibleSites.length} sites`}
        toolbar={(
          <SegmentedControl
            label="Category"
            value={category}
            onValueChange={setCategory}
            options={categories.map(name => ({ value: name, label: name }))}
          />
        )}
      />
      {visibleSites.length > 0 ? <SiteCardGrid sites={visibleSites} /> : <EmptyNotice>No matching sites</EmptyNotice>}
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
      title="Welcome back"
      subtitle="Sign in to sync your sheet music and playlists."
      actions={<IconButton label="Switch language"><Icon name="globe" /></IconButton>}
    >
      <form onSubmit={simulateSignIn} className="space-y-4">
        <TextField label="Account" autoComplete="username" placeholder="Username or email" />
        <TextField label="Password" type="password" autoComplete="current-password" placeholder="At least 8 characters" />
        <SubmitButton pending={isSigningIn} className="mt-2 w-full">Sign in</SubmitButton>
      </form>
    </LoginLayout>
  );
}

type SettingSectionValue = 'general' | 'playback' | 'library';

const SETTING_SECTIONS = [
  { value: 'general', icon: 'sliders', label: 'General' },
  { value: 'playback', icon: 'play', label: 'Playback' },
  { value: 'library', icon: 'folder', label: 'Library' },
] as const;

export function SettingPageDemo() {
  const [section, setSection] = useState<SettingSectionValue>('general');
  const [language, setLanguage] = useState<'zh-CN' | 'en'>('en');
  const [isLaunchOnLoginOn, setIsLaunchOnLoginOn] = useState(false);
  const [isAutoplayOn, setIsAutoplayOn] = useState(true);
  const [volume, setVolume] = useState(70);

  return (
    <SettingLayout title="Settings" navLabel="Setting sections" sections={SETTING_SECTIONS} currentSection={section} onSelectSection={setSection}>
      {section === 'general' && (
        <SettingSection title="General">
          <SettingRow
            title="Interface language"
            control={<SegmentedControl label="Interface language" value={language} onValueChange={setLanguage} options={[{ value: 'zh-CN', label: '中文' }, { value: 'en', label: 'English' }]} />}
          />
          <SettingRow title="Launch at login" description="Run in the tray after signing in to the system" control={<Switch checked={isLaunchOnLoginOn} onCheckedChange={setIsLaunchOnLoginOn} label="Launch at login" />} />
        </SettingSection>
      )}
      {section === 'playback' && (
        <SettingSection title="Playback">
          <SettingRow title="Autoplay" description="Start playing immediately after opening" control={<Switch checked={isAutoplayOn} onCheckedChange={setIsAutoplayOn} label="Autoplay" />} />
          <SettingRow title="Default volume" control={<RangeSlider label="Default volume" value={volume} max={100} onValueChange={setVolume} className="w-36 text-accent" />} />
        </SettingSection>
      )}
      {section === 'library' && (
        <SettingSection title="Library">
          <SettingRow title="D:\Music" description="1,204 files" control={<IconButton label="Remove folder" tone="quietDanger"><Icon name="trash" /></IconButton>} />
          <SettingRow title="D:\Video" description="318 files" control={<IconButton label="Remove folder" tone="quietDanger"><Icon name="trash" /></IconButton>} />
        </SettingSection>
      )}
    </SettingLayout>
  );
}
