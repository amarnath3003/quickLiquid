import { LiquidGlass } from 'quick-liquid/react';
import './navbar.css';

const links = [
  { href: '/#components', label: 'Components' },
  { href: '/playground/', label: 'Playground' },
  { href: '/docs/', label: 'Docs' },
];

export function Navbar() {
  return (
    <LiquidGlass
      className="ql-navbar"
      config={{
        material: 'thin',
        appearance: 'dark',
        borderRadius: 22,
        bezelWidth: 18,
        refractionStrength: 20,
        chromaticAberration: 0.16,
        refractionMode: 'auto',
      }}
    >
      <nav aria-label="Example navigation">
        {links.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
      </nav>
    </LiquidGlass>
  );
}
