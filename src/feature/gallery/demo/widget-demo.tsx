import { useState, type FormEvent } from 'react';
import { Brand } from '../../../shared/ui/brand';
import { Button, IconButton, SubmitButton } from '../../../shared/ui/button';
import { Card, CARD_SHELL_CLASS } from '../../../shared/ui/card';
import { Icon, ICON_NAMES } from '../../../shared/ui/icon';
import { ConfirmDialog, Modal, ModalActions } from '../../../shared/ui/modal';
import { NavList } from '../../../shared/ui/nav-list';
import { EmptyNotice, ErrorBanner, SkeletonBar } from '../../../shared/ui/placeholder';
import { RangeSlider } from '../../../shared/ui/range-slider';
import { SearchField } from '../../../shared/ui/search-field';
import { SegmentedControl } from '../../../shared/ui/segmented-control';
import { SelectMenu } from '../../../shared/ui/select-menu';
import { SettingRow, SettingSection } from '../../../shared/ui/setting-row';
import { Switch } from '../../../shared/ui/switch';
import { Tag } from '../../../shared/ui/tag';
import { TextAreaField, TextField } from '../../../shared/ui/text-field';
import { TEXT_ROLE } from '../../../shared/ui/text-class';
import { useToast } from '../../../shared/ui/toast';
import { SAMPLE_NAV_ENTRIES, SAMPLE_SITES, type SampleSite } from './sample-content';

const SIMULATED_SAVE_MS = 1200;

export function ButtonDemo() {
  const [isSaving, setIsSaving] = useState(false);

  function simulateSave(event: FormEvent) {
    event.preventDefault();
    setIsSaving(true);
    window.setTimeout(() => setIsSaving(false), SIMULATED_SAVE_MS);
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button tone="primary">Primary</Button>
        <Button>Secondary</Button>
        <Button tone="sunken">Sunken</Button>
        <Button tone="ghost">Ghost</Button>
        <Button tone="danger">Delete</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm"><Icon name="plus" />Small</Button>
        <Button size="md"><Icon name="plus" />Medium</Button>
        <Button size="lg"><Icon name="plus" />Large</Button>
        <IconButton label="Edit"><Icon name="pencil" /></IconButton>
        <IconButton label="Delete" tone="quietDanger"><Icon name="trash" /></IconButton>
        <IconButton label="More" tone="secondary"><Icon name="ellipsis" /></IconButton>
      </div>
      <form onSubmit={simulateSave}>
        <SubmitButton pending={isSaving}>{isSaving ? 'Saving' : 'Submit form'}</SubmitButton>
      </form>
    </div>
  );
}

function SiteCard({ site }: { site: SampleSite }) {
  return (
    <Card className="flex flex-col p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-surface-sunken text-fg-muted">
          <Icon name={site.icon} className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className={TEXT_ROLE.cardTitle}>
            {/* Stretched link: the ::after overlay makes the whole card clickable and carries the focus ring. */}
            <a href="#" onClick={event => event.preventDefault()} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none">
              {site.title}
            </a>
          </h3>
          <span className={`mt-0.5 block truncate ${TEXT_ROLE.meta}`}>{site.host}</span>
        </div>
        <Icon name="arrowUpRight" className="mt-0.5 size-4 shrink-0 text-fg-subtle transition-[color,translate] duration-medium group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
      </div>
      <p className={`mt-3 min-h-10 ${TEXT_ROLE.cardDescription}`}>{site.description}</p>
      <footer className="mt-3">
        <Tag>{site.category}</Tag>
      </footer>
    </Card>
  );
}

function SiteCardSkeleton() {
  return (
    <div className={`${CARD_SHELL_CLASS} flex flex-col p-5`}>
      <div className="flex items-start gap-3">
        <SkeletonBar className="size-10 rounded-control" />
        <div className="flex-1 space-y-2 pt-0.5">
          <SkeletonBar className="h-4 w-2/5" />
          <SkeletonBar className="h-3 w-1/3" />
        </div>
      </div>
      <div className="mt-3 min-h-10 space-y-2 pt-1">
        <SkeletonBar className="h-3 w-full" />
        <SkeletonBar className="h-3 w-3/4" />
      </div>
      <SkeletonBar className="mt-3 h-5 w-12" />
    </div>
  );
}

export function SiteCardGrid({ sites }: { sites: readonly SampleSite[] }) {
  return (
    <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
      {sites.map(site => <SiteCard key={site.title} site={site} />)}
    </div>
  );
}

export function CardDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
      {SAMPLE_SITES.slice(0, 2).map(site => <SiteCard key={site.title} site={site} />)}
      <SiteCardSkeleton />
    </div>
  );
}

export function SwitchDemo() {
  const [isAutoplayOn, setIsAutoplayOn] = useState(true);
  const [isWakeLockOn, setIsWakeLockOn] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-3 text-sm">
        <Switch checked={isAutoplayOn} onCheckedChange={setIsAutoplayOn} label="Autoplay" />
        Autoplay
      </label>
      <label className="flex items-center gap-3 text-sm">
        <Switch checked={isWakeLockOn} onCheckedChange={setIsWakeLockOn} label="Keep screen on" />
        Keep screen on
      </label>
    </div>
  );
}

export function SegmentedControlDemo() {
  const [order, setOrder] = useState<'recent' | 'title' | 'size'>('recent');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl
        label="Sort"
        value={order}
        onValueChange={setOrder}
        options={[{ value: 'recent', label: 'Recent' }, { value: 'title', label: 'Title' }, { value: 'size', label: 'Size' }]}
      />
      <SegmentedControl
        label="View"
        value={view}
        onValueChange={setView}
        options={[
          { value: 'grid', label: <><Icon name="grid" />Grid</> },
          { value: 'list', label: <><Icon name="menu" />List</> },
        ]}
      />
    </div>
  );
}

