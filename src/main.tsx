import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Mark images that fail to load so CSS can swap in the themed placeholder.
document.addEventListener('error', (e) => {
  const t = e.target as HTMLElement;
  if (t instanceof HTMLImageElement) {
    t.classList.add('img-failed');
    t.parentElement?.classList.add('img-failed-wrap');
  }
}, true);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
