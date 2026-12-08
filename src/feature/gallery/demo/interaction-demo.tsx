import { useState } from 'react';
import { EqualizerBars } from '../../../shared/motion/equalizer-bars';
import { GooeySubscribe } from '../../../shared/motion/gooey-subscribe';
import { Magnetic } from '../../../shared/motion/magnetic';
import { SpotlightCard } from '../../../shared/motion/spotlight-card';
import { StaggerReveal } from '../../../shared/motion/stagger-reveal';
import { Button, IconButton } from '../../../shared/ui/button';
import { Icon } from '../../../shared/ui/icon';
import { TEXT_ROLE } from '../../../shared/ui/text-class';
import { useToast } from '../../../shared/ui/toast';
import { SAMPLE_SITES } from './sample-content';
import { CardDemo } from './widget-demo';

export function GooeySubscribeDemo() {
  const showToast = useToast();
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="space-y-2">
        <h3 className={TEXT_ROLE.pageTitle}>MuVision 即将上线</h3>
        <p className={TEXT_ROLE.body}>留下邮箱，第一时间收到邀请。</p>
      </div>
      <GooeySubscribe
        idleLabel="加入候补名单"
        placeholder="you@example.com"
        joinedLabel="已加入"
        submitLabel="提交"
        onJoin={email => showToast(`已登记 ${email}`)}
      />
    </div>
  );
}

export function SpotlightCardDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-4">
      {SAMPLE_SITES.slice(0, 3).map(site => (
        <SpotlightCard key={site.title} className="p-5">
          <Icon name={site.icon} className="size-5 text-fg-muted" />
          <h3 className={`mt-4 ${TEXT_ROLE.cardTitle}`}>{site.title}</h3>
          <p className={`mt-1 ${TEXT_ROLE.cardDescription}`}>{site.description}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}

export function MagneticDemo() {
  return (
    <div className="flex items-center gap-10">
      <Magnetic>
        <Button tone="primary" size="lg">开始使用<Icon name="arrowRight" /></Button>
      </Magnetic>
      <Magnetic>
        <IconButton label="播放" tone="secondary" size="lg" className="rounded-full"><Icon name="play" /></IconButton>
      </Magnetic>
    </div>
  );
}

export function StaggerRevealDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3">
      <StaggerReveal>
        {SAMPLE_SITES.map(site => (
          <div key={site.title} className="flex items-center gap-3 rounded-card border border-line bg-surface p-4 shadow-rest">
            <Icon name={site.icon} className="size-5 text-fg-muted" />
            <span className="text-sm font-medium">{site.title}</span>
          </div>
        ))}
      </StaggerReveal>
    </div>
  );
}

export function HoverLiftDemo() {
  return <CardDemo />;
}

export function EqualizerBarsDemo() {
  const [isPlaying, setIsPlaying] = useState(true);
  return (
    <div className="flex w-full max-w-sm items-center gap-4 rounded-card border border-line bg-surface p-4 shadow-rest">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-control bg-accent text-on-accent">
        <EqualizerBars isPlaying={isPlaying} label={isPlaying ? '正在播放' : '已暂停'} />
      </div>
      <div className="min-w-0 flex-1">
        <p className={TEXT_ROLE.cardTitle}>晚风</p>
        <p className={TEXT_ROLE.meta}>Mudio · 通勤歌单</p>
      </div>
      <IconButton label={isPlaying ? '暂停' : '播放'} tone="secondary" onClick={() => setIsPlaying(!isPlaying)}>
        <Icon name={isPlaying ? 'pause' : 'play'} />
      </IconButton>
    </div>
  );
}
