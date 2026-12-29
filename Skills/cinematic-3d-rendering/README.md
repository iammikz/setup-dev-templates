# Cinematic 3D Rendering v1.0.0
Copy this entire directory into your Codex skills directory (for example ~/.agents/skills/ or a repository's .agents/skills/ where supported). Invoke explicitly with $cinematic-3d-rendering. ChatGPT skill import availability varies by host; the folder is portable source, not an installed skill.

## Examples

The original 23-file package contained standalone Three.js and React Three Fiber examples and a GLSL snippet. The installed ChatGPT export available here contains the technical guide and references, but source-code files could not be retrieved. This copy intentionally omits incomplete example projects. Restore the original example directories from the source ZIP before attempting their build or runtime checks.

## Verification checklist
- Build both examples and record output.
- Open each in a WebGL browser; inspect console, resize and interact.
- Compare Three.js baseline and enhanced at identical camera position.
- Measure frame times and test reduced motion and mobile.
- Record missing checks explicitly.

Dependency versions are proposed reproducible starting points, not a security audit. Verify current advisories before installing. No external assets, secrets, install hooks or network calls are embedded in the source.
