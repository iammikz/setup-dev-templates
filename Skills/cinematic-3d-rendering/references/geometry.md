# Geometry

## Implementation
Use a sufficiently subdivided mesh for height displacement; sample a heightmap or deterministic noise. Recompute normals after CPU deformation. Normal maps change shading, not silhouette.

## Verification
Compare silhouette and grazing-angle shading; inspect bounds and collision mismatch.

## Cost controls
Reduce subdivisions with distance; avoid per-frame CPU deformation.
