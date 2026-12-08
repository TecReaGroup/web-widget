import { useId, useState, type FormEvent } from 'react';
import { Icon } from '../ui/icon';

// Blur, then a steep alpha curve: overlapping blurred edges fuse, so the two shapes melt into one while close.
const GOO_BLUR = 7;
const GOO_ALPHA_MATRIX = '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9';

type SubscribePhase = 'idle' | 'editing' | 'joined';

// The goo layer and the foreground share these so the input and button always sit exactly over their blobs.
const PILL_WIDTH_CLASS: Record<SubscribePhase, string> = { idle: 'w-44', editing: 'w-64', joined: 'w-36' };
// While idle or joined the circle hides under the pill's right end; editing pulls it out, stretching a goo bridge.
const CIRCLE_OFFSET_CLASS: Record<SubscribePhase, string> = { idle: '-ml-11', editing: 'ml-2', joined: '-ml-11' };
const SHAPE_MOTION_CLASS = 'transition-[width,margin] duration-[700ms] ease-out-expo';

interface GooeySubscribeProps {
  idleLabel: string;
  placeholder: string;
  joinedLabel: string;
  submitLabel: string;
  onJoin: (email: string) => void;
}

/** A pill call-to-action that melts into an email field plus a round submit button. */
export function GooeySubscribe({ idleLabel, placeholder, joinedLabel, submitLabel, onJoin }: GooeySubscribeProps) {
  const filterId = `goo-${useId().replace(/[^\w-]/g, '')}`;
  const [phase, setPhase] = useState<SubscribePhase>('idle');
  const [email, setEmail] = useState('');

  function join(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onJoin(email);
    setPhase('joined');
  }

  return (
    <div className="relative inline-flex h-11 items-center">
      <svg aria-hidden className="absolute size-0">
        <filter id={filterId}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={GOO_BLUR} result="blur" />
          <feColorMatrix in="blur" mode="matrix" values={GOO_ALPHA_MATRIX} result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>

      <div aria-hidden className="absolute inset-0 flex items-center" style={{ filter: `url(#${filterId})` }}>
        <div className={`h-11 shrink-0 rounded-full bg-accent ${SHAPE_MOTION_CLASS} ${PILL_WIDTH_CLASS[phase]}`} />
        <div className={`size-11 shrink-0 rounded-full bg-accent ${SHAPE_MOTION_CLASS} ${CIRCLE_OFFSET_CLASS[phase]}`} />
      </div>

      <form onSubmit={join} className="relative flex items-center text-sm font-medium text-on-accent">
        <div className={`flex h-11 shrink-0 items-center justify-center overflow-hidden ${SHAPE_MOTION_CLASS} ${PILL_WIDTH_CLASS[phase]}`}>
          {phase === 'idle' && (
            <button type="button" onClick={() => setPhase('editing')} className="size-full cursor-pointer rounded-full whitespace-nowrap">
              {idleLabel}
            </button>
          )}
          {phase === 'editing' && (
            <input
              type="email"
              required
              autoFocus
              value={email}
              placeholder={placeholder}
              aria-label={placeholder}
              onChange={event => setEmail(event.target.value)}
              onKeyDown={event => event.key === 'Escape' && setPhase('idle')}
              className="size-full animate-fade-in rounded-full bg-transparent px-5 placeholder:text-on-accent/55 focus:outline-none"
            />
          )}
          {phase === 'joined' && (
            <span className="flex animate-fade-in items-center gap-1.5 whitespace-nowrap">
              <Icon name="check" className="size-4" />
              {joinedLabel}
            </span>
          )}
        </div>
        <button
          type="submit"
          aria-label={submitLabel}
          title={submitLabel}
          tabIndex={phase === 'editing' ? 0 : -1}
          className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full ${SHAPE_MOTION_CLASS} ${CIRCLE_OFFSET_CLASS[phase]} ${phase === 'editing' ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <Icon name="arrowRight" className="size-4" />
        </button>
      </form>
    </div>
  );
}
