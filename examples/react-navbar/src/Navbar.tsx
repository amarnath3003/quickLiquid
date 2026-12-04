import { LiquidGlass } from 'quick-liquid/react';
import './navbar.css';

const links = [
  { href: 'https://quickliquid.vercel.app/#components', label: 'Components' },
  { href: 'https://quickliquid.vercel.app/playground/', label: 'Playground' },
  { href: 'https://quickliquid.vercel.app/docs/', label: 'Docs' },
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
