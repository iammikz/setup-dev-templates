# Howard UXUI Design — Design Playbook

**Research closeout · December 26, 2026 (Asia/Manila)**  
**Purpose:** A reusable companion to the existing Howard UX/UI design skill for original, game-inspired web interfaces and visually immersive product experiences.

## 1. The design philosophy

**Make the interface feel like a place, not merely a decorated screen.** A game-inspired interface works best when the environment, visual storytelling, and actions reinforce one another. An inventory might feel like a bound journal; a résumé might feel like a map of named areas; a calendar might feel like a collection of small doors. The metaphor is the invitation to explore. The controls still need to work like an excellent conventional interface.

My recommended priority is **function → hierarchy → world → depth → ornament → motion**. Do not begin by adding ornate borders, characters, or animations. Start with the information and decision the user needs.

## 2. Repeatable design workflow

| Stage | What to do | Exit criterion |
|---|---|---|
| 1. Define the user task | List the real primary action, current state, secondary actions and way back. | Someone can understand the screen with ordinary text and no art. |
| 2. Choose a world | Specify its setting, one dominant material and a small reference vocabulary. | Every decorative choice feels related to the same world. |
| 3. Establish composition | Block out navigation, hero/preview, choices, stats, and action. Give one element the strongest contrast. | Reading order and task hierarchy remain clear in grayscale. |
| 4. Construct the visual system | Define surfaces, edges, palette, typography roles, shadows and reusable motifs. | A second screen can be produced from the same small component kit. |
| 5. Build the scene | Apply original artwork, depth, quiet negative space, and scene-specific ornament. | Artwork directs attention without hiding a label or control. |
| 6. Design states and motion | Specify initial, selected, expanded, success/error and return states as relevant. | Each transition explains a change; no motion is necessary to access information. |
| 7. Adapt and verify | Design narrow and desktop layouts, keyboard paths, real text, static alternatives and proof criteria. | Implementation passes the real-interface checks in section 6. |

Use this sequence for new designs, not as a claim that Howard performs these steps in exactly this order.

## 3. The visual system

### Composition and hierarchy
- Place the main character, object, or illustration in a clearly separated hero region. Give it a distinctive silhouette and enough quiet space around it.
- Keep selectable items in a predictable list or grid, the selected preview separate, and stats close to the thing they describe.
- Treat a named location (Biography Zone, Education, Work Experience) as a navigation metaphor. Pair it with direct labeled text links. Nobody should need to play a game to read a résumé.
- Align value, reward, price, or confirmation with the action it affects. Avoid false scarcity or misleading urgency.

### Color and material
- Choose a subdued base surface, a strong readable text color, and a distinctly treated primary action before selecting decorative accent colors.
- Use a common palette across a scene; visually distinct zones can have different accent colors while retaining a common material and typography system.
- Warm paper, wood, enamel, metal, or another chosen material can supply border and shadow cues. Don't stack unrelated materials.
- Use a quiet patch of color behind text if the art competes with it. Essential actions must remain identifiable without relying on hue alone.

### Typography
- Reserve expressive display letterforms for the focal title or emblem. Use plain, readable type for menus, descriptions, stats, form labels and buttons.
- Repeat one small geometric motif in the title and nearby decorative details rather than adding unrelated shapes.
- Avoid rasterizing important text. If decorative lettering must be artwork, retain a semantic accessible text equivalent. Check wraps and contrast on a narrow screen.

### Layered illustration and depth
- Build a simple scene from modular shapes, consistent perspective, lit and shaded faces, and one ground/contact-shadow plane before adding props.
- Use separate visual layers for background, structure, hero art, decorative trim and functional UI. Decorative layers must not intercept interaction or hide focus.
- Original repeated details (notebook rings, curtain trim, beams) can begin from a single shape with spacing and orientation controls.
- Simplify these details before shrinking essential controls on mobile. A flat illustration may provide all the perceived depth needed; a 3D engine is not automatically warranted.

### Interaction and motion
- Motion is a state cue, not a reason to move everything. A selected calendar door can reveal a readable panel without displacing the surrounding calendar.
- For each meaningful interaction, specify what changes, where focus goes, how the user returns, and the static alternative.
- Maintain direct routes to content and explicit labels. Decorative camera motion, parallax and particles should never delay an action.
- Respect reduced-motion preferences; static or short-fade alternatives should convey identical information.

## 4. Patterns to reuse

| Pattern | Suggested application | What stays conventional |
|---|---|---|
| Named world/zone navigation | Gamified portfolio or onboarding | Direct navigation, visible active state, standard keyboard access |
| Journal or inventory layout | Character selection, project collection | Filter/selection list, preview, readable stats, explicit actions |
| In-world invitation/letter | Event RSVP or quest introduction | Sender, recipient, context, one confirmation control |
| Repeated calendar/reveal tiles | Milestones, learning modules | Labeled tiles, readable content, dismissal/return path |
| Illustrated scene kit | Shop, character stage, landing-page hero | Clear target labels and action hierarchy independent of illustration |
| Ornamental edge/letterform | Mission card, chapter heading | Plain body text and controls, responsive simplified ornament |

## 5. Evidence and lessons

