import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { SmoothScroll } from './components/animations/SmoothScroll';
import 'lenis/dist/lenis.css';
import './styles/globals.css';
import './styles/animations.css';
import './styles/editorial.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SmoothScroll>
      <App />
    </SmoothScroll>
  </StrictMode>
);
