# QuickLiquid quickstart

QuickLiquid is an MIT-licensed Liquid Glass UI library for React and vanilla JavaScript. The npm package is `quick-liquid`. The core engine has zero runtime dependencies, and the React entry point supports React 18 and newer.

## Install

```sh
npm install quick-liquid
```

## React

```tsx
import { LiquidGlass } from 'quick-liquid/react';

export function GlassToolbar() {
  return (
    <LiquidGlass config={{ material: 'thin', borderRadius: 20, refractionMode: 'auto' }}>
      <nav aria-label="Toolbar">
        <button type="button">Preview</button>
      </nav>
    </LiquidGlass>
  );
}
```

Place the toolbar over a photo, text, or a pattern to see the lens bend the backdrop. Adjust `refractionStrength` and `bezelWidth` to tune the rim. The [editable navbar example](https://stackblitz.com/github/amarnath3003/quickLiquid/tree/master/examples/react-navbar?file=src%2FNavbar.tsx) has a background and styles ready to use.

## Vanilla JavaScript

```js
import { LiquidGlassEngine } from 'quick-liquid';

const toolbar = document.querySelector('#glass-toolbar');
if (toolbar instanceof HTMLElement) {
  const glass = new LiquidGlassEngine(toolbar, { material: 'thin', borderRadius: 20 });
  // Call glass.destroy() when the enclosing view is removed.
}
```

Attach the engine after the element exists in the browser, and call `destroy()` when the view owning the element unmounts. Use `quick-liquid/core` when you only need the engine and optics API.

## Browser support

Chromium supports live SVG refraction of the page behind a glass surface. In Safari and Firefox, the live-backdrop path uses CSS frost, tint, and rim lighting. React's `opticalSource` prop can filter scenery explicitly supplied to the component. Use `refractionMode: 'css'` to preview the fallback, and check that text and keyboard focus remain visible over the scenes you ship.

## References

- [API documentation](https://quickliquid.vercel.app/docs/)
- [Interactive playground](https://quickliquid.vercel.app/playground/)
- [React navbar tutorial](https://quickliquid.vercel.app/blog/liquid-glass-navbar-react/index.md)
- [Browser support guide](https://quickliquid.vercel.app/blog/liquid-glass-browser-support/index.md)
- [QuickLiquid coding-agent skill](https://skills.sh/amarnath3003/quickliquid/quick-liquid)
