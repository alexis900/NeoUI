import { createRoot } from 'react-dom/client';
import { Catalog } from './Catalog.js';
import '../packages/tokens/src/tokens.css';
import '../packages/react/src/styles.css';

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root');
createRoot(container).render(<Catalog />);
