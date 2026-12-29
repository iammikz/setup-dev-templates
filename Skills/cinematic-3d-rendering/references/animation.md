# Animation

## Implementation
Use elapsed seconds and delta time rather than frame counts. Seed procedural variation; respect reduced motion. Clamp simulation delta after tab suspension.

## Verification
Compare motion at different refresh rates and after tab resume.

## Cost controls
Pause when hidden; avoid allocations in animation loops.
