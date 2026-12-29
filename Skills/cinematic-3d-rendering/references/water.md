# Water

## Implementation
Use planar reflection for flat water, animated normal maps for ripples and Schlick Fresnel for angle-dependent reflectance. Use depth-aware absorption only when depth is available. Three.js Water addon is a practical starting point.

## Verification
Check reflection alignment, grazing angles, motion and resize.

## Cost controls
Lower reflection target resolution; disable reflection pass on low tier.
