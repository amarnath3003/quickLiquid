import React from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import '@fontsource-variable/outfit';
import '@fontsource-variable/jetbrains-mono';
import DocsApp from './DocsApp';
import './site-shell.css';
import './docs.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DocsApp />
    <Analytics />
  </React.StrictMode>
);
