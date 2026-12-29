# Post Processing

## Implementation
Use EffectComposer with RenderPass and OutputPass for WebGL when needed. Add selective bloom, AO or DOF only with evidence. Avoid duplicate tone mapping or color conversion.

## Verification
Compare with effects disabled; inspect edges and exposure.

## Cost controls
Disable costly full-screen passes on mobile.
