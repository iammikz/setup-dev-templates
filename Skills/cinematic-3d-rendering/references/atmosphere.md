# Atmosphere

## Implementation
FogExp2 is distance fog, not volumetric lighting. True volumetric effects integrate density and lighting along view rays; use bounded ray marching or froxel approaches.

## Verification
Check depth separation and light shafts without crushing contrast.

## Cost controls
Use distance fog fallback; reduce ray steps and resolution.
