# Performance

## Implementation
Profile CPU and GPU separately where supported. Track renderer.info draw calls and triangles; use frame-time median and p95 after warm-up. Set pixel ratio cap and quality tiers.

## Verification
Record device, viewport, renderer, scene and sampling duration; do not extrapolate desktop results to mobile.

## Cost controls
Lower DPR, shadow resolution, reflections and post-processing before removing core visual identity.
