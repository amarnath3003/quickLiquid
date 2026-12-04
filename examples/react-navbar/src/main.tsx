import { createRoot } from 'react-dom/client';
import { Navbar } from './Navbar';

createRoot(document.getElementById('root')!).render(
  <main style={{
    display: 'grid', placeItems: 'center', minHeight: '100vh', padding: '1rem',
    background: 'repeating-linear-gradient(125deg, #213369 0 44px, #a9c7ff 44px 49px)',
  }}>
    <Navbar />
  </main>,
);
