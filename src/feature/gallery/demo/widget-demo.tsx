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
        <Button tone="primary">主要操作</Button>
        <Button>次要操作</Button>
        <Button tone="sunken">下沉</Button>
        <Button tone="ghost">幽灵</Button>
        <Button tone="danger">删除</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm"><Icon name="plus" />小</Button>
        <Button size="md"><Icon name="plus" />中</Button>
        <Button size="lg"><Icon name="plus" />大</Button>
        <IconButton label="编辑"><Icon name="pencil" /></IconButton>
        <IconButton label="删除" tone="quietDanger"><Icon name="trash" /></IconButton>
        <IconButton label="更多" tone="secondary"><Icon name="ellipsis" /></IconButton>
      </div>
      <form onSubmit={simulateSave}>
        <SubmitButton pending={isSaving}>{isSaving ? '保存中' : '提交表单'}</SubmitButton>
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
        <Switch checked={isAutoplayOn} onCheckedChange={setIsAutoplayOn} label="自动播放" />
        自动播放
      </label>
      <label className="flex items-center gap-3 text-sm">
        <Switch checked={isWakeLockOn} onCheckedChange={setIsWakeLockOn} label="保持屏幕常亮" />
        保持屏幕常亮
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
        label="排序"
        value={order}
        onValueChange={setOrder}
        options={[{ value: 'recent', label: '最近' }, { value: 'title', label: '标题' }, { value: 'size', label: '大小' }]}
      />
      <SegmentedControl
        label="视图"
        value={view}
        onValueChange={setView}
        options={[
          { value: 'grid', label: <><Icon name="grid" />网格</> },
          { value: 'list', label: <><Icon name="menu" />列表</> },
        ]}
      />
    </div>
  );
}

export function TextFieldDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <TextField label="标题" placeholder="例如：Mudio 播放器" />
      <TextField label="链接" type="url" placeholder="https://" />
      <TextAreaField label="描述" rows={3} placeholder="一句话介绍" />
    </div>
  );
}

export function SearchFieldDemo() {
  const [query, setQuery] = useState('');
  return (
    <div className="w-full max-w-md space-y-3">
      <SearchField query={query} onQueryChange={setQuery} placeholder="搜索站点、图表…" />
      <p className={`text-center ${TEXT_ROLE.caption}`}>按 / 聚焦，Esc 清空</p>
    </div>
  );
}

export function SelectMenuDemo() {
  const [locale, setLocale] = useState<'zh-CN' | 'en'>('zh-CN');
  return (
    <SelectMenu
      label="切换语言"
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
      <RangeSlider label="音量" value={volume} max={100} onValueChange={setVolume} className="w-full text-accent" />
      <span className={`w-8 shrink-0 text-right tabular-nums ${TEXT_ROLE.meta}`}>{volume}</span>
    </div>
  );
}

export function TagDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Tag>工具</Tag>
      <Tag tone="accent">新</Tag>
      <Tag tone="success"><Icon name="check" />已同步</Tag>
      <Tag tone="danger"><Icon name="alertTriangle" />失败</Tag>
    </div>
  );
}

export function ModalDemo() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const showToast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button tone="primary" onClick={() => setIsFormOpen(true)}>编辑站点</Button>
      <Button tone="quietDanger" onClick={() => setIsConfirmOpen(true)}><Icon name="trash" />删除站点</Button>

      <Modal open={isFormOpen} title="编辑站点" onClose={() => setIsFormOpen(false)}>
        <form
          className="space-y-4"
          onSubmit={event => {
            event.preventDefault();
            setIsFormOpen(false);
            showToast('已保存');
          }}
        >
          <TextField label="标题" defaultValue="MuHub" />
          <TextAreaField label="描述" rows={3} defaultValue="个人导航与图表中心" />
          <ModalActions>
            <Button size="lg" className="mr-auto" onClick={() => setIsFormOpen(false)}>取消</Button>
            <SubmitButton pending={false}>保存</SubmitButton>
          </ModalActions>
        </form>
      </Modal>

      <ConfirmDialog
        open={isConfirmOpen}
        title="删除站点"
        message="确定删除「MuHub」吗？此操作无法撤销。"
        confirmLabel="删除"
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          showToast('已删除「MuHub」');
        }}
      />
    </div>
  );
}

export function ToastDemo() {
  const showToast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button onClick={() => showToast('已复制链接')}>复制链接</Button>
      <Button onClick={() => showToast('已添加到歌单「通勤」')}>加入歌单</Button>
    </div>
  );
}

export function PlaceholderDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <ErrorBanner>服务暂时不可用，请稍后重试</ErrorBanner>
      <div className="rounded-card border border-dashed border-line-strong">
        <EmptyNotice>还没有站点，点击 + 添加第一个</EmptyNotice>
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
      <NavList label="主导航" entries={SAMPLE_NAV_ENTRIES} currentValue={current} onSelect={setCurrent} />
    </div>
  );
}

export function SettingRowDemo() {
  const [isAutoplayOn, setIsAutoplayOn] = useState(true);
  const [quality, setQuality] = useState<'auto' | 'high'>('auto');
  return (
    <div className="w-full max-w-lg">
      <SettingSection title="播放">
        <SettingRow title="自动播放" description="打开视频后立即开始播放" control={<Switch checked={isAutoplayOn} onCheckedChange={setIsAutoplayOn} label="自动播放" />} />
        <SettingRow
          title="画质"
          description="自动根据网络切换"
          control={<SegmentedControl label="画质" value={quality} onValueChange={setQuality} options={[{ value: 'auto', label: '自动' }, { value: 'high', label: '高清' }]} />}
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
