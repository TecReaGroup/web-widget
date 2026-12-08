import '../styles.css';
import { GalleryShell } from '../feature/gallery/gallery-shell';
import { ToastProvider } from '../shared/ui/toast';

export function App() {
  return (
    <ToastProvider>
      <GalleryShell />
    </ToastProvider>
  );
}
