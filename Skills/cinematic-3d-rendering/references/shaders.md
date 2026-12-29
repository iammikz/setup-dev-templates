# Shaders

## Implementation
GLSL is used by WebGL ShaderMaterial. WGSL/WebGPU paths need separate validation; prefer Three.js TSL where supported by the installed version. Keep coordinate spaces consistent and guard normalization.

## Verification
Check shader compilation on actual target renderer; inspect NaNs and precision artifacts.

## Cost controls
Avoid unbounded loops and expensive per-fragment noise.
