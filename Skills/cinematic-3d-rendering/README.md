# Cinematic 3D Rendering v1.0.0
Copy this entire directory into your Codex skills directory (for example ~/.agents/skills/ or a repository's .agents/skills/ where supported). Invoke explicitly with $cinematic-3d-rendering. ChatGPT skill import availability varies by host; the folder is portable source, not an installed skill.

## Examples
Each example is a standalone Vite project. Review dependencies before installing. Run `npm install`, `npm run build`, then `npm run dev` from its folder. Stop the server after testing. The Three.js example toggles baseline/enhanced terrain, planar reflections and distance fog; orbit and resize are supported. The R3F example demonstrates instancing, shadows, fog and reduced-motion-aware camera animation. The GLSL file is an integration snippet, not a standalone shader program. No scanned assets are bundled; examples use procedural geometry and flat PBR colors. No real volumetric or SSS implementation is claimed.

## Verification checklist
- Build both examples and record output.
- Open each in a WebGL browser; inspect console, resize and interact.
- Compare Three.js baseline and enhanced at identical camera position.
- Measure frame times and test reduced motion and mobile.
- Record missing checks explicitly.

Dependency versions are proposed reproducible starting points, not a security audit. Verify current advisories before installing. No external assets, secrets, install hooks or network calls are embedded in the source.
