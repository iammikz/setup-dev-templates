# Pbr Materials

## Implementation
Use MeshStandardMaterial or MeshPhysicalMaterial. Base color and emissive maps use sRGB; normal, roughness, metalness and height maps are data textures. Match real-world texture scale. glTF is preferred for asset interchange.

## Verification
Inspect under neutral and directional lighting; check seams, roughness and texture color space.

## Cost controls
Reuse textures; consider KTX2 compression and mipmaps.
