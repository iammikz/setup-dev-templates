---
name: manim
description: Use when a request calls for Manim Community Edition scenes or renders for equations, proofs, graphs, algorithms, or other animated explanations in Python.
---

# Manim Community Edition

## Build the scene

- In an existing project, match its Manim edition and version, renderer, scene structure, and output settings. The examples here use Manim Community Edition (`manim`). A project importing `manimlib` needs its own edition's API.
- Give each scene one idea. Establish the objects and labels first, then animate the change that explains their relationship. Keep colors and labels consistent across steps. Use `TransformMatchingTex` when matching terms matter and `Axes.c2p` to position markers in graph coordinates.
- Use `Text` for ordinary labels and `MathTex` for LaTeX notation when a local LaTeX toolchain is available. Lay out the scene for the requested aspect ratio and keep text and important motion clear of frame edges and any caption area.

This example uses plain text so it can render without LaTeX. Save it as `scene.py` in a project or output folder the user has authorized.

```python
from manim import Axes, BLUE, Create, Dot, FadeIn, Scene, Text, UP, YELLOW


class ParabolaPoint(Scene):
    def construct(self):
        axes = Axes(x_range=[-2, 2, 1], y_range=[0, 4, 1], x_length=6, y_length=4)
        curve = axes.plot(lambda x: x**2, x_range=[-2, 2], color=BLUE)
        point = Dot(axes.c2p(1, 1), color=YELLOW)
        label = Text("(1, 1)", font_size=28).next_to(point, UP)

        self.play(Create(axes))
        self.play(Create(curve), run_time=1.5)
        self.play(FadeIn(point), FadeIn(label))
        self.wait(1)
```

## Render and review locally

- Use the project's existing Manim environment and authorized output paths. Manim imports the scene as Python, so review unfamiliar scene code and its imports before rendering. If the code's trust is unresolved or a render dependency is missing, report the blocker and preserve any requested source deliverable. Install dependencies only when setup is within the user's requested scope.
- For a new scene, render the named class at low quality first. The example below writes into `media` under the current directory. For portrait or square output, use matching pixel and camera-frame proportions from the first preview. For example, `-r 540,960` sets a 9:16 pixel resolution. Use separate preview and final output locations when needed to keep both versions.

```text
manim render -ql --media_dir ./media scene.py ParabolaPoint
```

- Check the output path Manim reports. Inspect representative frames for clipping, label overlap, and legibility, and review the motion around transitions. For feedback at a specific time, inspect that moment before adjusting the scene. Verify the final file's dimensions, frame rate, and duration against the request and provide the requested source and media paths.
- When narration or captions are requested, time the animation against the actual local audio. For supplied narration, `Scene.add_sound` can place audio on the scene timeline. `Scene.add_subcaption` can generate an SRT sidecar. Check that captions stay within the video duration, that their cue times match the speech, and that the final audio and picture stay in sync. Caption times for separately rendered scenes are scene-relative and need offsets if combined into a single video.

[Manim quickstart](https://docs.manim.community/en/stable/tutorials/quickstart.html) · [Render options](https://docs.manim.community/en/stable/guides/configuration.html) · [Text and formulas](https://docs.manim.community/en/stable/guides/using_text.html) · [Scene audio and captions](https://docs.manim.community/en/stable/reference/manim.scene.scene.Scene.html)
