QuickLiquid's quality controls the sampling density and maximum dimension of its displacement map. Start with the lowest tier that preserves the edge detail your surface needs at its actual size.

## Read the five quality tiers

| Tier | Requested density | Longest map edge before padding |
| --- | ---: | ---: |
| `low` | 0.5× | 128 px |
| `medium` | 0.8× | 384 px |
| `high` | 1× | 1,024 px |
| `ultra` | 2× | 2,048 px |
| `extreme` | 3× | 3,072 px |

The 0.2.0 engine takes the smaller of the requested density and the tier cap divided by the longest CSS dimension. A large panel can therefore have a lower effective density than the tier name suggests. `low` also skips RGB dispersion. `extreme` uses the RGB path when chromatic aberration is positive.

## Compare at the size you will ship

Start with `high` for one focal lens. Compare `medium` for repeated controls and move down to `low` when the single-channel edge is acceptable. Resist evaluating a tier from a magnified screenshot alone. Scroll normally, move the pointer, and check how the rim looks at the device's actual size.

If a quality change barely affects frame rendering, the moving backdrop or filter region can still be the dominant cost. Use a browser trace and the [benchmark workflow](/blog/liquid-glass-performance-benchmark/) to see where time goes. Use the **Render quality** menu in the [playground](/playground/) to compare the same material and scene between tiers.
