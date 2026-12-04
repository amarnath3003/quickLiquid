import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Navbar } from '../../../examples/react-navbar/src/Navbar';

function NavbarDemo() {
  const [strength, setStrength] = useState(20);

  return (
    <>
      <div className="blog-demo-stage"><Navbar refractionStrength={strength} /></div>
      <div className="blog-demo-controls">
        <label htmlFor="navbar-refraction">Refraction strength</label>
        <input
          id="navbar-refraction"
          type="range"
          min={0}
          max={50}
          value={strength}
          onChange={(event) => setStrength(event.currentTarget.valueAsNumber)}
        />
        <output htmlFor="navbar-refraction">{strength}</output>
      </div>
    </>
  );
}

export function renderNavbar(container: HTMLElement) {
  createRoot(container).render(<NavbarDemo />);
}
