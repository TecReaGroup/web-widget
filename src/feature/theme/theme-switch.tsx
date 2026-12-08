import { useState } from 'react';
import { log } from '../../shared/lib/logger';
import { IconButton } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';

// NOTE: index.html reads the same key before first paint; keep the two in sync.
const THEME_STORAGE_KEY = 'mu-ui-theme';
const DARK_CLASS = 'dark';

/** Toggles the warm dark scheme on <html> and remembers the choice. */
export function ThemeSwitch() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains(DARK_CLASS));

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle(DARK_CLASS, nextIsDark);
    localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light');
    setIsDark(nextIsDark);
    log('info', 'Theme', 'Theme changed', { theme: nextIsDark ? 'dark' : 'light' });
  }

  const label = isDark ? 'Switch to light' : 'Switch to dark';
  return (
    <IconButton label={label} size="lg" onClick={toggleTheme}>
      <Icon name={isDark ? 'sun' : 'moon'} />
    </IconButton>
  );
}