export function TextFieldDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <TextField label="Title" placeholder="e.g. Mudio Player" />
      <TextField label="Link" type="url" placeholder="https://" />
      <TextAreaField label="Description" rows={3} placeholder="One-line introduction" />
    </div>
  );
}

export function SearchFieldDemo() {
  const [query, setQuery] = useState('');
  return (
    <div className="w-full max-w-md space-y-3">
      <SearchField query={query} onQueryChange={setQuery} placeholder="Search sites, charts…" />
      <p className={`text-center ${TEXT_ROLE.caption}`}>Press / to focus, Esc to clear</p>
    </div>
  );
}

export function SelectMenuDemo() {
  const [locale, setLocale] = useState<'zh-CN' | 'en'>('en');
  return (
    <SelectMenu
      label="Switch language"
      value={locale}
      onValueChange={setLocale}
      leadingIcon={<Icon name="globe" className="text-fg-muted" />}
      options={[{ value: 'zh-CN', label: '简体中文' }, { value: 'en', label: 'English' }]}
    />
  );
}

export function RangeSliderDemo() {
  const [volume, setVolume] = useState(64);
  return (
    <div className="flex w-full max-w-xs items-center gap-3">
      <Icon name="music" className="size-4 shrink-0 text-fg-muted" />
      <RangeSlider label="Volume" value={volume} max={100} onValueChange={setVolume} className="w-full text-accent" />
      <span className={`w-8 shrink-0 text-right tabular-nums ${TEXT_ROLE.meta}`}>{volume}</span>
    </div>
  );
}

export function TagDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Tag>Tools</Tag>
      <Tag tone="accent">New</Tag>
      <Tag tone="success"><Icon name="check" />Synced</Tag>
      <Tag tone="danger"><Icon name="alertTriangle" />Failed</Tag>
    </div>
  );
}

export function ModalDemo() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const showToast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button tone="primary" onClick={() => setIsFormOpen(true)}>Edit site</Button>
      <Button tone="quietDanger" onClick={() => setIsConfirmOpen(true)}><Icon name="trash" />Delete site</Button>

      <Modal open={isFormOpen} title="Edit site" onClose={() => setIsFormOpen(false)}>
        <form
          className="space-y-4"
          onSubmit={event => {
            event.preventDefault();
            setIsFormOpen(false);
            showToast('Saved');
          }}
        >
          <TextField label="Title" defaultValue="MuHub" />
          <TextAreaField label="Description" rows={3} defaultValue="Personal navigation and chart hub" />
          <ModalActions>
            <Button size="lg" className="mr-auto" onClick={() => setIsFormOpen(false)}>Cancel</Button>
            <SubmitButton pending={false}>Save</SubmitButton>
          </ModalActions>
        </form>
      </Modal>

      <ConfirmDialog
        open={isConfirmOpen}
        title="Delete site"
        message="Delete “MuHub”? This action cannot be undone."
        confirmLabel="Delete"
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          showToast('Deleted “MuHub”');
        }}
      />
    </div>
  );
}

export function ToastDemo() {
  const showToast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button onClick={() => showToast('Link copied')}>Copy link</Button>
      <Button onClick={() => showToast('Added to playlist “Commute”')}>Add to playlist</Button>
    </div>
  );
}

export function PlaceholderDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <ErrorBanner>Service temporarily unavailable, please try again later</ErrorBanner>
      <div className="rounded-card border border-dashed border-line-strong">
        <EmptyNotice>No sites yet, click + to add the first one</EmptyNotice>
      </div>
      <div className="space-y-2">
        <SkeletonBar className="h-4 w-1/2" />
        <SkeletonBar className="h-3 w-full" />
        <SkeletonBar className="h-3 w-4/5" />
      </div>
    </div>
  );
}

export function NavListDemo() {
  const [current, setCurrent] = useState(SAMPLE_NAV_ENTRIES[0].value);
  return (
    <div className="w-56 rounded-card border border-line bg-canvas p-3">
      <NavList label="Main navigation" entries={SAMPLE_NAV_ENTRIES} currentValue={current} onSelect={setCurrent} />
    </div>
  );
}

export function SettingRowDemo() {
  const [isAutoplayOn, setIsAutoplayOn] = useState(true);
  const [quality, setQuality] = useState<'auto' | 'high'>('auto');
  return (
    <div className="w-full max-w-lg">
      <SettingSection title="Playback">
        <SettingRow title="Autoplay" description="Start playing immediately after opening a video" control={<Switch checked={isAutoplayOn} onCheckedChange={setIsAutoplayOn} label="Autoplay" />} />
        <SettingRow
          title="Quality"
          description="Switch automatically based on network"
          control={<SegmentedControl label="Quality" value={quality} onValueChange={setQuality} options={[{ value: 'auto', label: 'Auto' }, { value: 'high', label: 'HD' }]} />}
        />
      </SettingSection>
    </div>
  );
}

export function IconDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2">
      {ICON_NAMES.map(name => (
        <div key={name} className="flex flex-col items-center gap-2 rounded-control px-2 py-3 text-fg-muted transition-colors hover:bg-hover hover:text-fg">
          <Icon name={name} className="size-5" />
          <span className={`max-w-full truncate ${TEXT_ROLE.caption}`}>{name}</span>
        </div>
      ))}
    </div>
  );
}

export function BrandDemo() {
  return (
    <div className="grid grid-cols-2 gap-x-12 gap-y-6">
      {['Hub', 'Sheet', 'Vision', 'dio'].map(productName => <Brand key={productName} productName={productName} />)}
    </div>
  );
}
