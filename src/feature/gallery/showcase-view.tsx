import { useState } from 'react';
import { IconButton } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';
import { SegmentedControl } from '../../shared/ui/segmented-control';
import { Tag } from '../../shared/ui/tag';
import { TEXT_ROLE } from '../../shared/ui/text-class';
import { CodeView } from './code-view';
import { SHOWCASE_CATEGORY_LABEL, type Showcase, type ShowcaseCategory } from './showcase';

type ShowcaseTab = 'preview' | 'code';
type PreviewViewport = 'desktop' | 'mobile';

const SHOWCASE_TAB_OPTIONS = [
  { value: 'preview', label: <><Icon name="eye" />Preview</> },
  { value: 'code', label: <><Icon name="code" />Code</> },
] as const;

const VIEWPORT_OPTIONS = [
  { value: 'desktop', label: <><Icon name="desktop" />Desktop</> },
  { value: 'mobile', label: <><Icon name="mobile" />Mobile</> },
] as const;

// Widgets and interactions float centered on a dotted stage; pages fill a fixed-height frame edge to edge.
const STAGE_CLASS: Record<ShowcaseCategory, string> = {
  widget: 'bg-dot-grid flex min-h-[26rem] items-center justify-center p-6 sm:p-10',
  interaction: 'bg-dot-grid flex min-h-[26rem] items-center justify-center p-6 sm:p-10',
  page: 'flex h-[42rem] justify-center bg-surface-sunken',
};

const VIEWPORT_FRAME_CLASS: Record<PreviewViewport, string> = {
  desktop: 'h-full w-full',
  mobile: 'my-6 h-[calc(100%-3rem)] w-[24rem] max-w-full overflow-hidden rounded-dialog border border-line shadow-hover',
};

/** Title block, Preview / Code switch and the live stage for one showcase. */
export function ShowcaseView({ showcase }: { showcase: Showcase }) {
  const [tab, setTab] = useState<ShowcaseTab>('preview');
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  // Bumping the key remounts the demo, which restarts its entrance animations and resets its state.
  const [replayCount, setReplayCount] = useState(0);
  const { Demo } = showcase;

  return (
    <article className="animate-fade-in space-y-6">
      <header className="space-y-3">
        <Tag>{SHOWCASE_CATEGORY_LABEL[showcase.category]}</Tag>
        <h1 className={TEXT_ROLE.display}>{showcase.name}</h1>
        <p className={`max-w-2xl ${TEXT_ROLE.body}`}>{showcase.summary}</p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl label="Display mode" options={SHOWCASE_TAB_OPTIONS} value={tab} onValueChange={setTab} />
        {tab === 'preview' && showcase.category === 'page' && (
          <SegmentedControl label="Preview width" options={VIEWPORT_OPTIONS} value={viewport} onValueChange={setViewport} />
        )}
        {tab === 'preview' && (
          <IconButton label="Replay" className="ml-auto" onClick={() => setReplayCount(count => count + 1)}>
            <Icon name="replay" />
          </IconButton>
        )}
      </div>

      {tab === 'preview' ? (
        <div className={`overflow-hidden rounded-card border border-line ${STAGE_CLASS[showcase.category]}`}>
          {showcase.category === 'page' ? (
            <div key={replayCount} className={VIEWPORT_FRAME_CLASS[viewport]}>
              <Demo />
            </div>
          ) : (
            <Demo key={replayCount} />
          )}
        </div>
      ) : (
        <CodeView sourcePaths={showcase.sourcePaths} />
      )}
    </article>
  );
}
