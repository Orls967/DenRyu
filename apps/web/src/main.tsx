import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles/tokens.css';
import { App } from './App';
import { assetUrl } from './assets/registry';

// Appended after the bundled KaTeX sheet so the self-hosted fonts and dark-lab colours win.
const katexTheme = document.createElement('link');
katexTheme.rel = 'stylesheet';
katexTheme.href = assetUrl('styles/katex-denryu-dark-lab.css');
document.head.append(katexTheme);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
