# Vegetation

## Implementation
Use InstancedMesh for repeated foliage; vary scale and orientation with seeded randomness. Use alpha test for cutout foliage; animate wind in vertex shaders where practical.

## Verification
Inspect silhouette, cutout edges and shadow consistency.

## Cost controls
Reduce overdraw, instance count and distant detail.
