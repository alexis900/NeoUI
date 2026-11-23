import { createRoot } from 'react-dom/client';
import { Catalog } from './Catalog.js';
import '../packages/tokens/src/tokens.css';
import '../packages/react/src/styles.css';

// The catalog doubles as the subject of visual regression tests. Theme and
// density are read from the URL so a test can render each documented state
// without adding application state to the library.
const params = new URLSearchParams(window.location.search);

const theme = params.get('theme');
if (theme === 'light' || theme === 'dark') {
  document.documentElement.dataset.theme = theme;
}

const density = params.get('density');
if (density === 'comfortable' || density === 'compact') {
  document.documentElement.dataset.density = density;
}

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root');
createRoot(container).render(<Catalog />);
