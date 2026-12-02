Glass inherits color and visual detail from whatever is behind it. Evaluate text and focus indicators at the brightest and darkest points of that backdrop, including points that appear only during scrolling or animation.

## Add a stable contrast layer

Choose a material for the surface, then give important labels and controls a sufficiently opaque color behind their foreground text. Measure their contrast against the weakest real background. Follow WCAG's 4.5:1 minimum for standard text and 3:1 for large text, with the usual criterion exceptions. Check focus outlines and the control boundary separately.

```css
.glass-action {
  color: #fff;
  background: #23283c;
  border-radius: 0.75rem;
}

.glass-action:focus-visible {
  outline: 2px solid #d4eeff;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .decorative-backdrop {
    animation: none;
  }
}
```

## Keep application-level behavior accessible

QuickLiquid's engine defaults `respectPreferences` to `true` and consults reduced-motion and reduced-transparency media queries. Its motion scheduler also listens for reduced motion. Give your own background animations the same consideration. For translucency-sensitive views, test the preference on a target system or use a stable solid treatment for content that must always be legible.

Run through the complete task with a keyboard. Links and buttons need visible focus, labels should make sense before an action is taken, and selected states should have an accessible representation. Rerun those checks with the CSS fallback forced. See [WCAG's minimum contrast explanation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [MDN's reduced-motion reference](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