Each link is a public reference from the [Howard UXUI design Facebook page](https://www.facebook.com/profile.php?id=61550283443410). The review used visible posts, gallery stills, and sampled muted video frames. These are design observations, not reproductions of his artwork.

| Source | Observed evidence | Transferable lesson |
|---|---|---|
| [Bend your Text like a Pro!](https://www.facebook.com/reel/1868843447647311/) | Serif glyph shaping, flattened text base and stretch-brush approach; repeated diamond counters in ORACLE lettering. | One distinctive display motif; keep functional text ordinary. |
| [Advent calendar template](https://www.facebook.com/reel/1517056566906556/) | Angled canopy and 3D Transform interface; late pale scalloped reading panel around a note. | Let the theme suggest discovery, but provide a stable readable reveal surface. |
| [3D sushi bar in Figma](https://www.facebook.com/reel/1142315491922881/) | Front and three-quarter views; ~20s shaded pillar with rotation gizmo; ~30s repeated beams build the shop base. | Construct modular depth and consistent shading before decorating. |
| [Gamification résumé](https://www.facebook.com/reel/1724746115872095/) and [playful résumé](https://www.facebook.com/reel/4561995430613322/) | Warm isometric map, readable Biography/Education zones, character-associated progress and left navigation. | Create memorable named areas while preserving direct navigation and readable numeric state. These may be related concepts, not two independent projects. |
| [Illustrated journal and vector UI](https://www.facebook.com/reel/2319637862159906/) | Paper spread, binding rings and framed tiles; outline mode shows distinct choice, preview and stats regions. | Establish a repeatable material and layout hierarchy even without textures. |
| [Challenge brief](https://www.facebook.com/photo/?fbid=122366752058009448) | Howard's annotations on a reference identify story, hero, value, reward details and price. | Put the primary action in context and align the information needed to decide. |
| [Color theory](https://www.facebook.com/reel/1841745953530733/) | Warm quiet framing versus richer central art; light action panels and differently colored highlights. | Assign colors functional roles before choosing ornament. This is a posted comparison; ownership of individual interfaces is unverified. |
| [Petit Planet calendar](https://www.facebook.com/reel/1210436614742343/) | Repeated vector rings; visible Effect → 3D Transform; quiet date grid separate from ornate header. | Use one reusable decorative binding component and a dedicated reading layer. |
| [Invitation challenge brief](https://www.facebook.com/photo/?fbid=122368300838009448) | Annotations distinguish sender, recipient, context, CTA/reward and theme. | An in-world object can tell a story without hiding standard information. The illustrated game invitation is a reference. |
| [Tarot fonts](https://www.facebook.com/reel/1497554539172796/) | Cream display type over darkened illustration; simpler supporting type and action treatments. | Quiet the art behind titles; preserve distinct type roles. |
| [Wuwa curtain design](https://www.facebook.com/reel/1644302560346236/) | ~4s manual gold trim, ~15s simple shape and Scatter Brush, ~25s repeated trim following curved edge, ~36s framed mockup/reference. | Generate original edge motifs using reusable primitives, controlled spacing and orientation; keep labels separate. |

**Research boundaries:** Creator-posted tutorials demonstrate authoring decisions. Annotated third-party reference designs and community entries are not automatically Howard's own artwork. Camera movement, promotional transitions, and Figma manipulation are not proof of a shipped product's interaction. No ownership or reuse rights for game imagery, specific fonts, or other underlying assets were established. Original downstream artwork is recommended; no need to reproduce branded characters or exact layouts.

## 6. Done means proven: implementation QA

These are proposed acceptance criteria for future work, **not completed application tests**. Define the applicable ones before building.

- **Interaction:** exercise every labeled primary/secondary action and direct link on the actual interface; verify expected state and return path.
- **Keyboard:** use Tab and Shift+Tab, visible focus, and keyboard activation. For a reveal, check focus placement and restoration on dismissal.
- **Responsive:** take screenshots at desktop, 375 px and 320 px widths; also test enlarged text. No clipped controls, unintended horizontal scrolling or overlap.
- **Readability:** check foreground contrast, grayscale, title wrap and actual copy; ensure labels and selected states don't depend on color alone.
- **Ornament:** temporarily hide decoration; navigation and task completion must remain intact. Decorative overlays must not capture pointer events or add meaningless accessibility entries.
- **Reduced motion:** exercise the real state transitions with reduced motion enabled; the static path must expose identical information/actions.
- **Regression:** convert repeat problems into deterministic checks (lost focus, clipped action, broken link, overlapping decoration). When appropriate, have a fresh reviewer exercise the interface from these acceptance criteria, independent of the builder's explanation.

## 7. Research scope

- Initial visual study: December 12. Scheduled monitoring window: December 13–26, 2026.
- Newly surfaced items during the watch included the Petit Planet calendar (Dec 17 check), invitation challenge (Dec 18), Tarot fonts (Dec 19), and curtain/Scatter Brush (Dec 24). Dates represent first verification in the study, not necessarily exact publication time.
- Final check: Dec 26 at approximately 6:18 PM PHT. Leading Posts caption, ten leading Reels IDs and eight gallery photo IDs matched the Dec 25 sample. The curtain tutorial was still the latest visible item; no newer item was verified in the sampled sections.
- Enough evidence exists for this practical, skill-ready design guide. A fully interactive creator-made responsive site, keyboard behavior, and actual production animation remain unverified. This is not an exhaustive archive or a test of a built product.
- The scheduled research has ended. This playbook is a reference for the updated, manually invoked Howard UX/UI skill.

