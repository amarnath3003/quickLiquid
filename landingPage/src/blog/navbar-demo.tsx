import { createRoot } from 'react-dom/client';
import { Navbar } from '../../../examples/react-navbar/src/Navbar';

export function renderNavbar(container: HTMLElement) {
  createRoot(container).render(<Navbar />);
}
