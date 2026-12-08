import { useState } from 'react';
import { IconButton } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';
import { useToast } from '../../shared/ui/toast';
import { useScrollbar } from '../../shared/ui/use-scrollbar';
import { log, serializeError } from '../../shared/lib/logger';
import { readLibrarySource } from './showcase-registry';

const FILE_TAB_CLASS = 'cursor-pointer rounded-tight px-2.5 py-1 font-mono text-xs text-fg-muted transition-colors hover:text-fg aria-selected:bg-surface aria-selected:text-fg aria-selected:shadow-rest';

/** Library source files of a showcase, one tab per file, with copy. */
export function CodeView({ sourcePaths }: { sourcePaths: readonly string[] }) {
  const [activePath, setActivePath] = useState(sourcePaths[0]);
  const showToast = useToast();
  const scrollbar = useScrollbar();
  const source = readLibrarySource(activePath);
  const lines = source.trimEnd().split('\n');

  async function copySource() {
    try {
      await navigator.clipboard.writeText(source);
      showToast(`Copied ${activePath}`);
    } catch (error) {
      log('warn', 'Gallery', 'Copy source failed', serializeError(error));
      showToast('Copy failed, please select the code manually');
    }
  }

  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface-sunken">
      <div className="flex items-center justify-between gap-3 border-b border-line px-2 py-1.5">
        <div role="tablist" aria-label="Source files" className="flex min-w-0 gap-1 overflow-x-auto">
          {sourcePaths.map(path => (
            <button key={path} type="button" role="tab" aria-selected={path === activePath} onClick={() => setActivePath(path)} className={FILE_TAB_CLASS}>
              {path.slice(path.lastIndexOf('/') + 1)}
            </button>
          ))}
        </div>
        <IconButton label="Copy code" size="sm" onClick={copySource}>
          <Icon name="copy" />
        </IconButton>
      </div>
      <pre {...scrollbar} className="scrollbar-subtle max-h-[36rem] overflow-auto py-4 font-mono text-[0.8125rem] leading-6">
        <code className="grid grid-cols-[auto_1fr]">
          {lines.map((line, index) => (
            <span key={index} className="contents">
              <span className="pr-4 pl-4 text-right text-fg-subtle select-none">{index + 1}</span>
              <span className="pr-6 text-fg">{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
