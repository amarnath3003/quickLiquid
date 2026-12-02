import { createRoot } from 'react-dom/client';
import { Navbar } from './Navbar';

export function renderNavbar(container: HTMLElement) {
  createRoot(container).render(<Navbar />);
}
