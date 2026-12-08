# Three.js

> The one module that teaches Three.js, for the scene every new page carries (HOUSE.md D6): what the scene may show and how it behaves on a page, then the library itself as it stands at release 186 (`three@0.186.1`), with React Three Fiber 9.8 and drei 10.7 for React and gltf-transform 4.5 for preparing models. Whether a canvas runs at a given width and how large it is belongs to [Scroll and 3D](scroll-3d.md) and E7; GSAP, which moves the scene, is [Motion with GSAP](motion-gsap.md).

A rule marked *(critical)* is one whose breach breaks the page: a black or empty frame, a crash, memory that runs out, a scroll that stops working. Version notes name the release a change arrived in (r163 is `three@0.163`).

## Contents

- [Essentials](#essentials)
- [The page's scene](#the-pages-scene)
- [Versions and imports](#versions-and-imports)
- [Renderer, colour and the frame](#renderer-colour-and-the-frame)
- [Cameras](#cameras)
- [Geometry and many objects](#geometry-and-many-objects)
- [Materials](#materials)
- [Textures and colour space](#textures-and-colour-space)
- [Light, shadow and environment](#light-shadow-and-environment)
- [Loading models and environments](#loading-models-and-environments)
- [Shrinking models](#shrinking-models)
- [Animation clips](#animation-clips)
- [Shaders and TSL](#shaders-and-tsl)
- [Post-processing](#post-processing)
- [Picking and controls](#picking-and-controls)
- [Performance](#performance)
- [React Three Fiber and drei](#react-three-fiber-and-drei)
- [WebGPU and the WebGL fallback](#webgpu-and-the-webgl-fallback)
- [A plain page's scene, whole](#a-plain-pages-scene-whole)
- [Outdated code and its fix](#outdated-code-and-its-fix)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Every new page carries one scene** (D6): a `generate`, `variants` of a whole page, a `redesign`. An edit adds none, a clone only the one its inspiration has, and a brief can turn it off in words.
2. **It shows the subject's own thing.** A tech kind: the product's idea in 3D, built from its own material (its screens as planes in depth, its data, its structure) or a supplied model. A product: the supplied model, the photographs still leading; without one, the quiet scene. A service or a place: the quiet scene, one of D3's assets (the gradient or the ASCII piece) given depth. Never a knot, a blob, floating spheres, a particle galaxy or a globe without the customer's real places.
3. **It has a place of its own:** the pinned chapter, as its scrubbed effect, or the hero's visual column when made from the hero's Devault asset (D3). Never under body text, never beside a photograph.
4. **GSAP moves it.** A scrubbed timeline tweens the camera, a mesh, a clip's time or a uniform, and its `onUpdate` draws the frame (`invalidate()` under React Three Fiber). Motion never touches it.
5. **It draws on demand.** No loop of its own, so a still page spends no frames. A tech hero's scene may follow the pointer by a few degrees, drawing as the pointer moves.
6. **The still comes first:** its most telling frame, captured from the scene itself and saved as a file of the page, in the markup before any script. The canvas fades in over it after its first frame. The still is the whole picture under reduced motion, without WebGL, below `motion` 6, below 1024 beside the words, and under 768 unless measured on a phone.
7. **Loaded late.** Three.js and the scene's code arrive by a dynamic `import()` once the page has painted and the scene nears the screen, behind the same media query that shows it.
8. **Pinned.** `three@0.186.1` with add-ons from `three/addons/…` of the same release; in React, `@react-three/fiber` 9.8 and `@react-three/drei` 10.7. Release 186 ships no minified build, so a page is bundled.
9. **One renderer, one canvas,** made once: antialias set in the constructor, pixel ratio `Math.min(devicePixelRatio, 2)`, size from the container (`ResizeObserver`, `setSize(w, h, false)`).
10. **Colour is managed.** Output stays sRGB; colour textures are tagged `SRGBColorSpace` and data maps stay linear; tone mapping only for a lit scene; a custom shader includes the tone-mapping and colour-space chunks.
11. **Light, or it renders black.** A standard material needs an environment (PMREM from an HDR file or `RoomEnvironment`) or an ambient light and a key light; a basic material needs none.
12. **Make once, reuse, dispose.** Nothing made per frame; one material for meshes that look alike; `InstancedMesh` from about 50 alike. On leaving: geometry, materials, every texture, render targets, controls and the renderer.
13. **Models arrive small:** compressed with gltf-transform (meshopt or Draco, KTX2 or WebP textures), their decoders files of the page.
14. **Compile before showing:** `renderer.compileAsync(scene, camera)` before the first frame that counts, so the first scroll does not stall.
15. **The wheel scrolls the page.** Orbit controls only for a model the visitor turns, zoom off; no `ScrollControls`, since GSAP holds the scroll.
16. **Post-processing sparingly:** one or two full-screen passes at most, ending in `OutputPass`; none on a phone unless measured.
17. **WebGL by default.** `WebGPURenderer` (from `three/webgpu`) only for an effect WebGL cannot do.
18. **Current code only.** [Outdated code and its fix](#outdated-code-and-its-fix) lists what release 186 replaced: `Timer` for `Clock`, `HDRLoader` for `RGBELoader`, `colorSpace` for `encoding`, and the rest.
19. **Drawn with its own shader** (D8): at least one `ShaderMaterial` written for the page, from [Shaders](shaders.md).
20. **Told plainly.** A decorative canvas is `aria-hidden`; a model the visitor handles is `role="img"` with a label and a keyboard path. Anything modelled in code that stands for a real thing is a placeholder in the report.

## The page's scene

The rules every scene on a page keeps, before any of the library. [Scroll and 3D](scroll-3d.md) decides where a canvas may run and at what widths (E7); this section decides what the scene is.

**What it shows**

| Business kind | The scene | Examples of the idea |
|---|---|---|
| `software`, `gaming`, `hardware` | The product's idea in 3D, from its own material, or a supplied model | An editor's panes as planes that part in depth as the chapter scrolls; a pipeline's real stages as blocks a signal passes through; a game's key art layered for depth; the device's supplied model turning to the side a section talks about |
| `product` with a model | The supplied model, turned by the scroll to the views the sections name | A lamp turning to its switch as the chapter reaches "one touch" |
| `product` without one, `service`, `place` | The quiet scene: one of D3's assets, the gradient or the ASCII piece, as the material of a simple form | A gradient on a gently curved plane that flattens as the page scrolls; an ASCII piece on layers that part; a slow fold of the gradient across a band |

- **Built from what the subject is.** Its screens are its own screenshots or the page's own drawn interface; its data and structure come from the brief and the research note (D1). A model is supplied, or it is a placeholder.
- **Never generic:** no knot, blob, floating spheres, particle galaxy, wireframe globe, glass torus or default grey material ([Tells](tells.md), depth as craft).
- **One idea, one scene.** It does not change subject as the page scrolls; its steps are views of one thing.
- **The quiet scene uses the asset as its material,** not as a backdrop to another object, and that is the asset's placement (D3): the same file appears nowhere else on the page.

**Where it sits**

| Place | When | Notes |
|---|---|---|
| The pinned chapter | The default | It is the chapter's one scrubbed effect (X1): three screens at most, its steps the chapter's bands |
| The hero's visual column | A direction that makes the scene its first-screen idea, made from the hero's Devault asset (D3), which shares its screen with no other | Beside the words, 1024 and wider; it may follow the pointer by a few degrees on a tech kind; the pinned chapter then scrubs something else |
| A band of its own | A waitlist's look at the thing; a quiet scene between two sections | No words over it; the band's heading sits above it |

It never sits under body text, beside a photograph, inside a card, on the screen of another of D3's assets, or behind a form.

**How it moves**

- **By the scroll,** through one GSAP timeline scrubbed by ScrollTrigger (`ease: "none"`; `scrub: true` under ScrollSmoother, `scrub: 1` where the page scrolls natively). The timeline tweens plain numbers: the camera's position, a mesh's rotation, a clip's time, a material's uniform.
- **By the pointer,** only a tech hero's scene, a few degrees, smoothed by a lerp (`value += (target - value) * 0.08` per drawn frame), never on touch.
- **Never by itself.** No idle spin, drift or pulse; the animated gradient is the page's one loop (M12). A brief that asks for ambient motion gets a pause control past five seconds.
- **It draws only when something changed:** the timeline's `onUpdate`, a pointer move, a resize, a texture arriving.

**The still**

- **Captured from the scene,** never drawn separately: render the frame the scrub reaches when the section is centred (its most telling one) and save it as WebP at twice the frame's CSS size, a file of the page. In a browser, read the canvas with `toBlob()` in the same task as the render; in a headless browser, a screenshot of the canvas element does the same.
- **In the markup first,** as an `<img>` with its `width` and `height`, `alt=""` when the scene is decoration, a plain description when it shows a product. The canvas sits over it at `opacity: 0` and fades in over 300ms after its first frame; the still stays underneath.
- **It stays the picture** under reduced motion, without WebGL, when the renderer throws or loses its context, below `motion` 6, below 1024 where the scene sits beside the words, and under 768 unless the scene was measured holding 60 frames a second on a mid-range phone (E7). A data scene's still may be an SVG of the same data, its labels in HTML.

**Loading**

1. The page paints with the still. Nothing of Three.js is in the page's first script.
2. Behind the media query that shows the scene (`gsap.matchMedia()`, the width and `prefers-reduced-motion: no-preference`), an `IntersectionObserver` with a `rootMargin` of about half a screen waits for the scene's box.
3. Then a dynamic `import()` brings the scene module, which imports `three` and whatever add-ons it uses; the scene compiles (`compileAsync`), draws once and fades in.
4. On leaving (a route change, the media query no longer matching) everything is disposed of ([Performance](#performance)).

**Honest and accessible**

- **Everything the scene says is in the page's words.** A decorative canvas has `aria-hidden="true"`; one that shows a product model is `role="img"` with an `aria-label` that names it, and a model the visitor turns has a keyboard path or a set of still views.
- **Placeholders are declared.** A product, a device or a part modelled in code because no model was supplied is listed in the report as a stand-in; a quiet scene from a Devault asset is not, nor a drawing of the brief's own data.
- **Seen, or said not to be.** The scene is looked at moving, at 1440 and 768, and its still with WebGL off and with reduced motion on. Where the page is built without a GPU, the report says the scene was not seen moving.

## Versions and imports

| Package | Release | Imported as |
|---|---|---|
| `three` | 0.186.1 | `import * as THREE from "three"`; add-ons from `three/addons/<folder>/<File>.js` (for example `three/addons/loaders/GLTFLoader.js`); the WebGPU build from `three/webgpu`; TSL from `three/tsl` |
| `@react-three/fiber` | 9.8 (React 19) | `Canvas`, `useFrame`, `useThree`, `useLoader` |
| `@react-three/drei` | 10.7 | Helpers by name, each checked against [React Three Fiber and drei](#react-three-fiber-and-drei) |
| `@gltf-transform/cli` | 4.5 | A build tool, run once on a model; never shipped |
| `gsap` | 3.15 | The page's engine for the scroll (D5); [Motion with GSAP](motion-gsap.md) |

- **Pin exactly,** `three@0.186.1`, and keep every add-on on the same release: they import `three` and must find that one.
- **Bundle it.** Release 186 ships `build/three.module.js`, which imports `build/three.core.js` beside it, and no minified build: served as they are, the two weigh about 415 KB compressed. A bundler (Vite, or Next.js's) tree-shakes and minifies them into the scene's own lazily loaded chunk: measured on release 186, about 130 KB compressed for the core and the WebGL renderer, about 150 KB with the glTF loader, about 210 KB for the WebGPU build.
- **A page with no build step** copies `three.module.js`, `three.core.js` and the add-ons it needs into its own files and maps them in an import map (`"three": "/vendor/three/three.module.js"`, `"three/addons/": "/vendor/three/addons/"`; TSL also needs `"three/webgpu"`), served from the site, never from another host.
- **Decoders are files of the page.** Draco's (`examples/jsm/libs/draco/`), Basis for KTX2 (`examples/jsm/libs/basis/`) and meshopt's (`examples/jsm/libs/meshopt_decoder.module.js`) are copied from the same release and pointed at by path.

## Renderer, colour and the frame

These values are for three r186 (`three@0.186.1`). A scene on a page is one renderer, one canvas, one scene and one camera, made once as its section nears the screen and drawn only when something in it changes.

**The renderer**

| Rule | Value and reason |
|---|---|
| One renderer, made once (critical) | Make it when the scene mounts and keep it until the scene leaves. Each renderer owns a WebGL context; browsers keep about 8 to 16 and drop the oldest, phones first. Swap scenes, never renderers |
| WebGL 2, else the poster | `WebGLRenderer` needs WebGL 2 (since r163) and throws without it. Construct it inside `try`; on failure the poster stays |
| Refuse software rendering | `failIfMajorPerformanceCaveat: true` makes the constructor throw where the browser would draw on the CPU, which stutters and starves the main thread |
| Antialiasing is decided once | Only the constructor reads `antialias`. On for hard-edged subjects (products, geometry); off for full-frame shader grounds, which have no edges and would pay for multisampling on every pixel |
| Transparent over the page | `alpha: true` and no `scene.background`: the clear is transparent and the section's CSS ground shows through, so canvas and page cannot disagree |
| Leave the rest alone | `powerPreference: "default"` (`"high-performance"` can wake a laptop's second GPU for a decoration), `preserveDrawingBuffer: false`, and no `stencil` unless a technique needs it |
| Pixel ratio (critical) | The device's ratio capped at 2, then at the house limit of about 1.5 megapixels for the drawing buffer ([Performance](performance.md#canvas-webgl-and-shader-cost)); 1440 by 810 CSS pixels at ratio 2 is 4.7 megapixels. Recompute on every resize |
| Size from the box (critical) | The host's content box, never the window. `setSize(width, height, false)`: the `false` leaves CSS in charge (`display: block; width: 100%; height: 100%` in a host with its own height or `aspect-ratio`), so a resize cannot feed back into itself |
| A lost context | A phone short of memory can take it mid-visit: on `webglcontextlost`, show the poster again |

```ts
import * as THREE from "three";

const MAX_PIXELS = 1_500_000; // the house limit for one canvas

export function createRenderer(host: HTMLElement): THREE.WebGLRenderer | null {
  try {
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      failIfMajorPerformanceCaveat: true,
    });
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    host.append(renderer.domElement);
    return renderer;
  } catch {
    return null; // no WebGL 2, or only a software rasteriser: the poster stays
  }
}

export function fitRenderer(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number,
): void {
  if (width === 0 || height === 0) return;
  const withinBudget = Math.sqrt(MAX_PIXELS / (width * height));
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, withinBudget));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
```

**Colour**

Lighting is computed in linear sRGB and converted to sRGB for the screen. Both ends are right by default; the work is getting colours in correctly.

| Rule | Value and reason |
|---|---|
| Leave colour management on (critical) | `THREE.ColorManagement.enabled` is `true` and `renderer.outputColorSpace` is `THREE.SRGBColorSpace` by default. Switching either off mixes linear and sRGB values: washed-out or muddy colour |
| Tokens are sRGB | Hex numbers, `"#1f6feb"` and other CSS colour strings are read as sRGB and converted. Bare `setRGB(r, g, b)` numbers count as linear; pass `THREE.SRGBColorSpace` as a fourth argument for token values |
| Colour maps sRGB, data maps not | Base colour and emissive maps take `colorSpace = THREE.SRGBColorSpace`; normal, roughness, metalness and occlusion maps keep `THREE.NoColorSpace`. The glTF loader sets both; a hand-loaded colour map without it renders pale |
| The ground matches exactly | A `Color` background becomes the clear colour: converted for output, never tone mapped, so it equals the same token in CSS |
| Exact brand colour on an object | Materials are tone mapped by default. A flat element that must show its token (a logo plate, a screen) takes `MeshBasicMaterial` with `toneMapped: false` |

**Tone mapping and exposure**

`renderer.toneMapping` compresses lit values above 1 into the screen's range; the default is `THREE.NoToneMapping`. Choose by what the scene must protect.

| Choice | Use it for |
|---|---|
| `THREE.NoToneMapping` (default) | Flat, unlit or illustrative scenes whose colours must equal their tokens |
| `THREE.NeutralToneMapping` | Products and brand colours on lit surfaces: hue and saturation stay near the authored colour while highlights still roll off. Prefer it whenever a brand colour must survive the lighting |
| `THREE.AgXToneMapping` | Bright lights and hot highlights: a filmic curve that eases very bright colours towards white instead of clipping. A little flat at exposure 1 |
| `THREE.ACESFilmicToneMapping` | A contrasty, cinematic grade at exposure 1.0 under HDR lighting. Saturated colours shift hue as they brighten, so not where a brand colour must hold |

`renderer.toneMappingExposure` (default 1) sets overall brightness; trim it between about 0.8 and 1.3 before retuning every light. Tone mapping and the sRGB step happen when drawing to the canvas; under post-processing they move to the last pass.

```ts
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1;

// A flat plate that must show the token exactly, untouched by tone mapping
const plate = new THREE.MeshBasicMaterial({ color: "#0b5cff", toneMapped: false });
// Channel numbers copied from a token are sRGB, so say so
const accent = new THREE.Color().setRGB(0.04, 0.36, 1, THREE.SRGBColorSpace);
```

**Scene, objects and transforms**

| Rule | Value and reason |
|---|---|
| Axes and units | Right-handed, +Y up, +Z towards the viewer; an unrotated camera looks down −Z. One unit is one metre, as in glTF and the physical light units. Angles are radians (`THREE.MathUtils.degToRad`) |
| Transforms are local | Relative to the parent, which carries its children. `add()` keeps the child's local values, so it may jump; `attach()` keeps its place in the world |
| Turn about the centre | A model's origin is rarely its middle: wrap it in a `Group`, offset by its bounding-box centre, and animate the group (below) |
| Rotations that combine | `rotation` is Euler, applied X, Y, Z. For two axes at once or a blend between orientations, use `quaternion.slerp`; interpolated Euler angles can swing the long way round |
| Scenery that never moves | `matrixAutoUpdate = false` plus one `updateMatrix()`, so renders stop recomposing its matrix |
| Hiding is cheap | `visible = false` skips an object and its children and frees nothing. Disposing what will come back costs a new upload, and perhaps a compile |

```ts
import * as THREE from "three";

/** Call before the model joins the scene: the box is measured in world space. */
export function pivotAtCentre(model: THREE.Object3D): THREE.Group {
  const centre = new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3());
  model.position.sub(centre); // the model's middle now sits on the group's origin
  const pivot = new THREE.Group();
  pivot.add(model);
  return pivot; // rotate and move the pivot, not the model
}
```

**Maths a page uses**

| Need | Use |
|---|---|
| Smooth following | `THREE.MathUtils.damp(current, target, lambda, dt)`, the same motion at any frame rate. Lambda 2 to 6 matches the house lerp alpha of 0.03 to 0.1 at 60 frames a second and holds at 120, where a fixed alpha runs twice as fast |
| Scroll progress to a range | `MathUtils.clamp`, `inverseLerp` (a value to a 0 to 1 share), `mapLinear`, and `smoothstep` for an eased 0 to 1 |
| Pointer to the scene | Normalised device coordinates in one reused `THREE.Vector2`, from the canvas box ([Picking and controls](#picking-and-controls)) |
| Scene point to CSS pixels | `vector.project(camera)`, scaled to the canvas box: an HTML label that follows part of a model (below) |
| Fitting and centring | `THREE.Box3`: `setFromObject`, `getCenter`, `getSize`, `getBoundingSphere` |
| Paths and orientation | `THREE.CatmullRomCurve3` with `getPointAt(u, target)` for even speed; `Quaternion.slerp`; `THREE.Spherical` for a point on a sphere around the subject |

```ts
import * as THREE from "three";

const point = new THREE.Vector3(); // reused on every call

/** Pins an absolutely positioned label over an object. Call after render(). */
export function placeLabel(
  label: HTMLElement,
  target: THREE.Object3D,
  camera: THREE.Camera,
  width: number,
  height: number,
): void {
  target.getWorldPosition(point).project(camera); // x and y now run from -1 to 1
  const x = (point.x + 1) * 0.5 * width;
  const y = (1 - point.y) * 0.5 * height; // CSS y grows downwards
  label.style.transform = `translate(${x}px, ${y}px)`;
  label.hidden = point.z > 1; // behind the camera or past the far plane
}
```

**The frame loop**

**Drive frames with `setAnimationLoop`.** `renderer.setAnimationLoop(fn)` starts a loop in step with the display; `setAnimationLoop(null)` stops it. The same code serves XR and the WebGPU renderer. Never `setInterval` or `setTimeout`: they ignore the display and run on in a hidden tab.

**Take time from `THREE.Timer`.** Call `timer.update()` once at the top of each frame; `getDelta()` and `getElapsed()` then hold their values, in seconds, until the next update. `timer.connect(document)` gives a zero delta while the tab is hidden and resets on return, so the first frame back is not a jump. `THREE.Clock` is deprecated since r183. `timer.dispose()` removes its listener.

**Draw on demand (critical).** A marketing page's scene is still most of the time. It draws when scroll, the pointer, a tween, a resize or a finished load changes something, keeps drawing while a damped value settles, then stops; sixty identical frames a second waste battery and GPU time. Every change wakes the loop; waking resets the timer, so the first delta is one frame, not the time asleep; a frame in which nothing moved stops it.

```ts
import * as THREE from "three";

/** step(dt) advances the scene and returns true while anything is still moving. */
export function onDemand(renderer: THREE.WebGLRenderer, step: (dt: number) => boolean, draw: () => void) {
  const timer = new THREE.Timer();
  timer.connect(document); // a hidden tab gives a zero delta, not a jump
  let running = false;
  let allowed = true; // false while off screen or in a hidden tab
  let holds = 0; // tweens in flight
  const sleep = () => { running = false; renderer.setAnimationLoop(null); };
  const tick = () => {
    timer.update();
    const moving = step(Math.min(timer.getDelta(), 0.1)); // a stalled frame is not a leap
    draw();
    if (!moving && holds === 0) sleep();
  };
  const wake = () => {
    if (running || !allowed) return;
    running = true;
    timer.reset(); // the first delta is one frame, not the time asleep
    renderer.setAnimationLoop(tick);
  };
  const hold = () => {
    holds += 1;
    wake();
    return () => { holds = Math.max(0, holds - 1); }; // call when the tween completes
  };
  const setAllowed = (value: boolean) => {
    allowed = value;
    (value ? wake : sleep)(); // coming back draws one fresh frame
  };
  return { wake, hold, setAllowed, dispose: () => { sleep(); timer.dispose(); } };
}
```

With the renderer, scene, camera and a model from above, scroll drives a damped turn:

```ts
let target = 0;
let shown = 0;
const loop = onDemand(
  renderer,
  (dt) => {
    shown = THREE.MathUtils.damp(shown, target, 5, dt);
    model.rotation.y = shown;
    return Math.abs(target - shown) > 1e-4;
  },
  () => renderer.render(scene, camera),
);

export function setProgress(progress: number): void {
  target = progress * Math.PI; // progress runs from 0 to 1, from the page's scroll code
  loop.wake();
}
// A tween: const done = loop.hold(); then call done() from its completion callback
```

**Ambient motion is the exception.** A subject that turns by itself is a continuous loop: only where the brief asks, only on screen, never under reduced motion, and with a pause control past about five seconds ([Accessibility](accessibility.md)).

**Off screen, hidden and resized**

- **Pause off screen and in a hidden tab:** an `IntersectionObserver` on the host and a `visibilitychange` listener feed `setAllowed`. The canvas keeps its last frame while the loop sleeps, so the pause is invisible. Releasing the context once the scene is well away is a page-level rule ([Performance](performance.md#canvas-webgl-and-shader-cost)).
- **Resize with a `ResizeObserver` on the host,** which fires when the column changes, not just the window. Refit, then wake the loop: setting a canvas's size clears it.
- **A new screen, a new ratio.** Moving the window to a display with another pixel ratio resizes nothing; a `matchMedia` query on `` `(resolution: ${devicePixelRatio}dppx)` `` reports the `change`. Refit, then query again for the new ratio.
- **Reduced motion is read live,** from the media query's `change` event ([Scroll and 3D](scroll-3d.md)).

```ts
type Loop = { wake(): void; setAllowed(value: boolean): void };

export function watchHost(host: HTMLElement, fit: (width: number, height: number) => void, loop: Loop) {
  let inView = false;
  const update = () => loop.setAllowed(inView && document.visibilityState === "visible");
  const sizes = new ResizeObserver((entries) => {
    const box = entries[0]?.contentRect;
    if (!box) return;
    fit(box.width, box.height);
    loop.wake(); // the resize cleared the canvas
  });
  const seen = new IntersectionObserver((entries) => {
    inView = entries.some((entry) => entry.isIntersecting);
    update();
  });
  sizes.observe(host);
  seen.observe(host);
  document.addEventListener("visibilitychange", update);
  return () => {
    sizes.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
}
```

**Loading**

- **One `THREE.LoadingManager` for every loader in the scene.** Its `onLoad` runs when every file it was given has finished: the moment to compile and reveal (Performance, below).
- **`onLoad` runs after a failure too,** once everything has finished either way. Decide there between revealing and keeping the poster; `onError(url)` only marks the failure.
- **`onProgress(url, loaded, total)` can go backwards:** `total` grows as files name their own dependencies, such as a glTF file's textures. A page scene shows its poster, not a progress bar.

```ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export function loadModel(url: string): Promise<THREE.Group> {
  return new Promise((resolve, reject) => {
    const manager = new THREE.LoadingManager();
    let model: THREE.Group | undefined;
    let failed = false;
    manager.onError = () => { failed = true; };
    manager.onLoad = () => { // every file has finished, failures included
      if (model && !failed) resolve(model);
      else reject(new Error(`Could not load ${url}`));
    };
    new GLTFLoader(manager).load(url, (gltf) => { model = gltf.scene; }, undefined, () => { failed = true; });
  });
}
```

**Cleanup on unmount**

Three.js frees nothing on the GPU by itself, and a component that mounts twice (React does in development) leaks a context per mount unless cleanup is complete. In order:

1. Stop the loop (`setAnimationLoop(null)`) and dispose the timer.
2. Disconnect observers, remove every listener, kill the tweens and scroll triggers that drive the scene, and dispose controls and post-processing targets.
3. Walk the scene: every geometry, material, and texture a material holds (`material.dispose()` leaves its textures), plus textures in `ShaderMaterial` uniforms, `scene.environment`, a texture background, and each light's shadow map. An `InstancedMesh` or `BatchedMesh` removed while the renderer lives on also needs its own `dispose()`. Skip anything shared with a scene that stays; drawn again, it is silently uploaded again. `renderer.info.memory` should then be back at its baseline.
4. `renderer.dispose()`, then `renderer.forceContextLoss()` when the canvas is being discarded, which returns the context now rather than at the next garbage collection. Remove the canvas.

```ts
import * as THREE from "three";

function disposeMaterial(material: THREE.Material): void {
  Object.values(material)
    .filter((value): value is THREE.Texture => value instanceof THREE.Texture)
    .forEach((texture) => texture.dispose());            // material.dispose() leaves these
  if (material instanceof THREE.ShaderMaterial) {
    for (const uniform of Object.values(material.uniforms)) {
      if (uniform.value instanceof THREE.Texture) uniform.value.dispose();
    }
  }
  material.dispose();
}

export function disposeAll(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
      object.geometry.dispose();
      for (const material of [object.material].flat()) disposeMaterial(material);
    } else if (object instanceof THREE.Light) {
      object.dispose(); // frees its shadow map
    }
  });
  scene.environment?.dispose();
  if (scene.background instanceof THREE.Texture) scene.background.dispose();
  renderer.dispose();
  renderer.forceContextLoss(); // the canvas is being discarded: return its context now
  renderer.domElement.remove();
}
```

**Under WebGPU**

`import * as THREE from "three/webgpu"`, `new THREE.WebGPURenderer({ antialias: true })`, then `await renderer.init()` before any other call: `render()` and `initTexture()` throw until it resolves (`renderAsync()` is deprecated since r181). Its canvas is transparent by default, and it falls back to WebGL 2 by itself. Everything else here applies unchanged.

## Cameras

Two cameras cover a page: `THREE.PerspectiveCamera` for nearly everything, `THREE.OrthographicCamera` for flat, diagram-like scenes. Make one camera per scene, once, and change its properties after that; never a new camera per resize.

**Which camera**

| Rule | Value and reason |
|---|---|
| Perspective by default | Things shrink with distance and parallax shows depth: products, rooms, objects, anything meant to feel physical |
| Orthographic for flat scenes | Isometric illustrations, exploded diagrams, stacked layers, scenes aligned to a grid. Parallel lines stay parallel and size does not change with depth, so the picture reads like a drawing |
| Orthographic to match the DOM | With the frustum set to the canvas's CSS size (left −width/2, right width/2, top height/2, bottom −height/2), one unit is one CSS pixel, so planes in the scene line up with the layout around them |
| Orthographic size comes from `zoom` | Distance does not change size in an orthographic view, so moving the camera closer only changes what is clipped. Scale the view with `zoom` (then `updateProjectionMatrix()`) and keep the camera far enough back that `near` never cuts the subject |

**Field of view**

| Rule | Value and reason |
|---|---|
| `fov` is vertical, in degrees | The horizontal angle follows the aspect, so a narrow, portrait frame sees much less width than a wide one. Fit the subject on both axes (below) |
| 45 to 75 degrees | 60 to 75 for a general interactive scene (75 is the house default); 45 to 55 for product close-ups, which flatters a product the way a longer lens does. Below 45 the image flattens like a telephoto; above 90 the edges stretch. Never above 90 or below 30 without a reason |
| Apply changes | `camera.updateProjectionMatrix()` after changing `fov`, `aspect`, `near`, `far`, `zoom` or a view offset. Without it the change does nothing |
| Moving in is not zooming | Moving the camera closer changes the perspective and shows parallax; narrowing `fov` or raising `zoom` only magnifies. A scroll "push in" moves the camera |
| A lens in millimetres | `camera.setFocalLength(50)` sets `fov` from a focal length on 35 mm film (`filmGauge` is 35). Use it to match the lens of a product photograph that sits beside the scene, so the two read as one shoot |

**Near and far**

| Rule | Value and reason |
|---|---|
| Keep the ratio small | Depth precision is spread between the two planes and crowded towards `near`. Set `near` as large as the scene allows and `far` just past the farthest thing. A far-to-near ratio around 1,000 is plenty for a product scene; at 1,000,000, close surfaces flicker through each other (z-fighting) |
| Typical values | A subject one to three units across, seen from a few units away: `near` 0.1, `far` 50 to 100. The framing helper below derives both from the subject |
| Huge ranges | `logarithmicDepthBuffer: true` (a renderer option) fixes precision but turns off the early depth test and costs fill rate; `reversedDepthBuffer: true` is cheaper and needs `EXT_clip_control`. A page scene almost never needs either |

**Placing and aiming**

- **Place the camera before the first render.** The default sits at the origin, which is often inside or behind the subject.
- **`camera.lookAt(target)` aims once.** After every move, aim again; it does not track by itself.
- **Set `camera.up` before `lookAt`** for a camera looking straight down: aimed along its own up vector, `lookAt` has no sideways reference and the view can flip.
- **Controls own the aim.** While orbit controls are active, aim through their `target`, never with `lookAt`; the controls overwrite it on their next update.
- **Frame from the bounding sphere,** on both axes, and refit on every resize: a narrower frame needs the camera further back. The sphere around a `Box3` reaches the box's corners, so a round subject sits a little small; bring the margin towards 1 for those.
- **Know the frame in world units.** `camera.getViewSize(distance, new THREE.Vector2())` returns the visible width and height at that distance: size a backdrop plane to fill the frame exactly, or place an object level with an HTML column. Recompute it after any change of `fov`, `aspect` or `zoom`.

```ts
import * as THREE from "three";

const box = new THREE.Box3();
const sphere = new THREE.Sphere();
const viewFrom = new THREE.Vector3(0, 0.3, 1).normalize(); // slightly above, from the front

/** Fits the subject inside the tighter of the two angles, with a margin. Call on every resize. */
export function frameSubject(camera: THREE.PerspectiveCamera, subject: THREE.Object3D, margin = 1.2): void {
  box.setFromObject(subject).getBoundingSphere(sphere);
  const vertical = THREE.MathUtils.degToRad(camera.fov);
  const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * camera.aspect);
  const distance = (sphere.radius * margin) / Math.sin(Math.min(vertical, horizontal) / 2);
  camera.position.copy(sphere.center).addScaledVector(viewFrom, distance);
  camera.near = distance / 100;
  camera.far = distance * 10;
  camera.lookAt(sphere.center);
  camera.updateProjectionMatrix();
}
```

**Off-centre subjects.** In a split hero the canvas often spans the full width while the subject belongs in one column. Moving the camera sideways would show the subject from an angle; shifting the projection keeps the same view and moves it across the frame. `setViewOffset` treats the canvas as a window onto a larger view; offsetting that window to the left puts the subject to the right. Keep enough framing margin for the shift, call it again on every resize, and `clearViewOffset()` where the layout stacks.

```ts
import * as THREE from "three";

/** Moves the subject's centre right by `shift` of the frame's width (negative: left). */
export function shiftSubject(camera: THREE.PerspectiveCamera, width: number, height: number, shift: number): void {
  camera.setViewOffset(width, height, -shift * width, 0, width, height); // also updates the projection
}
```

**Resize.** A perspective camera takes its `aspect` from the same box as `setSize` (Renderer, above), never from the window, then `updateProjectionMatrix()` and, where the framing depends on width, `frameSubject` again. An orthographic frustum is in world units: hold its height fixed and derive the width from the aspect, or the scene stretches.

```ts
import * as THREE from "three";

const VIEW_HEIGHT = 6; // world units from the bottom of the frame to the top

export const flatCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
flatCamera.position.set(10, 10, 10); // an isometric-style view from above one corner
flatCamera.lookAt(0, 0, 0);

export function fitFlatCamera(width: number, height: number): void {
  const half = VIEW_HEIGHT / 2;
  const aspect = width / height;
  flatCamera.left = -half * aspect;
  flatCamera.right = half * aspect;
  flatCamera.top = half;
  flatCamera.bottom = -half;
  flatCamera.updateProjectionMatrix();
}
```

**A scripted path or orbit controls**

| Fits | When and why |
|---|---|
| A scripted path | A reveal or a story whose framing must hold: the camera moves along a curve driven by scroll progress, aimed at a target that can move along its own curve. Every visitor sees the composed frames. Under reduced motion it shows the final framing, or the poster, with no travel |
| Orbit controls | A product the visitor explores: turn it, look underneath. Needs a visible affordance, limits on distance and angle, damping, and a keyboard path or a set of still views. On a page that scrolls, wheel zoom is off, or the wheel stops scrolling the page |
| A pointer lean | A few degrees of camera offset towards the pointer, damped; desktop only. An effect, not a control, and it counts as the page's one pointer effect ([Scroll and 3D](scroll-3d.md)) |
| One at a time | A path and controls fighting over the camera produce jumps. If a story ends in free exploration, enable the controls at the end of the path, starting from the camera's position and aim at that moment |

```ts
import * as THREE from "three";

const path = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 1.2, 6),
  new THREE.Vector3(3.5, 1.8, 2.5),
  new THREE.Vector3(0.5, 2.6, -3),
]);
const aim = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.8, 0), new THREE.Vector3(0, 1.2, -1)]);
const place = new THREE.Vector3();
const focus = new THREE.Vector3();
let shown = 0;

/** progress runs 0 to 1 from scroll; returns true while the camera is still catching up. */
export function followPath(camera: THREE.PerspectiveCamera, progress: number, dt: number): boolean {
  shown = THREE.MathUtils.damp(shown, progress, 6, dt);
  camera.position.copy(path.getPointAt(shown, place));
  camera.lookAt(aim.getPointAt(shown, focus));
  return Math.abs(progress - shown) > 1e-4;
}
```

`followPath` is a `step` for the on-demand loop above: scroll wakes the loop, and the loop sleeps once the camera has caught up. Where the page runs GSAP, a timeline scrubbed by ScrollTrigger supplies the progress ([GSAP with Three.js](motion-gsap.md#gsap-with-threejs)).

## Geometry and many objects

**A geometry is the shape; a mesh is a geometry with a material, placed in the scene.** Every built-in shape is a `BufferGeometry`, and any number of meshes can share one. Shapes are built once, before the first frame; everything that moves afterwards moves through object transforms, instance matrices or attribute writes in place.

**Built-in shapes**

Arguments are positional, in this order; trailing ones may be left out.

| Shape | Arguments, in order, and where it fits |
|---|---|
| `BoxGeometry` | width, height, depth, then segments per axis. Blocks, tiles |
| `RoundedBoxGeometry` (`three/addons/geometries/RoundedBoxGeometry.js`) | width, height, depth, segments (2), radius (0.1). Cards and device bodies: soft edges read as a product, sharp ones as a placeholder |
| `SphereGeometry` | radius, widthSegments (32), heightSegments (16), phiStart, phiLength, thetaStart, thetaLength. Partial sweeps give domes |
| `CapsuleGeometry` | radius, height, capSegments (4), radialSegments (8), heightSegments (1). `height` is the straight middle; the whole capsule is `height + 2 × radius` long |
| `CylinderGeometry` / `ConeGeometry` | radiusTop, radiusBottom, height, radialSegments (32), heightSegments, openEnded, thetaStart, thetaLength; the cone takes one radius |
| `TorusGeometry` / `TorusKnotGeometry` | radius, tube, radialSegments (12), tubularSegments (48), arc… / radius, tube, tubularSegments (64), radialSegments (8), p, q. A knot needs 128 or more tubular segments to look smooth |
| `PlaneGeometry`, `CircleGeometry`, `RingGeometry` | width, height, widthSegments, heightSegments; radius, segments; innerRadius, outerRadius, thetaSegments. Pictures, grounds, halos |
| `IcosahedronGeometry` and the other solids | radius, detail. Detail 0 is faceted (a low-poly gem); 4 or more is a blob to displace in a shader |
| `LatheGeometry` | `Vector2` profile points, segments (12). Bottles, vases |
| `ExtrudeGeometry` | a `Shape` and `{ depth, bevelEnabled, bevelSize, bevelSegments, curveSegments }`. Logo marks pushed into 3D |
| `TubeGeometry` | a 3D curve, tubularSegments (64), radius, radialSegments (8), closed. Cables, paths |
| `TextGeometry` (`three/addons/geometries/TextGeometry.js`) | text and options with a loaded font; extrusion is `depth`. `geometry.center()` afterwards |

**Segment budgets**

| Rule | Value and reason |
|---|---|
| Hero objects | 32 to 64 segments around a curve; raise them until the silhouette stops showing corners at the drawn size, then stop. A 64 × 32 sphere is 2,145 vertices, easy for any phone |
| Background objects | 8 to 16 segments; nobody sees their outlines up close |
| Particle stand-ins | 6 to 8 segments, or no mesh at all (see Points below) |
| Flat things stay flat | A picture plane needs 1 × 1. Only a plane bent in a vertex shader needs a grid: 128 × 128 on desktop, half on a phone |

**Custom geometry**

| Rule | Value and reason |
|---|---|
| Typed arrays | `position` (3 floats a vertex), `normal` (3), `uv` (2), optionally `color` (3 or 4), each a `BufferAttribute` over a `Float32Array`. Byte colours need the third argument `true` (normalised), or they arrive as 0 to 255 |
| Index | Lets triangles share vertices. `setIndex(plainArray)` picks 16-bit or 32-bit storage itself |
| Winding | Counter-clockwise seen from the front; clockwise faces vanish under the default `FrontSide` |
| Normals | `computeVertexNormals()` after building. Shared vertices shade smoothly, split ones give hard edges; `toCreasedNormals(geometry, angle)` (BufferGeometryUtils) hardens only edges sharper than the angle |
| Bounding volumes (critical) | Culling and raycasting read `boundingSphere`, computed once on first use. After moving vertices, `computeBoundingSphere()`, or whatever drifts past the old bounds blinks out at the screen's edge |
| Changing data in place (critical) | Write into the existing array, then the attribute's `needsUpdate = true`; `setUsage(THREE.DynamicDrawUsage)` before the first render for a buffer rewritten every frame. Buffers cannot grow: allocate the most you need and draw part with `setDrawRange(start, count)` |
| Never create geometry in the loop (critical) | A new geometry per frame allocates GPU memory per frame and runs out in seconds. Build once, mutate in place |

```ts
import * as THREE from "three";

// A wavy strip, two vertices per step, for a ribbon of light or a path.
export function ribbon(steps = 64, width = 0.4): THREE.BufferGeometry {
  const positions = new Float32Array((steps + 1) * 6);
  const uvs = new Float32Array((steps + 1) * 4);
  const index: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = (t - 0.5) * 8;
    const y = Math.sin(t * Math.PI * 2) * 0.6;
    positions.set([x, y - width / 2, 0, x, y + width / 2, 0], i * 6);
    uvs.set([t, 0, t, 1], i * 4);
    const a = i * 2;
    if (i < steps) index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}
```

**Edges, points and lines**

| Rule | Value and reason |
|---|---|
| Line art | `new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 20), lineMaterial)` draws only creases sharper than the angle in degrees: the blueprint look. `WireframeGeometry` draws every triangle, diagonals included |
| Lines | `Line` (a path), `LineLoop` (closed), `LineSegments` (pairs), positions from `setFromPoints(vectors)`. They are 1px wide whatever `linewidth` says; thick lines are `Line2`, `LineGeometry` and `LineMaterial` from `three/addons/lines/` |
| Particles | `Points` over one `BufferGeometry`, never a mesh each. Start at 1,000 to 3,000; beyond 50,000 a mid-range phone drops frames. Under perspective a point spans `size × (canvas height / 2) / depth` CSS pixels |
| Round points | `PointsMaterial` draws squares: give it a soft-dot `map` (a `CanvasTexture`), `transparent: true`, `depthWrite: false` |

**Many objects**

| Rule | Value and reason |
|---|---|
| `InstancedMesh` from about 50 identical objects | One draw call for every copy of one geometry and one material. `new THREE.InstancedMesh(geometry, material, count)` |
| Per-instance transform and colour | `setMatrixAt(i, matrix)` and `setColorAt(i, color)`, with one scratch `Object3D` or `Matrix4` reused, never allocated in the loop. Instance colour multiplies the material colour, so keep that white. Set colours before the first render: the first `setColorAt` afterwards recompiles the material |
| Flag the upload (critical) | After a batch of writes, `instanceMatrix.needsUpdate = true` (and `instanceColor.needsUpdate`), or nothing moves |
| Instance bounds (critical) | The instanced bounding sphere is computed once, from the matrices at that moment. After moving instances, `computeBoundingSphere()`; for a field always in view, `frustumCulled = false` |
| Count and picking | Lower `mesh.count` to draw only the first n, never more than allocated. A raycast hit carries `instanceId` |
| Custom per-instance data | `InstancedBufferGeometry` with `InstancedBufferAttribute`s, read in a custom shader ([Shaders and TSL](#shaders-and-tsl)). Set `instanceCount` after `copy()`, which overwrites it |
| Different shapes, one material | `BatchedMesh(maxInstances, maxVertices, maxIndices, material)`: `addGeometry` returns a geometry id, `addInstance(geometryId)` an instance id, and a geometry draws only through instances. Added geometries need the same attributes and indexed state. WebGL draws them in one multi-draw call where supported, culling and sorting per instance |
| Static clutter | `mergeGeometries(list, useGroups)` from `three/addons/utils/BufferGeometryUtils.js` bakes parts that never move apart into one geometry; mismatched attributes return `null`. `mergeVertices` welds duplicates |

```ts
import * as THREE from "three";

// A wall of tiles rippling as one: 400 objects, one draw call.
export function tileWall(scene: THREE.Scene, columns = 20, rows = 20) {
  const count = columns * rows;
  const tiles = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.9, 0.9, 0.2),
    new THREE.MeshStandardMaterial({ roughness: 0.5 }),
    count,
  );
  tiles.instanceMatrix.setUsage(THREE.DynamicDrawUsage); // rewritten every frame
  tiles.frustumCulled = false;                           // always in view; bounds would go stale
  const tint = new THREE.Color();
  for (let i = 0; i < count; i++) tiles.setColorAt(i, tint.setHSL(0.58 + (i % columns) * 0.004, 0.5, 0.6));
  scene.add(tiles);

  const place = new THREE.Object3D();
  return function tick(seconds: number): void {
    for (let i = 0; i < count; i++) {
      const x = (i % columns) - columns / 2;
      const y = Math.floor(i / columns) - rows / 2;
      place.position.set(x, y, Math.sin(seconds * 2 + x * 0.4 + y * 0.3) * 0.5);
      place.updateMatrix();
      tiles.setMatrixAt(i, place.matrix);
    }
    tiles.instanceMatrix.needsUpdate = true;
  };
}
```

**Transforming and morphing**

| Rule | Value and reason |
|---|---|
| Bake once, animate objects | `translate`, `rotateX`, `scale`, `center` and `applyMatrix4` on a geometry rewrite every vertex: use them at build time, never per frame, and clone a shared geometry first. To normalise a model, `center()`, then scale by one over the largest side of its bounding box |
| A pivot without touching vertices | Parent the mesh to a `Group` at the pivot, or set `mesh.pivot` (a `Vector3` in the object's own space, r186) |
| Morph targets | `geometry.morphAttributes.position = [target]`, then `mesh.morphTargetInfluences[0]` from 0 to 1: a shape change scrubbed by scroll. Make the mesh after assigning targets, or call `mesh.updateMorphTargets()`. Loaded models name theirs in `morphTargetDictionary` |

**Disposal (critical).** `geometry.dispose()` frees the GPU buffers; a mesh still using it uploads it again, so free a shared geometry only when its last user goes. An `InstancedMesh` or `BatchedMesh` also needs its own `dispose()` for the instance data it holds. For a subtree, collect everything into a set first so shared items are freed once.

```ts
import * as THREE from "three";

export function disposeTree(root: THREE.Object3D): void {
  const owned = new Set<{ dispose(): void }>();
  root.traverse((node) => {
    if (node instanceof THREE.InstancedMesh || node instanceof THREE.BatchedMesh) owned.add(node);
    if (node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.Line) {
      owned.add(node.geometry);
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      for (const material of materials) {
        owned.add(material);
        Object.values(material).forEach((value) => { if (value instanceof THREE.Texture) owned.add(value); });
      }
    }
  });
  root.removeFromParent();
  for (const item of owned) item.dispose();
}
```

A `ShaderMaterial` keeps its textures inside `uniforms`, which this walk does not reach; dispose those by hand.

**Under WebGPU.** The geometry classes, `InstancedMesh` and `BatchedMesh` keep the same API. On the WebGPU backend `size` is ignored and every point is a single pixel (large points become an instanced `Sprite` with a `PointsNodeMaterial`), refuses `LineLoop` with an error (repeat the first point on a `Line` instead), and issues one draw per `BatchedMesh` instance inside a single pipeline. Custom per-instance data is a TSL node, `instancedBufferAttribute(attribute)`, not a GLSL declaration.

## Materials

**A material decides how a surface answers light.** The cheapest one that looks right is the right one: a flat illustration needs no physics, and a glass hero earns its cost only when it is the subject. One material instance serves every mesh that looks the same.

**The types**

| Material | Light | Where it fits |
|---|---|---|
| `MeshBasicMaterial` | None | Flat colour, pictures and video on planes, overlays, line-art fills. The cheapest; with `toneMapped: false` it shows a colour exactly as specified |
| `MeshLambertMaterial` | Diffuse | Matte surfaces in quantity: clay, paper, a crowd of instances on a phone |
| `MeshPhongMaterial` | Diffuse and a highlight | Glossy plastic at low cost; `shininess` (30 by default) sharpens the highlight |
| `MeshStandardMaterial` | Physically based | The default for physical objects. Reads `roughness`, `metalness` and the scene environment |
| `MeshPhysicalMaterial` | Physically based, layered | Glass, clearcoat, sheen, iridescence, anisotropy, dispersion. The costliest: the hero only |
| `MeshToonMaterial` | Stepped | Cel shading. A small `gradientMap` with `NearestFilter` sets the number of bands |
| `MeshMatcapMaterial` | Baked in the image | A lit look from one `matcap` texture with no lights at all. Very cheap, but the lighting turns with the camera |
| `MeshNormalMaterial` | None | Normals as colour: debugging, or a quick colourful placeholder |
| `MeshDepthMaterial` | None | Depth as grey, for depth passes |
| `ShadowMaterial` | Shadows only | Transparent everywhere except where shadows fall: a product resting on the page's own background. `opacity` sets the shadow's darkness |
| `PointsMaterial` / `LineBasicMaterial` / `LineDashedMaterial` | None | Particles and lines. Dashes need `line.computeLineDistances()` or they draw solid |

**The physically based parameters**

| Rule | Value and reason |
|---|---|
| Lit materials need light (critical) | Standard, Physical, Phong, Lambert and Toon render black without lights or an environment |
| A metal needs something to reflect (critical) | `metalness: 1` under lights alone is black between highlights. Give the scene an environment: `scene.environment` from an HDR file, or `RoomEnvironment` through `PMREMGenerator` when there is no file |
| `metalness` is a switch | 0 for plastics, paint, stone, wood; 1 for bare metal. Values between read as dirt. With a `metalnessMap`, keep the number at 1: the two multiply |
| `roughness` carries the finish | Defaults to 1. 0.05 to 0.2 polished, 0.3 to 0.5 satin plastic, 0.7 and up matte. Multiplied by a `roughnessMap` |
| `emissive` and `emissiveIntensity` | Self-lit colour that ignores lights; with a bloom pass, values above 1 glow |
| Environment strength | `scene.environmentIntensity` dims the whole scene's image lighting; `material.envMapIntensity` scales only a material's own `envMap` |
| Brand colours | Hex and CSS strings are read as sRGB and converted for you. They match the page exactly only on an unlit material with `toneMapped: false` |

| Rule | Value and reason |
|---|---|
| Clear glass | `MeshPhysicalMaterial` with `transmission: 1`, `roughness` 0 to 0.1, `thickness` 0.5 to 2, `ior: 1.5`, `metalness: 0`. Frosted: `roughness` 0.3 to 0.5. Tinted: `attenuationColor` with an `attenuationDistance` in scene units |
| Glass sees only the scene | Transmission refracts opaque objects and the scene background, not other transmissive objects and not the HTML behind a transparent canvas, which shows through unbent. Put the picture to be refracted into the scene |
| Transmission cost | Each frame redraws the opaque scene into a texture for the glass to sample. `renderer.transmissionResolutionScale = 0.5` draws it at half resolution on phones |
| Lacquer and car paint | `clearcoat: 1`, `clearcoatRoughness` 0.05 to 0.1, over a rougher base |
| Foil and soap film | `iridescence: 1`, `iridescenceIOR: 1.3`, `iridescenceThicknessRange: [100, 400]` (nanometres) |
| Fabric | `sheen: 1`, a `sheenColor`, `sheenRoughness` near 0.5 |
| Brushed metal and prisms | `anisotropy` with `anisotropyRotation`; `dispersion` together with transmission splits light into colours |

```ts
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// A soft studio environment and the finishes a product page usually needs.
export function studioFinishes(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const studio = pmrem.fromScene(room, 0.04); // a render target; no file to fetch
  room.dispose();
  pmrem.dispose();
  scene.environment = studio.texture;

  const finishes = {
    anodised: new THREE.MeshStandardMaterial({ color: "#8a94a6", metalness: 1, roughness: 0.35 }),
    plastic: new THREE.MeshStandardMaterial({ color: "#f2efe9", metalness: 0, roughness: 0.45 }),
    lacquer: new THREE.MeshPhysicalMaterial({ color: "#b3261e", roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.08 }),
    glass: new THREE.MeshPhysicalMaterial({ metalness: 0, roughness: 0.05, transmission: 1, thickness: 0.8, ior: 1.5 }),
  };
  const dispose = (): void => {
    for (const material of Object.values(finishes)) material.dispose();
    studio.dispose();
  };
  return { finishes, dispose };
}
```

**Transparency, blending and depth**

| Rule | Value and reason |
|---|---|
| Opaque first | Opaque objects draw front to back; transparent ones afterwards, sorted back to front by each object's centre, not per triangle. Intersecting transparent meshes, or one mesh folding over itself, sort wrongly |
| `transparent: true` | Needed for `opacity` below 1 and for a blended `alphaMap`. Decide it when the material is made: changing it later needs `needsUpdate` |
| Cut-outs | `alphaTest: 0.5` discards pixels below the threshold and keeps the material in the opaque pass: hard-edged logos, leaves, stencilled shapes, in any order |
| Without sorting | `alphaHash: true` dithers transparency so no order matters; it looks grainy without temporal antialiasing |
| Stacked glows and particles | `depthWrite: false` (keep `depthTest`), so one layer never punches a hole in the layer behind it |
| Additive light | `blending: THREE.AdditiveBlending` brightens what lies behind: it glows on a dark ground and disappears on a light page, where normal blending is the choice |
| Multiply and subtractive | Need `premultipliedAlpha: true`, or the renderer logs an error and blends nothing |
| Draw order by hand | `mesh.renderOrder` overrides the sort when you know the order better than the centres do |
| `side` | `FrontSide` (default) for closed solids; `DoubleSide` for a card that turns over; `BackSide` for the inside of a sky dome. A transparent `DoubleSide` material draws in two passes, back faces first; `forceSinglePass: true` skips the second when the order does not show |
| Stencil, briefly | A window that shows one scene only inside a shape: create the renderer with `{ stencil: true }`; the mask material has `colorWrite: false`, `depthWrite: false`, `stencilWrite: true`, `stencilRef: 1`, `stencilZPass: THREE.ReplaceStencilOp`; the content material has `stencilWrite: true`, `stencilRef: 1`, `stencilFunc: THREE.EqualStencilFunc`; the mask mesh gets the lower `renderOrder` |

**Recompiles, sharing and cloning**

| Rule | Value and reason |
|---|---|
| What needs `material.needsUpdate = true` (critical) | After the first render, changing anything compiled into the shader: `transparent`, `side`, `flatShading`, `vertexColors`, `dithering`, `alphaHash`, `premultipliedAlpha`, adding or removing a map (null to texture or back), or swapping a map for one of another kind, colour space or UV channel. Without the flag a new map stays invisible. Both renderers |
| What does not | Colour, opacity, roughness, metalness, emissive, intensities, a texture's `offset`, `repeat` and `rotation`, or a same-kind texture swapped into an existing slot. These are uniforms: animate them freely |
| Recompiles cost a hitch | Each costs tens of milliseconds on a phone. Keep the set of lights fixed and animate intensity, since adding or removing a light recompiles every lit material. Before a reveal, `await renderer.compileAsync(scene, camera)` so shaders are ready when the section arrives |
| Share instances | One material for every mesh that looks the same. Consecutive draws with one material skip re-uploading its values |
| Clone to diverge | `material.clone()` when one mesh must differ, such as the hovered item turning a colour. The clone shares its textures. Animating a shared material changes every mesh that uses it |
| Many tints, one material | For hundreds of colours, per-instance colour on an `InstancedMesh`, or vertex colours, beats hundreds of materials |
| One mesh, several materials | Pass an array; each geometry group draws with the material at its index. `BoxGeometry` has six groups, ordered +x, −x, +y, −y, +z, −z |
| Dispose | `material.dispose()` when nothing uses it any more; its textures need their own `dispose()` |

**Under WebGPU.** `WebGPURenderer` converts the built-in materials to node materials by itself, so Basic, Lambert, Phong, Standard, Physical, Toon, Matcap, Normal, Points, Line and Shadow materials work unchanged. `ShaderMaterial`, `RawShaderMaterial`, `MeshDepthMaterial` and `MeshDistanceMaterial` have no conversion and log that they are not compatible. Custom surfaces use the node classes from `three/webgpu` (`MeshStandardNodeMaterial` and its siblings), whose slots such as `colorNode` and `positionNode` take TSL nodes; see Shaders.

## Textures and colour space

**A texture is an image the GPU samples.** It costs memory by its pixel size, not its file size, and it must say whether it holds colour or data. Most texture bugs on a page are one of those two facts.

**Loading**

| Rule | Value and reason |
|---|---|
| Await the image | `await loader.loadAsync(url)` on one `TextureLoader` for the page. `load()` returns at once and the surface is blank until the image arrives; reveal the section after the await. One texture instance serves every material showing that image |
| Another origin (critical) | Loaders request with `crossOrigin = "anonymous"`. The asset host must send CORS headers, or the browser refuses the upload and the surface stays blank |
| Upload ahead of use | `renderer.initTexture(texture)` uploads now, so the frame that first shows it does not stall |
| Decoding off the main thread | `ImageBitmapLoader` decodes in the background, but an `ImageBitmap` ignores `flipY`: call `setOptions({ imageOrientation: "flipY" })` before loading, or the picture renders upside down. Wrap the result in `new THREE.Texture(bitmap)` with `needsUpdate = true` |

**Colour space**

| Rule | Value and reason |
|---|---|
| Colour images are sRGB (critical) | `texture.colorSpace = THREE.SRGBColorSpace` on `map`, `emissiveMap`, `sheenColorMap`, `specularColorMap`, a `matcap`, and any canvas or video shown as colour. Left at the default, the picture renders pale and washed out |
| Data stays at the default | Normal, roughness, metalness, ambient-occlusion, alpha, bump and displacement maps, toon gradients and data textures keep `NoColorSpace`: their numbers are not colours |
| Loaders that decide for you | The HDR and EXR loaders set linear colour space; the glTF loader sets each map; a KTX2 file carries its own |
| Output | `renderer.outputColorSpace` is `SRGBColorSpace` by default; leave it. Photographs and screenshots that must look as they do in HTML get `toneMapped: false` on their material, so tone mapping does not shift them |

**Placement and sampling**

| Rule | Value and reason |
|---|---|
| Tiling | `wrapS` and `wrapT` set to `THREE.RepeatWrapping`, then `repeat.set(4, 4)`. The default clamps the edge pixels. `MirroredRepeatWrapping` hides seams in a texture that does not tile |
| Shift and turn | `offset` moves in UV units; `rotation` turns in radians around `center` (0.5, 0.5 for the middle). All three are uniforms: animating `offset` scrolls a texture at no upload cost |
| Filtering | `minFilter` defaults to `LinearMipmapLinearFilter`, `magFilter` to `LinearFilter`. `NearestFilter` on both for pixel art |
| Mipmaps | Generated whenever `generateMipmaps` is true, whatever the filter, and they add a third to memory. Turn them off (`generateMipmaps = false`, `minFilter = LinearFilter`) for a texture never drawn smaller than its size, and for one redrawn often |
| Anisotropy | `texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())` for grounds and walls seen at a slant, which otherwise blur. Not worth it on a plane facing the camera |
| Any size | WebGL 2 mipmaps and repeats textures of any size; nothing needs a power of two |

```ts
import * as THREE from "three";

const loader = new THREE.TextureLoader();

// A picture on a plane, cropped like CSS object-fit: cover.
export async function picturePlane(renderer: THREE.WebGLRenderer, url: string, width: number, height: number) {
  const texture = await loader.loadAsync(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  const image = texture.image as HTMLImageElement;
  const imageAspect = image.width / image.height;
  const planeAspect = width / height;
  if (imageAspect > planeAspect) texture.repeat.set(planeAspect / imageAspect, 1);
  else texture.repeat.set(1, imageAspect / planeAspect);
  texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
  renderer.initTexture(texture);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  );
}
```

**Texture types**

| Type | What it holds and when |
|---|---|
| `Texture` | Any image, canvas or bitmap. Set `needsUpdate = true` once its pixels exist |
| `DataTexture` | Raw pixels from a typed array: lookup tables, noise, toon gradients. Defaults differ: nearest filtering, no mipmaps, no flip. `needsUpdate` after writing. `DataArrayTexture` and `Data3DTexture` hold layers and volumes for shaders |
| `CanvasTexture` | A 2D canvas: labels, numbers, generated gradients. Set `needsUpdate = true` after each redraw, and only then |
| `VideoTexture` | A playing `<video>`. Where the browser has `requestVideoFrameCallback` it flags itself only when a new frame is presented, so a paused video costs nothing; elsewhere it uploads every rendered frame. No mipmaps |
| `VideoFrameTexture` | WebCodecs frames, handed over one at a time with `setFrame` |
| `CompressedTexture` / `CubeTexture` / `DepthTexture` | GPU-compressed data (usually KTX2); six images for skies and reflections; a render target's depth |

**A page's own looping video on a surface.** The hero video already in the markup can play on a screen inside the scene: same file, no second download. Keep the element in the layout under the canvas, where it also serves as the still for phones and reduced motion; a video set to `display: none` may stop advancing frames in some browsers. A 1080p frame is about 8 MB per upload, so at 30 frames a second a 720p or smaller file is kinder to a phone.

```ts
import * as THREE from "three";

export async function videoScreen(video: HTMLVideoElement): Promise<THREE.Mesh> {
  video.muted = true;       // autoplay is allowed only when muted
  video.playsInline = true; // iOS plays in place, not full screen
  video.loop = true;
  if (video.readyState < HTMLMediaElement.HAVE_METADATA) {
    await new Promise((ready) => video.addEventListener("loadedmetadata", ready, { once: true }));
  }
  const texture = new THREE.VideoTexture(video);
  texture.colorSpace = THREE.SRGBColorSpace;
  await video.play().catch(() => undefined); // refused: the poster frame still shows
  return new THREE.Mesh(
    new THREE.PlaneGeometry(video.videoWidth / video.videoHeight, 1),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
  );
}
```

Pause the video whenever the loop pauses (off screen, hidden tab, reduced motion). On removal, pause it and call `texture.dispose()`, which also cancels the frame callback. A video from another origin needs `crossOrigin = "anonymous"` on the element and CORS headers on the host.

**Compressed textures, environments, render targets**

| Rule | Value and reason |
|---|---|
| When KTX2 pays | A JPEG or PNG is decoded to 4 bytes a pixel on the GPU however small the file. Basis Universal KTX2 stays compressed there, four to eight times smaller, uploads faster and skips the main-thread decode. Worth it for a model's texture set or several large maps, especially on phones; not for one hero photograph. ETC1S for colour where size matters most, UASTC for normal maps and fine detail |
| KTX2 limits | It cannot be flipped or mipmapped at upload: author the file in the orientation the UVs expect, with mipmaps inside it. The loader's set-up is in [Loading models and environments](#loading-models-and-environments) |
| Environment, briefly | `scene.environment` lights and reflects every Standard and Physical material. An equirectangular HDR from `HDRLoader` (`three/addons/loaders/HDRLoader.js`) needs `texture.mapping = THREE.EquirectangularReflectionMapping` and nothing else: the renderer prefilters it. A 1k or 2k file is plenty for lighting; the renderer converts it to a larger cube internally |
| Backgrounds | `scene.background` shows the same texture; `scene.backgroundBlurriness` (0 to 1) softens it behind a product. On a transparent canvas, leave the background empty and let the page show |
| Render targets | `new THREE.WebGLRenderTarget(w, h, { samples: 4 })` gives a texture you draw a scene into: a live screen inside a device, a portal. `renderer.setRenderTarget(target)`, render, `renderer.setRenderTarget(null)`, then use `target.texture` as a map. The mesh showing it must not be in the scene drawn into it |
| Render target care | Size it from the CSS size times the pixel ratio and `setSize` it on resize. It holds linear values: leave its colour space alone, and use `type: THREE.HalfFloatType` for smooth gradients, which band in 8 bits. Several outputs: `{ count: n }`, read from `target.textures`. `target.dispose()` when done |

**UV channels, atlases and the map slots**

| Rule | Value and reason |
|---|---|
| UV channels | Every map samples the attribute its `texture.channel` names: 0 is `uv` (the default), 1 is `uv1`, 2 is `uv2`, 3 is `uv3`. An `aoMap` or `lightMap` works on the ordinary `uv`; only a separately unwrapped bake goes in `uv1`, with `channel = 1`. Loaded models set this for you |
| Atlases | One image, many pictures. `texture.clone()` per picture with its own `repeat` and `offset`; clones share the image, which uploads once. Leave a few pixels of padding round each picture, or filtering bleeds neighbours in |
| Packed maps | `aoMap` reads red, `roughnessMap` green, `metalnessMap` blue, so one occlusion-roughness-metalness image fills all three slots |
| `map`, `emissiveMap` | sRGB colour; `map` multiplies `color`. The emissive map shows only when `emissive` is not black: set it to white |
| `normalMap`, `bumpMap` | Surface relief without vertices: a tangent-space normal map with `normalScale` (a `Vector2`), or a greyscale height with `bumpScale` |
| `displacementMap` | Moves real vertices, so it needs a subdivided mesh; `displacementScale` and `displacementBias` |
| `alphaMap` | Reads green; works with `transparent: true` (blended) or `alphaTest` (cut out) |
| `lightMap`, `aoMap` | Baked light and occlusion, with `lightMapIntensity` and `aoMapIntensity`. A map added after the first render needs `material.needsUpdate = true` |

**Memory and disposal**

| Rule | Value and reason |
|---|---|
| Count pixels, not bytes (critical) | GPU size is width × height × 4 bytes, plus a third for mipmaps: a 2048 × 2048 map is about 21 MB, a 4096 × 4096 one about 85 MB, even when the JPEG is 300 KB. Cap textures at 2048 on phones, and check `renderer.capabilities.maxTextureSize` |
| Watch for leaks | `renderer.info.memory.textures` counts live uploads; it should return to its earlier value after a scene is removed |
| `texture.dispose()` | Frees the upload once no other live texture shares the image (atlas clones share one). The image itself stays in JavaScript memory until nothing refers to it; call `close()` on an `ImageBitmap` |
| Render targets and video | `target.dispose()` for a render target; pause the video and dispose its texture |

**Under WebGPU.** Anisotropy comes from `renderer.getMaxAnisotropy()`; there is no `capabilities` object. Render targets are `RenderTarget` and cube ones `CubeRenderTarget`, both from `three/webgpu`. A KTX2 loader's `detectSupport(renderer)` runs after `await renderer.init()`. Node materials take the classic map slots unchanged; custom sampling is the TSL `texture(map, uvNode)` node (see Shaders).

## Light, shadow and environment

Lights in r186 are physical. The units switched in r155 and the way back (`useLegacyLights`) was removed in r165, so a number copied from an older scene means something else now.

**What intensity means**

| Light | Intensity | Shadows | On a page |
|---|---|---|---|
| `AmbientLight` | A plain multiplier, no unit | No | A flat lift for the darkest sides; flattens form, so keep it low |
| `HemisphereLight` | Multiplier; sky colour from above, ground colour from below | No | Outdoor fill, cheaper than an environment |
| `DirectionalLight` | Multiplier; parallel rays from `position` towards `target` | Yes, one extra pass | The key light: sun, or a softbox far away |
| `PointLight` | Candela, falling off with the square of the distance (`decay` 2) | Yes, six extra passes | A bulb or a glow beside the subject |
| `SpotLight` | Candela; a cone of half-angle `angle` (at most π/2) with a `penumbra` from 0 to 1 | Yes, one extra pass | A pool of light on a stage |
| `RectAreaLight` | Nits (candela per square metre) over `width` × `height` | No | A strip softbox or a window, reflected in a glossy product |
| `LightProbe` | Multiplier on baked ambient light | No | Ambient baked from the scene; rarely needed on a page |

**Old numbers render a third as bright.** Before r155 every light's intensity was multiplied by π before it reached the shader. An old scene needs its intensities multiplied by about 3. Point and spot lights changed most: at `decay` 2 a light of 1 candela gives 1/25 at five units, so useful values run from about 50 to several hundred. `power` sets the same thing in lumens (4π × intensity for a point light, π × intensity for a spot). `distance` 0 means no cut-off; any other value ends the falloff smoothly there. It bounds the reach, not the cost.

**The minimum**

| Rule | Value and reason |
|---|---|
| Light for every lit material (critical) | `MeshStandardMaterial` and `MeshPhysicalMaterial` (what a glTF model brings), Lambert and Phong render black with no light and no environment. Give the scene `scene.environment`, or an `AmbientLight` and a `DirectionalLight`; no lights at all when every material is basic |
| The starter numbers | The house minimum, fill 0.4 and key 1.0 from (5, 10, 7.5), makes the subject visible but reads dim under physical units. A subject meant to look lit starts its key nearer 3 |
| Metal needs an environment (critical) | At `metalness` near 1 a surface has no diffuse colour and shows only what it reflects. Under lights alone it is black with a highlight. Chrome, brushed steel and gold need `scene.environment` |
| Moving a target | A directional or spot light aims at `light.target`, which sits at the origin. To aim elsewhere, move the target and `scene.add(light.target)` so its matrix updates |
| Rect area set-up (critical) | `RectAreaLightUniformsLib.init()` once, before the first render (from `three/addons/lights/RectAreaLightUniformsLib.js`). Without it the light does not work. It lights Standard and Physical materials only, casts no shadow, and emits from its front: aim it with `lookAt` |

**Shadows**

| Rule | Value and reason |
|---|---|
| Switch on first (critical) | `renderer.shadowMap.enabled = true` before the first render, then `castShadow` on the light and `castShadow`/`receiveShadow` on meshes. Switched on after materials have compiled, each lit material needs `material.needsUpdate = true` or no shadow appears |
| Map type | `PCFShadowMap`, the default and already filtered soft; widen the softness with `light.shadow.radius`. `VSMShadowMap` blurs (`radius`, `blurSamples`), makes every receiver a caster too and is skipped for point lights. `BasicShadowMap` is hard-edged and cheapest. `PCFSoftShadowMap` is deprecated since r182: it warns and falls back to PCF |
| Map size | Default 512, which is blocky. 2048 for a hero on desktop, 1024 elsewhere. Memory is side² × 4 bytes: 16 MB at 2048, 64 MB at 4096 |
| Frame the shadow camera | A directional shadow camera is orthographic, ±5 with near 0.5 and far 500 by default. Fit its six planes tightly around what casts, then `updateProjectionMatrix()`: texels spent on empty floor blur the shadow that matters. A spot's shadow cone follows its `angle` and `shadow.focus`; a point or spot light's far plane follows `distance` when that is not 0 |
| Acne and floating | Stripes on lit faces: raise `shadow.normalBias` (0.02 to 0.05) first, then a small negative `shadow.bias` (-0.0001 to -0.0005). A shadow that lifts off its object has too much bias |
| Lighter shadows | `shadow.intensity` from 0 (none) to 1 (full); lightens without adding a fill light |
| Who casts and receives | `castShadow` on the key light and the hero meshes only; `receiveShadow` on the hero meshes and the ground. Each caster is drawn again from the light every frame |
| Over a transparent canvas | The ground is a plane with `ShadowMaterial({ opacity: 0.15 to 0.25 })`: transparent except where the shadow falls. Cheaper still: a soft radial-gradient or baked shadow texture on a plane under the object, one quad and no shadow pass |

**Image-based lighting.** An environment lights every Standard and Physical material and gives metal something to reflect, for one texture lookup. Load an equirectangular `.hdr` with `HDRLoader` (the r180 name of `RGBELoader`), set `mapping = THREE.EquirectangularReflectionMapping`, and assign it to `scene.environment`. Leave `scene.background` null when the canvas sits over the page. The renderer prefilters an equirectangular file itself on first use, so no `PMREMGenerator` step is written for it. `scene.environmentIntensity` dims it and `scene.environmentRotation` turns it, moving every reflection; `material.envMapIntensity` is ignored under `scene.environment`. For a soft studio with nothing downloaded, render `RoomEnvironment` through `PMREMGenerator.fromScene`; `ColorEnvironment` gives a uniform colour the same way. Keep the HDR at 1k (1024 × 512): a page-sized object rarely reflects more, and each size up quadruples the file.

**Tone mapping with an environment.** `ACESFilmicToneMapping` at exposure 1.0 is the house default for HDR light. When a product's own colours must survive (a brand red, a fabric), use `NeutralToneMapping`: ACES desaturates and shifts saturated colours.

**Light probes, briefly.** A `LightProbe` carries ambient light as spherical harmonics: diffuse only, no reflections. `LightProbeGenerator.fromCubeTexture(cube)` builds one at once; `fromCubeRenderTarget(renderer, target)` is async and must be awaited. On a page, `scene.environment` already does this job and more.

**Proven set-ups**

| Set-up | Lights | When |
|---|---|---|
| Studio three-point | Key `DirectionalLight` 3 from front-left and above; fill on the opposite side, lower, a third of the key and slightly cool; rim behind and above at 2 to draw the outline; `HemisphereLight` 0.3 | An object with form and no reflective finish |
| Product on a soft environment | `RoomEnvironment` as `scene.environment` at 0.8, one shadow-casting key at 2.5, a `ShadowMaterial` ground, `NeutralToneMapping`, no ambient | Anything glossy or metal, and the default for a product |
| Dark stage | Environment at 0.2 to 0.4, two coloured rims (spot or point) from behind, no fill | A dark page; the outline does the work |

```ts
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function lightProduct(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  renderer.toneMapping = THREE.NeutralToneMapping;  // keeps the product's own colours
  renderer.shadowMap.enabled = true;                // before the first render

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const studio = pmrem.fromScene(room, 0.04);        // keep the target: it is disposed later
  room.dispose();
  pmrem.dispose();
  scene.environment = studio.texture;
  scene.environmentIntensity = 0.8;

  const key = new THREE.DirectionalLight(0xffffff, 2.5);
  key.position.set(3, 6, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = 0.02;
  const cam = key.shadow.camera;                     // frame the product, not the world
  cam.left = cam.bottom = -2;
  cam.right = cam.top = 2;
  cam.near = 1;
  cam.far = 15;
  cam.updateProjectionMatrix();

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(key, ground);

  return () => { studio.dispose(); ground.geometry.dispose(); ground.material.dispose(); };
}
```

**Animating lights.** A light's `intensity`, its `position` and `scene.environmentRotation` are plain numbers, so a GSAP tween or a scrub writes them directly, with `onUpdate` asking for a frame where the scene renders on demand. Sliding the key across a glossy product, or turning the environment a quarter, moves the highlight along its edges: the cheapest dramatic motion there is. Fade a colour with `light.color.lerpColors(from, to, t)` from a tweened `t`. Switch a light off with `intensity = 0`, never by removing it or setting `visible = false`, and never toggle `castShadow` while the page runs: each of those changes the scene's set of lights and recompiles every lit material, a visible stall. No light motion under reduced motion.

**Cost**

| Rule | Value and reason |
|---|---|
| Each light costs every pixel | Every lit material evaluates every light on every pixel it draws; a rect area light costs more than a point light. Environment plus one key covers most pages |
| Shadow passes | One extra scene pass per shadow-casting directional or spot light, six per point light. One shadow-casting light per page |
| Fixed light set (critical) | Create every light the page needs at set-up. Adding or removing one, or flipping `castShadow`, recompiles every lit material mid-scroll |
| Static shadows | When nothing moves, `light.shadow.autoUpdate = false` and set `light.shadow.needsUpdate = true` after a caster or the light moves; the shadow pass then runs only when asked |

**Under WebGPU.** Lights, shadow settings and the scene's environment properties carry over. `await renderer.init()` comes before `PMREMGenerator`. A rect area light registers its tables with `THREE.RectAreaLightNode.setLTC(RectAreaLightTexturesLib.init())` (the node from `three/webgpu`, the tables from `three/addons/lights/RectAreaLightTexturesLib.js`) instead of `RectAreaLightUniformsLib`, and `scene.environment` lights only Standard and Physical materials, not Lambert or Phong.

## Loading models and environments

A page loads one model, usually an environment, sometimes a texture or two. Everything is self-hosted on the page's own origin. The still in the markup stays the picture until the scene's first frame is drawn; there is no full-screen loader.

**Progress**

| Rule | Value and reason |
|---|---|
| One manager | A `LoadingManager` passed to every loader. `onStart`, `onProgress(url, loaded, total)`, `onLoad` and `onError(url)` count items, not bytes: with three files a bar jumps in thirds |
| Bytes | `loader.loadAsync(url, (event) => …)` reports `event.loaded` and `event.total`. `total` is 0 when the response carries no length (a compressed response often does not), so check `event.lengthComputable` |
| A bar at all | Usually none: the still is the picture. A quiet bar only in a viewer the visitor opened on purpose |
| Cancel on unmount | `manager.abort()` cancels requests still in flight for loaders that fetch through `FileLoader` (glTF, HDR, EXR, KTX2). Images loaded by `TextureLoader` ignore it |

**Textures**

| Rule | Value and reason |
|---|---|
| Promises | `await new THREE.TextureLoader().loadAsync(url)`; every loader has `loadAsync`, and it rejects on failure. Never wrap `load` in a promise by hand |
| Colour space (critical) | Colour images (base colour, emissive): `texture.colorSpace = THREE.SRGBColorSpace`, or they render washed out. Data maps (normal, roughness, metalness, occlusion) keep the default `NoColorSpace`. `texture.encoding` and `sRGBEncoding` no longer exist |
| On a glTF material | A texture loaded by hand for a glTF model's material needs `texture.flipY = false`, to match the ones the glTF loader made |
| Before upload | Wrap, filters, `anisotropy` (`Math.min(8, renderer.capabilities.getMaxAnisotropy())`), colour space and `flipY` apply at upload: set them before the first render, or set `texture.needsUpdate = true` |

**Environments.** `HDRLoader` reads Radiance `.hdr` (it was `RGBELoader` until r180; the old name warns on every use), `EXRLoader` reads `.exr`, and `UltraHDRLoader` reads gain-map JPEGs, HDR range at JPEG sizes. All three return a half-float equirectangular texture in linear colour. Set `mapping = THREE.EquirectangularReflectionMapping` before assigning it; without the mapping, a background draws as a flat picture.

**glTF and GLB.** The page's model format. `GLTFLoader` resolves to `{ scene, scenes, animations, cameras, asset }`; materials arrive as `MeshStandardMaterial` or `MeshPhysicalMaterial` with their colour spaces set. Its compressed extensions each need a decoder wired before loading:

| `extensionsRequired` in the file | Wiring | Files the page serves |
|---|---|---|
| `KHR_draco_mesh_compression` | `setDRACOLoader(new DRACOLoader().setDecoderPath(…))` | `draco_decoder.js`, `draco_decoder.wasm`, `draco_wasm_wrapper.js` from `three/examples/jsm/libs/draco/gltf/` (about 250 KB) |
| `EXT_meshopt_compression`, `KHR_meshopt_compression` | `setMeshoptDecoder(MeshoptDecoder)` from `three/addons/libs/meshopt_decoder.module.js` | None: the decoder sits inside the module (29 KB) |
| `KHR_texture_basisu` (KTX2) | `setKTX2Loader(new KTX2Loader().setTranscoderPath(…).detectSupport(renderer))` | `basis_transcoder.js` and `basis_transcoder.wasm` from `three/examples/jsm/libs/basis/` (about 585 KB) |
| `KHR_mesh_quantization`, `EXT_texture_webp`, `EXT_texture_avif`, `EXT_mesh_gpu_instancing` | Nothing | None |

A missing decoder throws at load time ("No DRACOLoader instance provided", "setMeshoptDecoder must be called before loading compressed files", "setKTX2Loader must be called before loading KTX2 textures"), and a `KTX2Loader` that never ran `detectSupport` throws too. Wiring costs nothing until a file needs it: each decoder is fetched on its first use.

**Decoders are self-hosted (critical).** Left alone, `DRACOLoader` and `KTX2Loader` look for their files beside their own module. On a no-build page whose import map points at a public CDN, that is a request to the CDN at load time; under a bundler, where the files land depends on the bundler. Copy `draco/gltf/` and `basis/` from the installed `three` at the exact pinned version into the site's static folder, under a path that names the version, and set both paths explicitly, ending in a slash. A copy from another release can mismatch the loader. Use one `DRACOLoader` and one `KTX2Loader` for the page, shared by every `GLTFLoader` (each `KTX2Loader` starts its own workers, and three.js warns when several are active), and `dispose()` both on unmount, which ends their workers. Draco and KTX2 decode in workers made from `blob:` URLs, and all three decoders compile WebAssembly, so a page with a Content Security Policy allows `worker-src blob:` and `script-src 'wasm-unsafe-eval'`.

```ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const LIBS = "/vendor/three-0.186.1/";               // copied from node_modules/three/examples/jsm/libs/

export function makeLoaders(renderer: THREE.WebGLRenderer) {
  const manager = new THREE.LoadingManager();
  const draco = new DRACOLoader(manager).setDecoderPath(`${LIBS}draco/gltf/`);
  const ktx2 = new KTX2Loader(manager).setTranscoderPath(`${LIBS}basis/`).detectSupport(renderer);
  const gltf = new GLTFLoader(manager)
    .setDRACOLoader(draco)
    .setKTX2Loader(ktx2)
    .setMeshoptDecoder(MeshoptDecoder);
  const hdr = new HDRLoader(manager);
  const dispose = () => {
    manager.abort();                                   // requests still in flight
    draco.dispose();                                   // ends the decoder workers
    ktx2.dispose();
  };
  return { gltf, hdr, draco, dispose };
}
```

**Async patterns.** Load what is independent in parallel with `Promise.all`. The Draco decoder normally starts downloading only after the model has arrived; `draco.preload()` starts it at once, beside the model. Bytes already in hand (a file input, a fetched buffer) go through `gltf.parseAsync(buffer, "")`. In an effect, an awaited load can resolve after unmount: check a flag set in the clean-up before touching the scene, and dispose what arrived late. The whole scene module loads with a dynamic `import()` behind the scene's own media query, so phones and reduced motion never download it.

**Prepare what arrived**

| Rule | Value and reason |
|---|---|
| Traverse (critical) | `gltf.scene.traverse(…)` to set `castShadow`, `receiveShadow` and overrides on every mesh. Shadow flags and material changes on the root alone reach nothing: the meshes are its descendants |
| Environment strength | `scene.environmentIntensity`. A material's `envMapIntensity` applies only when that material has its own `envMap`; to vary one part, assign `material.envMap` and then its intensity |
| Change a part | `gltf.scene.getObjectByName("Body")`; names come from the authoring tool, so read them once with `inspect` or a traversal. `material.color.set("#d6452e")` converts the hex from sRGB itself |
| Fit and centre | `new THREE.Box3().setFromObject(model)`, then scale by 1 / the largest side and offset by the scaled centre, so a model authored in centimetres and one in metres frame the same |

```ts
// renderer and scene come from the scene's set-up
const loaders = makeLoaders(renderer);
loaders.draco.preload();
const [model, sky] = await Promise.all([
  loaders.gltf.loadAsync("/models/lamp.glb"),
  loaders.hdr.loadAsync("/env/studio-1k.hdr"),
]);
sky.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = sky;
model.scene.traverse((node) => {
  if (node instanceof THREE.Mesh) node.castShadow = true;
});
scene.add(model.scene);
```

**Other formats, briefly.** All under `three/addons/loaders/`: `OBJLoader` with `MTLLoader`, `FBXLoader` (often in centimetres: scale by 0.01), `STLLoader` and `PLYLoader` (geometry only; give them a material and light), `USDLoader` (USD, USDA, USDC and USDZ; `USDZLoader` is deprecated since r179). None of them is compressed or carries physical materials the way glTF does. Convert to glTF in a 3D editor before the page ships, and keep these loaders for a page whose subject is the file itself.

**Cloning.** `model.clone()` copies the node tree but shares geometry and materials, so recolouring one copy recolours all: `clone()` the material of a copy that differs. A skinned model cloned that way stays bound to the original's bones and moves with it; `SkeletonUtils.clone(model)` (`import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js"`) gives each copy its own skeleton. Clips are shared freely between copies.

**Disposal (critical).** `Object3D.dispose()` frees nothing a model brought: not its geometry, materials, textures or skeleton. Walk the tree.

```ts
export function disposeModel(root: THREE.Object3D) {
  root.removeFromParent();
  root.traverse((node) => {
    if (node instanceof THREE.SkinnedMesh) node.skeleton.dispose();   // its bone texture
    if (!(node instanceof THREE.Mesh)) return;
    node.geometry.dispose();
    for (const material of [node.material].flat()) {
      Object.values(material)
        .filter((value): value is THREE.Texture => value instanceof THREE.Texture)
        .forEach((texture) => texture.dispose());                 // material.dispose() keeps them
      material.dispose();
    }
  });
}
```

Then the rest of what the load brought: `mixer.stopAllAction()` and `mixer.uncacheRoot(root)`, the environment texture's `dispose()`, a PMREM target's `dispose()` (the target, not only its `.texture`), and the loaders' own `dispose()`. `renderer.info.memory` shows geometries and textures falling back to where they started.

**Under WebGPU.** `await renderer.init()` before `KTX2Loader.detectSupport(renderer)` and before any `PMREMGenerator` call, or both throw. Loaded materials render as node materials without changes. Maximum anisotropy is `renderer.getMaxAnisotropy()`; `renderer.capabilities` does not exist there.

## Shrinking models

A model leaves the authoring tool far heavier than a page can carry. The house limit stays: a real-time model near 2 MB compressed, with a still in the markup ([Performance](performance.md)). gltf-transform 4.5 does the work on the command line, and its output decides the loader wiring in [Loading models and environments](#loading-models-and-environments).

**Install it pinned.** `npm i -D -E @gltf-transform/cli@4.5` adds the `gltf-transform` command at an exact 4.5 release; run it as `npx gltf-transform <command>`. Commands read and write `.glb` or `.gltf` and print the sizes before and after.

**Look before cutting**

| Rule | Value and reason |
|---|---|
| Inspect first | `npx gltf-transform inspect model.glb` lists the extensions used and required, then a table each for scenes, meshes, materials, textures and animations with their sizes. A file that is 90% texture is fixed in the textures, not the geometry |
| Read `extensionsRequired` | That line is the runtime contract: each compression extension in it needs its decoder on the page |
| Validate | `npx gltf-transform validate model.glb` runs the glTF validator and exits non-zero on errors, so it gates a build. Run it on the input and on the output |
| Inspect after | The same `inspect` on the output shows which table the savings came from and that the names the page uses survived |

**`optimize`, the usual single pass.** It runs deduplication, instancing, palette, flatten, join, weld, simplify, resample, prune and sparse accessors, then compresses textures and, as its final step, geometry. Left at its defaults, geometry goes through meshopt and each texture is re-encoded in the format it already had. The house pass for a page model:

```bash
npx gltf-transform optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 2048
```

| Flag | Value and reason |
|---|---|
| `--compress draco\|meshopt\|quantize` | Geometry codec; meshopt by default. Never `ktx2` here: texture codecs belong to `--texture-compress` |
| `--texture-compress ktx2\|webp\|avif` | Texture codec; by default each texture keeps its format |
| `--texture-size 2048` | The cap on a side; never enlarges. 2048 for a hero seen large, 1024 for anything smaller |
| `--simplify false` | Simplification is on by default within a tiny error. Turn it off for a hero whose edges are the point, or tune `--simplify-ratio` and `--simplify-error` |
| `--join false --flatten false` | Keep parts and hierarchy when the page moves, picks or recolours parts by name |
| `--palette false` | Keep materials apart when the page recolours one (a swatch picker) |

Booleans take an explicit value, as in `--simplify false`.

**Geometry codecs**

| Codec | Value and reason |
|---|---|
| meshopt (house default) | Compresses triangles, points and lines, morph targets and animation tracks; decodes very fast; a 29 KB decoder inside a module, no extra files, no workers. Its output shrinks further under the host's gzip or brotli, so check the response carries `Content-Encoding` |
| Draco | Often the smallest dense static mesh, but triangle geometry only: animation, morph targets, points and lines stay raw. Costs about 250 KB of self-hosted decoder and workers. Choose it for a heavy static scan or sculpt |
| quantize | Stores attributes as 8- or 16-bit integers (`KHR_mesh_quantization`): less to download and less GPU memory, with nothing to decode |

The single commands: `npx gltf-transform meshopt in.glb out.glb --level medium`, `npx gltf-transform draco in.glb out.glb --method edgebreaker --quantize-position 14`, `npx gltf-transform quantize in.glb out.glb`.

**Geometry compression runs last (critical).** Every other command decodes Draco and meshopt geometry on reading and writes it back raw. Chain texture and clean-up commands first, then `draco`, `meshopt` or `optimize`.

**Textures: two different problems.** WebP and AVIF shrink the download, but the GPU still holds raw pixels: a 2048² map takes about 22 MB with its mipmaps, whatever its file size, and four maps on one model take near 90 MB. KTX2 (Basis Universal) stays compressed on the GPU, 4 to 8 times smaller there, and uploads faster, at the price of the 585 KB transcoder. WebP is right for a single hero model with a few maps; KTX2 when the maps are many or large, and memory on a phone is the limit.

```bash
npx gltf-transform webp in.glb out.glb --quality 80
npx gltf-transform resize in.glb out.glb --width 1024 --height 1024
npx gltf-transform etc1s in.glb out.glb --quality 128      # KTX2, small and lossy: colour maps
npx gltf-transform uastc in.glb out.glb --level 2          # KTX2, larger and clean: normal maps
```

`optimize --texture-compress ktx2` makes the split itself: UASTC for normal, occlusion and metal-roughness maps, ETC1S for the rest. KTX2 output calls the `ktx` command from KTX-Software, installed separately (the 4.4 line or newer); WebP and AVIF are encoded in-process.

**Clean-up, when the problem is draw calls or vertices rather than bytes**

| Command | Value and reason |
|---|---|
| `npx gltf-transform weld in.glb out.glb` | Merges identical vertices and indexes the mesh. Run it before `simplify` and `meshopt`, which work best on indexed geometry |
| `npx gltf-transform simplify in.glb out.glb --ratio 0.5 --error 0.001` | Removes triangles towards the ratio of vertices kept while staying under the error (a fraction of the mesh's size). Lossy: compare silhouettes |
| `npx gltf-transform dedup in.glb out.glb` | Merges duplicate accessors, materials, meshes and textures an exporter left behind |
| `npx gltf-transform prune in.glb out.glb` | Deletes whatever no scene uses, including animations aimed at nothing |
| `npx gltf-transform join in.glb out.glb` | Merges compatible meshes to cut draw calls; inflates a scene that repeats one mesh, which wants `instance` |
| `npx gltf-transform instance in.glb out.glb --min 5` | Writes `EXT_mesh_gpu_instancing` for a mesh used five or more times; the loader makes an `InstancedMesh` of it with no wiring |

**What each output needs at runtime.** `draco` or `--compress draco`: the self-hosted Draco decoder. `meshopt` or the default `optimize`: `MeshoptDecoder`. `etc1s`, `uastc` or `--texture-compress ktx2`: a `KTX2Loader` with the self-hosted transcoder and `detectSupport(renderer)`. `quantize`, `webp`, `avif`, `resize`, `instance` and the clean-up commands: nothing.

**Scripted pipelines.** When several models share one recipe, or a build step should own it, the same passes run from Node with the library packages. Register every extension, or the ones left out are dropped on reading.

```js
// optimise-model.mjs: node optimise-model.mjs in.glb out.glb
// deps: @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, prune, weld, textureCompress, meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";

const [input, output] = process.argv.slice(2);
await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });

const doc = await io.read(input);
await doc.transform(
  dedup(),
  prune(),
  weld(),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [2048, 2048] }),
  meshopt({ encoder: MeshoptEncoder, level: "medium" }),  // geometry compression stays last
);
await io.write(output, doc);
```

A Draco input or output also needs the `draco3dgltf` modules registered as `draco3d.decoder` and `draco3d.encoder`.

**A model as a React component.** `npx gltfjsx model.glb --transform --types` writes a typed component (`Model.tsx`) that rebuilds the model's tree as JSX for `@react-three/fiber`, plus `model-transformed.glb`, already welded, pruned, Draco-compressed and with WebP textures capped at `--resolution` (1024 by default). The component loads it with `useGLTF` from `@react-three/drei`, which fetches the Draco decoder from a public CDN unless its second argument names the self-hosted path. A page that runs plain Three.js in an effect, as the house's scenes do, keeps only the transformed file, or runs `optimize` instead. Pin gltfjsx like any tool.

## Animation clips

A glTF can carry animation: a product opening, a character's walk, a shape key. Three pieces play it.

| Piece | What it is |
|---|---|
| `AnimationClip` | Data only: a name, a `duration` in seconds and a list of tracks. `gltf.animations` is an array of them |
| `KeyframeTrack` | One property over time: a track name, a `times` array and a `values` array holding `times.length` × value size entries. Number, Vector, Quaternion (x, y, z, w: never Euler angles), Color and Boolean kinds |
| `AnimationMixer` | Plays clips on one root and everything below it; `mixer.update(seconds)` samples the active clips and writes plain object properties |
| `AnimationAction` | One clip's playback on one mixer: `play()`, `stop()`, `reset()`, `time`, `timeScale`, `paused`, `setLoop(mode, repetitions)`, `clampWhenFinished`, weight |

**Track names address properties.** `.position[y]` is the root's height, `Lid.quaternion` a named descendant's rotation, `.material.opacity` a material value (with `transparent: true`), `.morphTargetInfluences[Smile]` one shape key. Bones are named descendants, which is how a skinned model's clips reach them.

**Playing a glTF's clips.** One mixer per animated root. Find clips by name with `THREE.AnimationClip.findByName(gltf.animations, "Idle")`; `mixer.clipAction(clip)` returns the same action each time for that clip and root. A clip that plays on its own runs only inside a running loop: `mixer.update(timer.getDelta())` once a frame, after `timer.update(now)`, with the loop paused off screen and under reduced motion as in [Renderer, colour and the frame](#renderer-colour-and-the-frame); on a page the clip is scrubbed instead (below). `LoopOnce` with `clampWhenFinished = true` holds the last pose instead of snapping back; the mixer fires `finished` then, and `loop` on each repeat.

**Skeletal animation.** A skinned model's `SkinnedMesh` holds a `skeleton` whose `bones` are ordinary `Object3D`s, found with `getObjectByName("Head")`. Procedural changes to a bone (a head that follows the pointer) go after `mixer.update()`, which otherwise overwrites them. Parenting to a bone (`hand.add(badge)`) makes an object follow it. A skinned mesh computes its bounds once, and a clip that moves it well away from its rest pose can make three.js think it is off screen and skip drawing it: `frustumCulled = false` on a hero that is always on screen.

**Morph animation.** Shape keys arrive as `mesh.morphTargetInfluences`, one weight from 0 to 1 per target, with names in `mesh.morphTargetDictionary`. A clip drives them through number tracks; a page can also write a weight directly, with no mixer at all, which is the simplest scroll-driven shape change there is.

**Cross-fading by weight.** Several actions can play at once, and their effective weights mix their poses. `idle.crossFadeTo(walk, 0.4, true)` hands over in 0.4 seconds (the `true` matches the two cycle lengths during the fade); `fadeIn` and `fadeOut` are the one-sided forms. Fades are timed by the mixer's own clock: when the page drives the mixer with `update(0)`, a fade never advances. There, set `setEffectiveWeight` on each action from the scroll's progress, weights summing to 1. `THREE.AnimationUtils.makeClipAdditive(clip)` turns a clip into offsets from its first frame, which then add on top of whatever else plays.

**Clip utilities**

| Rule | Value and reason |
|---|---|
| Chapters from one take | `THREE.AnimationUtils.subclip(clip, "unfold", 60, 150, 30)` keeps the keyframes from frame 60 up to, not including, frame 150 at 30 fps and shifts them to start at 0. It never resamples: a frame without a keyframe is not added |
| Copies | `clip.clone()` before changing a clip that other mixers share |
| Clean data | `clip.optimize()` drops redundant keys; `clip.trim()` cuts tracks to the duration; `clip.resetDuration()` recomputes the duration from the longest track (it does not rewind: that is `action.reset()`); `clip.validate()` is false for mismatched arrays, unsorted times or NaN |
| Free it | `mixer.stopAllAction()` and `mixer.uncacheRoot(root)` when the model leaves; one clip may feed any number of mixers meanwhile |

**Procedural motion.** Motion without a clip reads time: `mesh.rotation.y += timer.getDelta() * 0.4` for a turn, a sine of `timer.getElapsed()` for a drift. To follow a moving target without a spring library, `THREE.MathUtils.damp(current, target, lambda, delta)` approaches it at the same speed on any refresh rate (lambda 4 to 10). It runs only inside a running loop, after `mixer.update()`, and stops under reduced motion.

**Scroll drives a clip; the clip does not run.** On a marketing page the scene renders on demand and GSAP's ScrollTrigger owns the scroll, so a clip tied to a section is a pose chosen by progress, not a playback. Start the action and pause it, so the mixer's clock never moves it; on each update, write `action.time` from the progress, call `mixer.update(0)` to sample that pose, and render once.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// gltf, scene, camera and renderer come from the scene's set-up
const mixer = new THREE.AnimationMixer(gltf.scene);
const clip = THREE.AnimationClip.findByName(gltf.animations, "Unfold") ?? gltf.animations[0];
const action = mixer.clipAction(clip).play();
action.paused = true;                              // the scroll sets the time, never the clock

const drive = { unfold: 0 };                       // 0 to 1, written by the scrub, read by the frame
let queued = false;
function frame() {
  queued = false;
  action.time = drive.unfold * clip.duration;
  mixer.update(0);                                 // sample the pose at action.time
  renderer.render(scene, camera);
}
const requestRender = () => {
  if (!queued) { queued = true; requestAnimationFrame(frame); }
};

gsap.to(drive, {
  unfold: 1,
  ease: "none",
  onUpdate: requestRender,
  scrollTrigger: { trigger: ".unfold", start: "top top", end: "bottom bottom", scrub: 1 },
});
requestRender();
```

| Rule | Value and reason |
|---|---|
| Paused action, written time (critical) | `play()`, then `paused = true`, then `action.time` and `mixer.update(0)` per change. A zero step samples exactly that time, at the start and at the very end alike |
| Not `mixer.setTime()` for scroll | It zeroes every action and steps the mixer forward: a repeating clip wraps to its first pose when progress reaches 1, and a `LoopOnce` clip that once reached its end is left disabled or frozen at frame 0 |
| Scrub as the house does | `ease: "none"`; `scrub: 1` where the page scrolls natively, `scrub: true` under ScrollSmoother ([GSAP with Three.js](motion-gsap.md#gsap-with-threejs)) |
| One number per trigger | Each trigger writes its own number in the shared object; the frame reads them. Two scrubs never write one action's time |
| Chapters | One clip mapped across a pinned chapter: progress 0 to 1 over the whole duration, or each band of progress to a time range. `subclip` only when chapters need their own actions |
| An idle clip as well | A page that also plays a looping clip keeps its loop running while visible with `mixer.update(timer.getDelta())`. The scrubbed action stays paused, so the delta moves only the idle one |
| Reduced motion | No scrub: set `action.time` to the pose the section is about (often the end), `mixer.update(0)`, render once |

**Under WebGPU.** Nothing here changes: the mixer, bones and morph weights are computed on the CPU and drive a model under either renderer.

## Shaders and TSL

Every new page's scene is drawn with a shader written for it (D8): what it draws and how to write it are [Shaders](shaders.md); where an effect may sit, which colours it takes and how much it moves are settled by the page's effect rules ([Shaders](scroll-3d.md#shaders)). This section is the mechanics of wiring one into three.js. Everything before the TSL subsection runs under `WebGLRenderer` only.

### Which material

| Material | What three.js adds | Use it for |
|---|---|---|
| `ShaderMaterial` | `#version 300 es`, precision, the matrices and `cameraPosition`, the attributes `position`, `normal`, `uv` (and `instanceMatrix` on an `InstancedMesh`), the tone-mapping and colour-space functions, and aliases that keep `attribute`, `varying`, `texture2D` and `gl_FragColor` compiling | Nearly every shader on a page |
| `RawShaderMaterial` | Your `defines`, and `#version 300 es` once `glslVersion` is set. No precision, matrices, attributes or output | A self-contained shader ported as it is |

| Rule | Value and reason |
|---|---|
| GLSL version | Leave `glslVersion` unset on a `ShaderMaterial`: `THREE.GLSL3` only removes the `gl_FragColor` alias. Set it on a `RawShaderMaterial` (critical): without it the source is GLSL ES 1.00, which has no `texture()` |
| Raw boilerplate | `precision highp float;`, `in`/`out`, your own `out vec4`, and each matrix declared as a `uniform`. The renderer fills matrices by name; never list them in `uniforms` |
| Names taken (critical) | In a `ShaderMaterial` never declare `position`, `normal`, `uv`, `modelViewMatrix` or `cameraPosition` yourself: a second declaration does not compile |
| Opacity | `material.opacity` is never uploaded. Declare `uniform float uOpacity`, write it to alpha, set `transparent: true` |

### Feeding values in

`number` arrives as `float` (or `int`), `Vector2`/`3`/`4` as `vec2`/`3`/`4`, `Color` as `vec3`, `Matrix3`/`4` as `mat3`/`4`, `Texture` as `sampler2D`, and an array as `float uName[4]` or `vec3 uName[4]`.

| Rule | Value and reason |
|---|---|
| Update by value | Assign `uniforms.uName.value`, or mutate a vector in place with `.value.set(…)`. Uploaded with the next draw; never a recompile |
| Defines recompile | Changing `material.defines` needs `material.needsUpdate = true` and builds a new program, a visible hitch. Vary per-frame behaviour with a uniform |
| Share by reference | Materials holding the same `{ value }` object move together. `material.clone()` copies uniforms and breaks the link |
| Time from the frame's Timer | One `THREE.Timer` per page; `timer.update(now)` once at the top of the frame, then `uTime.value = timer.getElapsed()`. Under reduced motion stop writing it and the picture holds |
| Colours from tokens | `THREE.Color` converts to the linear working space on the way in. It parses hex, `rgb()` and `hsl()`, not `oklch()`: resolve such a token to sRGB first (paint it into a 1×1 canvas and read the pixel) |

### Matching the scene's colour

**A ShaderMaterial writes exactly what it computes.** Built-in materials end with tone mapping and the conversion to the output colour space; a custom one does only when its fragment shader ends with the same two chunks. Without them a colour uniform, which holds linear values, reaches the screen unencoded, and mid-tones come out darker than the same hex in CSS.

| Rule | Value and reason |
|---|---|
| The two chunks | `#include <tonemapping_fragment>` then `#include <colorspace_fragment>`, last in `main()`, each on its own line. The first applies `renderer.toneMapping`; the second encodes to `renderer.outputColorSpace` |
| Grounds that meet HTML | `toneMapped: false` where the colours must equal the page's CSS; keep the colour-space chunk |
| Inside a composer | Rendering into a buffer, both chunks leave colour linear and `OutputPass` encodes at the end: one shader serves both cases |
| Textures | A colour image: `texture.colorSpace = THREE.SRGBColorSpace`, decoded when sampled. Noise and data maps keep `NoColorSpace`. A `VideoTexture` is not decoded in a custom shader: `sRGBTransferEOTF(texture(uVideo, vUv))` |
| Banding | Soft gradients band in 8 bits: `dithering: true`, `#include <common>` and `#include <dithering_pars_fragment>` above `main()`, `#include <dithering_fragment>` last |

A ground with all of it, its time fed from the frame's Timer:

```ts
import * as THREE from "three";

const uniforms = {
  uTime: { value: 0 },
  uLow: { value: new THREE.Color("#0b1020") },
  uHigh: { value: new THREE.Color("#3355ff") },
};
const ground = new THREE.ShaderMaterial({
  uniforms,
  toneMapped: false,                    // both stops stay the page's own colours
  dithering: true,
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    #include <common>
    #include <dithering_pars_fragment>
    uniform float uTime;
    uniform vec3 uLow, uHigh;
    varying vec2 vUv;
    void main() {
      float bend = sin(vUv.x * 2.5 + uTime * 0.15) * 0.06;
      gl_FragColor = vec4(mix(uLow, uHigh, smoothstep(0.0, 1.0, vUv.y + bend)), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <dithering_fragment>
    }`,
});

const timer = new THREE.Timer();
timer.connect(document);
renderer.setAnimationLoop((now) => {
  timer.update(now);
  uniforms.uTime.value = timer.getElapsed();
  renderer.render(scene, camera);
});
```

### Patterns a page uses

| Pattern | How | Watch |
|---|---|---|
| Gradient or noise ground | Token colours mixed by `vUv.y`, the line bent by a slow sine or noise (above) | `mix()` blends in linear light, not OKLab: compute the middle stop in OKLab on the page and pass it as a third colour |
| Fresnel rim | `pow(1.0 - dot(n, v), 3.0)`, n the normal and v the direction to the camera, both in view space | `normalMatrix * normal` against `cameraPosition` mixes spaces and the rim slides as the camera turns |
| Dissolve | `discard` where noise is below `uProgress`; glow in a thin band just above | Drive `uProgress` from a timeline; the noise image is data (`NoColorSpace`) |
| Vertex displacement | Move `position` along `normal` | Needs segments (128 × 128 is 32,768 triangles); normals stay the old ones; the raycaster and culling never see the move |

The last three together:

```glsl
// vertex
uniform float uTime;
varying vec3 vNormal;
varying vec3 vToCamera;
varying vec2 vUv;

void main() {
  vec3 moved = position + normal * sin(position.y * 4.0 + uTime) * 0.05;
  vec4 viewPosition = modelViewMatrix * vec4(moved, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vToCamera = -viewPosition.xyz;            // the camera is the origin of view space
  vUv = uv;
  gl_Position = projectionMatrix * viewPosition;
}
```

```glsl
// fragment
uniform vec3 uBase;
uniform vec3 uRim;
uniform float uProgress;                    // -0.06 whole, 1.0 gone
uniform sampler2D uNoise;
varying vec3 vNormal;
varying vec3 vToCamera;
varying vec2 vUv;

void main() {
  float n = texture(uNoise, vUv).r;
  if (n < uProgress) discard;
  float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vToCamera)), 0.0), 3.0);
  float edge = 1.0 - smoothstep(uProgress, uProgress + 0.06, n);   // 1 right at the cut
  gl_FragColor = vec4(uBase + uRim * (rim + edge * 2.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
```

### Per-copy values on instances

**One value per copy is an `InstancedBufferAttribute`,** declared in the shader by hand. The shader must apply `instanceMatrix` itself (critical): without it every copy draws at the mesh's own position.

```ts
const count = 400;
const tile = new THREE.PlaneGeometry(0.1, 0.1);
const phase = new Float32Array(count).map(() => Math.random() * Math.PI * 2);
tile.setAttribute("aPhase", new THREE.InstancedBufferAttribute(phase, 1));

const tiles = new THREE.InstancedMesh(tile, new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 } },
  vertexShader: /* glsl */ `
    attribute float aPhase;
    uniform float uTime;
    void main() {
      vec3 p = position + vec3(0.0, 0.0, sin(uTime + aPhase) * 0.05);
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    void main() {
      gl_FragColor = vec4(1.0);
      #include <colorspace_fragment>
    }`,
}), count);
// after tiles.setMatrixAt(i, matrix) for each copy:
tiles.instanceMatrix.needsUpdate = true;
tiles.computeBoundingSphere();              // culling bounds from the instance matrices
```

If the shader moves copies beyond those bounds, set `tiles.frustumCulled = false`.

### Editing a built-in material

**`onBeforeCompile` edits a built-in material's source and keeps the rest:** lights, shadows, environment, fog. It suits one change to a lit model, a sway or a tint by height.

```ts
const uTime = { value: 0 };                 // shared: write uTime.value in the loop

function swaying(strength: number) {
  const material = new THREE.MeshStandardMaterial({ color: 0x9fb4ff, roughness: 0.5 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = "uniform float uTime;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
       transformed.x += sin(position.y * 3.0 + uTime) * ${strength.toFixed(3)};`,
    );
  };
  material.customProgramCacheKey = () => `swaying-${strength}`;
  return material;
}
```

| Rule | Value and reason |
|---|---|
| Cache key (critical) | The default key is the callback's source text, identical for every `strength` above. Without a `customProgramCacheKey` per variant, every material gets the first one's program |
| When it runs | Once per program, before includes resolve: replace whole `#include <…>` lines |
| Injection points | Vertex: `begin_vertex` (declares `transformed`), `beginnormal_vertex` (`objectNormal`), `project_vertex` (`gl_Position`). Fragment: `color_fragment` (`diffuseColor`), `emissivemap_fragment` (`totalEmissiveRadiance`), `opaque_fragment` (`gl_FragColor`, before tone mapping) |
| Silent misses | A `replace()` that matches nothing reports nothing: check `includes(target)` while building. `output_fragment` is gone; `opaque_fragment` replaced it |

### The chunk library

`THREE.ShaderChunk` holds the chunks by name; read one (`THREE.ShaderChunk.begin_vertex`) before replacing it. `#include <name>` works in both shader materials. Useful: `common` (`PI`, `saturate`, `rand`), `packing` (depth helpers such as `perspectiveDepthToViewZ`) and the dithering pair. Keep your own helpers in a JS string interpolated into each source, leaving the global table alone.

### When a shader fails

**Errors surface when a program is first used, not when it compiles.** Catch them there and fall back to the still.

```ts
let broken = false;
renderer.debug.onShaderError = (gl, program, vertexShader, fragmentShader) => {
  broken = true;                            // replaces the default console report
  console.error(gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertexShader), gl.getShaderInfoLog(fragmentShader));
};

await renderer.compileAsync(scene, camera); // compiles before the first visible frame
renderer.render(scene, camera);             // first use: errors are reported here
if (broken) renderer.setAnimationLoop(null); // and the page shows its still
```

The handler runs only while `renderer.debug.checkShaderErrors` is `true`, the default. To see a value, write it out as colour: `vec4(vUv, 0.0, 1.0)` for UVs, `vec4(vNormal * 0.5 + 0.5, 1.0)` for normals; scale anything that can pass 1.

### TSL: one source for both backends

**TSL builds a shader from JavaScript calls.** `uv()`, `mix()`, `uniform()` and the rest each return a node; three.js compiles the graph to WGSL on `WebGPURenderer`'s WebGPU backend and to GLSL on its WebGL 2 backend, which it falls back to by itself where the browser has no WebGPU. One source, both backends. It belongs to `WebGPURenderer` alone: the classic `WebGLRenderer` draws no node material, and `WebGPURenderer` draws no `ShaderMaterial` and never calls `onBeforeCompile`.

| Rule | Value and reason |
|---|---|
| Choose TSL when | The page already runs `WebGPURenderer` (compute particles, the node post pipeline), or the effect must survive a move to it. One effect with no other WebGPU need stays on `WebGLRenderer` and GLSL: a smaller bundle, and every add-on works |
| Imports and start | Renderer, node materials and core classes from `three/webgpu`, in place of `three` in that module; TSL from `three/tsl`. `await renderer.init()` before the first render |
| Slots, not strings | `colorNode`, `emissiveNode`, `opacityNode`, `positionNode` on `MeshBasicNodeMaterial` (unlit) or `MeshStandardNodeMaterial` (lit: the `onBeforeCompile` case). `fragmentNode` replaces the whole output. Tone mapping and colour space are applied for you |
| Displacement | `positionNode` built on `positionLocal`, which already carries instancing and skinning |
| Time | The `time` node never stops. A motion that must pause, scrub or hold under reduced motion takes its own `uniform(0)` fed from the Timer |
| Functions | Reusable logic as `Fn(([a, b]) => …)`, compiled for both backends; `glslFn` and `wgslFn` each run on one only. `await renderer.debug.getShaderAsync(scene, camera, mesh)` shows the generated source |

```ts
import * as THREE from "three/webgpu";
import { color, mix, mx_noise_float, normalView, positionViewDirection, uniform, uv, vec3 } from "three/tsl";

const renderer = new THREE.WebGPURenderer({ antialias: true });
await renderer.init();                      // WebGPU, or WebGL 2 where it is missing

const uTime = uniform(0);                   // fed from the Timer, so it can stop
const low = uniform(new THREE.Color("#0b1020"));
const high = uniform(new THREE.Color("#3355ff"));

// A ground: the gradient line bent by slow noise
const ground = new THREE.MeshBasicNodeMaterial();
const bend = mx_noise_float(vec3(uv().mul(2), uTime.mul(0.05))).mul(0.12);
ground.colorNode = mix(low, high, uv().y.add(bend).saturate());

// A rim on a lit object (lights not shown): brighter where the surface turns away
const shell = new THREE.MeshStandardNodeMaterial({ color: 0x1a2240, roughness: 0.4 });
const facing = normalView.dot(positionViewDirection).saturate();
shell.emissiveNode = color(0x8fb4ff).mul(facing.oneMinus().pow(3));

// in the loop, after timer.update(now): a new value, no recompile
uTime.value = timer.getElapsed();
```

## Post-processing

**Every pass redraws the whole canvas.** A 1,440 × 900 canvas at pixel ratio 2 holds 5.2 million pixels, and each full-screen pass reads and writes all of them every frame, on top of the scene. Most of what a pass would add to a marketing page is cheaper elsewhere: a vignette or grain as a CSS layer over the canvas, depth of field as a blurred backdrop, ambient occlusion baked into the model's textures. Reach for a composer when the look cannot exist without one; glow on emissive parts is the usual case.

### The chain

```ts
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const phone = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // before the composer copies it
renderer.toneMapping = THREE.ACESFilmicToneMapping;

const composer = new EffectComposer(renderer);              // half-float buffers
composer.addPass(new RenderPass(scene, camera));
// strength, radius, threshold: only what is brighter than 1 glows. addPass sizes it
composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.6, 0.4, 1));
composer.addPass(new OutputPass());

function resize(width: number, height: number) {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
  composer.setSize(width, height);                          // every pass, ratio included
}

renderer.setAnimationLoop(() => {
  if (phone) renderer.render(scene, camera);                // no post until measured on a phone
  else composer.render();
});
```

| Rule | Value and reason |
|---|---|
| One composer (critical) | Created once beside the renderer. `composer.render()` replaces `renderer.render()`; calling both draws the scene twice, and the second call wipes the effects |
| First and last (critical) | `RenderPass` first, `OutputPass` last. The buffers are half-float and linear; `OutputPass` applies `renderer.toneMapping`, `toneMappingExposure` and `outputColorSpace` once. Without it the image is dark and untoned |
| Order between | What reads the scene's geometry (ambient occlusion, outline), then light (bloom), then lens (depth of field), then grade (film, vignette, LUT), then `SMAAPass`. `FXAAPass` is the one pass after `OutputPass`: it wants sRGB input |
| Skipping | `pass.enabled = false` drops a pass without rebuilding the chain |
| Pixel ratio | The composer reads the renderer's ratio once, when it is built; change it later with `composer.setPixelRatio()`. With post on, 1.5 is often indistinguishable from 2 at a little over half the pixels |
| Resize | `renderer.setSize`, then `composer.setSize(w, h)`, which resizes every pass. Never size a pass by hand: `addPass` and `setSize` overwrite it |
| Antialiasing | `antialias: true` does not reach the composer's buffers. Pass your own `new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 })` as the composer's second argument, or add `SMAAPass` |
| An empty chain costs | `RenderPass` plus `OutputPass` alone is one full-screen pass more than `renderer.render()`. With no effect on, render directly |
| Clean-up | `composer.dispose()` frees its own buffers, not the passes: call `dispose()` on each pass as well |
| Opaque is simplest | Give the scene a background equal to the page's colour token rather than carrying alpha through the chain; if a post-processed canvas must stay transparent, check every pass by eye |

### Glow on some parts only

**Threshold (the page default).** The buffers are half-float, so values above 1 survive until `OutputPass`. With the threshold at 1, only what is pushed past it glows: `emissiveIntensity` of 2 to 4 on the parts that should, or a `MeshBasicMaterial` colour set above 1 (`color.setRGB(3, 2.4, 1.2)`). Ordinary surfaces stay under 1 at moderate light intensities. One composer, no second render.

**Layers (exact).** When a surface must glow whatever its brightness: enable a bloom layer on those meshes (`layers.enable(1)`; `set` would drop them from layer 0 and the camera), render a second composer off screen (`renderToScreen = false` on the composer, not the pass) with every other mesh's material swapped for black and `scene.background` set to `null`, restore, then add its `renderTarget2.texture` into the main chain with a `ShaderPass`. The scene is drawn twice a frame; on a page that is seldom worth it.

### The heavy three: focus blur, occlusion, outline

```ts
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { OutlinePass } from "three/addons/postprocessing/OutlinePass.js";

// Three separate options: a page takes one at most
const ao = new GTAOPass(scene, camera, 1, 1);               // sized by the composer
ao.updateGtaoMaterial({ radius: 0.25 });                    // world units: match the model's scale
composer.insertPass(ao, 1);                                 // straight after RenderPass

const outline = new OutlinePass(new THREE.Vector2(1, 1), scene, camera);
outline.selectedObjects = [subject];                        // swap the array on hover
outline.visibleEdgeColor.set("#ffffff");
composer.insertPass(outline, 1);

const lens = new BokehPass(scene, camera, { focus: 5, aperture: 0.025, maxblur: 0.01 });
composer.insertPass(lens, composer.passes.length - 1);      // just before OutputPass
lens.uniforms.focus.value = camera.position.distanceTo(subject.position); // refocus as the camera moves
```

| Pass | Cost | On a page instead |
|---|---|---|
| `BokehPass` (depth of field) | Renders the scene's depth again, then a wide blur | A blurred picture behind a transparent canvas, or the backdrop blurred in CSS |
| `GTAOPass` (ambient occlusion; `SSAOPass` and `SAOPass` are older and noisier) | Renders depth and normals again, many samples, then a denoise. Place it straight after `RenderPass` | AO baked into the model's textures (a glTF `aoMap`), or a soft contact-shadow plane under the subject |
| `OutlinePass` | Renders the selected objects into masks, then blurs the edges | A tint on hover through `emissive`, or a shell: a copy of the mesh with `side: THREE.BackSide`, scaled by 1.03, in a basic material |

### The rest, a line each

| Pass | Note |
|---|---|
| `FilmPass(intensity, grayscale)` | Grain that moves with the composer's own clock. A CSS noise layer is the cheaper grain |
| `AfterimagePass(damp)` | Trails from the previous frames |
| `HalftonePass({ shape, radius, … })` | Print dots; a halftone ground is better as a still shader |
| `RenderPixelatedPass(size, scene, camera)` | Renders the scene itself: it replaces `RenderPass` |
| `LUTPass` | A colour grade from a 3D LUT (`LUTCubeLoader`) |
| `SMAAPass()`, `FXAAPass()` | Edge smoothing. No size arguments: the composer sizes them |
| `ShaderPass(VignetteShader)`, `ShaderPass(ColorCorrectionShader)` | Small grades. A vignette is a CSS radial gradient for free |
| `GlitchPass` | Flashes the whole frame: never on a page |

### Writing your own pass

**A `ShaderPass` wraps any shader object** whose `tDiffuse` uniform receives the previous pass's image. Keep it before `OutputPass` while it works in linear light. A colour split that grows towards the edges:

```ts
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";

const split = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uAmount: { value: 0.004 } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uAmount;
    varying vec2 vUv;
    void main() {
      vec2 away = (vUv - 0.5) * uAmount;     // zero at the centre
      vec4 base = texture(tDiffuse, vUv);
      gl_FragColor = vec4(texture(tDiffuse, vUv + away).r, base.g, texture(tDiffuse, vUv - away).b, base.a);
    }`,
});
composer.insertPass(split, composer.passes.length - 1); // just before OutputPass
```

### What the renderer does alone

| Effect | How |
|---|---|
| Tone mapping and exposure | `renderer.toneMapping` (`ACESFilmicToneMapping`, `AgXToneMapping`, `NeutralToneMapping`) and `renderer.toneMappingExposure` |
| Antialiasing | `antialias: true` in the constructor |
| Depth haze | `scene.fog` |
| A soft backdrop | `scene.backgroundBlurriness` with an environment map as `scene.background` |
| Passes on the renderer | `renderer.setEffects([pass])` runs ordinary passes after a plain `renderer.render()`. It needs `new THREE.WebGLRenderer({ outputBufferType: THREE.HalfFloatType })`; tone mapping and colour space follow the effects by themselves, so no `OutputPass` or `FXAAPass` goes in the list, and `antialias` still works. Passes get no frame time here: `FilmPass` grain stops |
| Vignette, grain, colour wash | A CSS layer over the canvas: no GPU pass at all |

**Under WebGPU** the composer does not run. Post-processing is a node graph on `THREE.RenderPipeline` (named `PostProcessing` until r183): `pass(scene, camera)` renders the scene, effect nodes come from `three/addons/tsl/display/`, and `pipeline.render()` replaces `renderer.render()`. It follows `renderer.setSize`, and the renderer's own `antialias` reaches the scene pass. Selective bloom needs no layers: add `emissive` to the pass's outputs with `scenePass.setMRT(mrt({ output, emissive }))` and bloom `scenePass.getTextureNode("emissive")` alone.

```ts
import * as THREE from "three/webgpu";
import { pass } from "three/tsl";
import { bloom } from "three/addons/tsl/display/BloomNode.js";

const pipeline = new THREE.RenderPipeline(renderer);
const scenePass = pass(scene, camera);
const sceneColor = scenePass.getTextureNode("output");
pipeline.outputNode = sceneColor.add(bloom(sceneColor, 0.6, 0.4, 1)); // bloom() is the glow alone
renderer.setAnimationLoop(() => pipeline.render());
```

### Cost on a page

| Rule | Value and reason |
|---|---|
| One or two passes (critical) | At most one or two effects between `RenderPass` and `OutputPass` on a page. Bloom alone is a dozen draws at shrinking sizes; AO and depth of field each draw the scene again |
| Phones (critical) | Off on phones (the coarse-pointer or narrow query) and render directly, unless a measurement on a real mid-range phone shows the frame inside budget. Phone GPUs run about a tenth of a desktop's fill rate |
| Measure, then keep | Frame time with and without the composer, on the slowest device that will see it. A pass that costs more than a few milliseconds there comes out |
| Fallback | The still image covers a phone, reduced motion and a missing WebGL, as for any scene; post never changes what the still must show |
| Stopped means stopped | The composer renders only inside the loop, and the loop stops off screen and in a hidden tab ([Renderer, colour and the frame](#renderer-colour-and-the-frame)) |

## Picking and controls

**Picking turns a pointer on the canvas into the object under it.** A ray goes from the camera through the pointer's position; the raycaster returns what it crosses, nearest first. Controls move the camera from pointer input. On a page both live inside a scrolling document, and the document must keep scrolling.

### One ray per frame

```ts
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const canvas = renderer.domElement;
let inside = false;
let dirty = false;
let hovered: THREE.Object3D | null = null;

canvas.addEventListener("pointermove", (event) => {
  const box = canvas.getBoundingClientRect();
  pointer.set(
    ((event.clientX - box.left) / box.width) * 2 - 1,
    -((event.clientY - box.top) / box.height) * 2 + 1,   // screen y grows downwards
  );
  inside = dirty = true;
});
canvas.addEventListener("pointerleave", () => { inside = false; dirty = true; });

function pick() {                            // once per frame, before render
  if (!dirty) return;
  dirty = false;
  let next: THREE.Object3D | null = null;
  if (inside) {
    raycaster.setFromCamera(pointer, camera);
    next = raycaster.intersectObjects(targets, true)[0]?.object ?? null;
  }
  if (next === hovered) return;
  hovered = next;
  canvas.style.cursor = hovered ? "pointer" : "";
}
```

| Rule | Value and reason |
|---|---|
| One raycaster (critical) | One `Raycaster` and one `Vector2`, created once outside every handler. The handler stores the pointer; the loop casts at most once a frame, and only when the pointer or the camera moved (`pointermove` can fire several times a frame) |
| Normalised device coordinates (critical) | From the canvas's own rectangle, never the window: the canvas sits in a column and the page scrolls. x runs -1 to 1 left to right; y is flipped, 1 at the top. Without the minus, hits mirror vertically |
| Models | `intersectObjects(targets, true)`: a loaded model's geometry lives on child meshes (recursive is the default; pass it anyway). The list holds the meshes that respond, never `scene.children` |
| A proxy for heavy models | Raycasting a 200,000-triangle model is CPU work on every move. Pick against a simple stand-in on its own layer: `proxy.layers.set(1)` keeps the camera (layer 0) from drawing it, `raycaster.layers.set(1)` tests only that layer. The raycaster ignores `visible`, so layers are the switch |
| What it cannot see | Displacement done in a shader. Back faces, unless the material is `DoubleSide`. Points and lines need `raycaster.params.Points.threshold` and `Line.threshold` in world units |
| The hit | `object`, `point` (world), `distance`, `uv`, `face.normal` (object space), and `instanceId` on an `InstancedMesh` |
| A camera that moves | When scroll or a timeline moves the camera, set `dirty` too: the object under a still pointer has changed |

**Hover feedback** is the cursor on the canvas: `pointer` on a hit, the default on a miss, written only when the hovered object changes. A highlight (an `emissive` tint) may go with it; never a hover effect that hides information a touch visitor cannot reach.

**Touch** has no hover. One set of pointer listeners serves a mouse, a pen and a finger alike; the old `touchstart`/`touchmove` pair adds nothing. A tap is a click, so whatever hover reveals, a tap must reveal too. Never call `preventDefault()` in a pointer handler on a canvas the page scrolls past: the swipe would stop scrolling.

**A click is not a drag.** Under orbit controls every drag ends in a `pointerup` on an object. Store the `pointerdown` position and treat the release as a click only when the pointer moved less than 6 px.

### OrbitControls on a page

```ts
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const controls = new OrbitControls(camera, canvas);
controls.enableZoom = false;                 // the wheel scrolls the page
controls.enablePan = false;
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minPolarAngle = Math.PI / 3;        // never under the subject
controls.maxPolarAngle = Math.PI / 2;
controls.minAzimuthAngle = -Math.PI / 4;     // the front stays in view
controls.maxAzimuthAngle = Math.PI / 4;
controls.cursorStyle = "grab";
canvas.style.touchAction = "pan-y";          // after construction: vertical swipes scroll
controls.addEventListener("start", () => { controls.autoRotate = false; });

// in the loop, every frame, with or without input:
controls.update(timer.getDelta());
```

| Rule | Value and reason |
|---|---|
| Zoom off (critical) | `enableZoom = false`. With zoom on, the controls cancel every wheel event over the canvas and the page stops scrolling under the pointer, with no sign why |
| Touch scrolling (critical) | The controls set `touch-action: none` on the canvas, so a phone cannot scroll past it. Either no controls on coarse pointers (the still or a fixed view stands in), or `touch-action: pan-y` set after construction: vertical swipes scroll the page, horizontal drags turn the subject |
| Pan off | `enablePan = false`: panning slides the subject out of its frame |
| Damping | `enableDamping = true`, `dampingFactor` 0.05 to 0.1, and `controls.update(delta)` every frame: with damping on, the camera moves only inside `update` |
| Limits | Polar limits keep the camera off the underside; azimuth limits keep a product's front in view. `minDistance` and `maxDistance` matter only with zoom on |
| Auto-rotate | `autoRotate` with `autoRotateSpeed` 1 is one turn a minute when `update` gets the frame's delta. Off under reduced motion; stop it on the first `start` event |
| Affordance and keyboard | `cursorStyle = "grab"`. `listenToKeyEvents(canvas)` (with `tabIndex = 0`) gives arrows to pan and shift-arrows to rotate; with pan off, buttons that move to set views are the keyboard path |
| A scripted camera | While a timeline moves the camera, `controls.enabled = false`, and keep `controls.target` where the camera looks, or the next `update` swings it back |
| Clean-up | `controls.dispose()` removes its listeners |

### Gizmos and dragging

**TransformControls** is an editor's gizmo for moving, turning and scaling one object; a page needs it only in a configurator demo. The controls are not an object: `scene.add(transform.getHelper())` adds the gizmo, `transform.attach(mesh)` picks the target, `setMode("translate" | "rotate" | "scale")`, and a `dragging-changed` listener sets `orbit.enabled = !event.value` so the two do not fight.

**DragControls** moves objects straight from the pointer: `new DragControls(objects, camera, canvas)`, then `dragstart`, `drag` and `dragend` events. Clamp the position in `drag` so a piece stays in its frame. `recursive` (default true) picks child meshes; `transformGroup = true` moves the outermost group instead. Both these controls also set `touch-action: none` on the canvas.

### Choosing an object

**One selected object at a time** on a page: a click (by the 6 px rule) sets it, a click on empty space or Escape clears it, and the highlight is the same tint or outline as hover, stronger. Give it a keyboard path: the same choices as buttons in the HTML beside the canvas.

**Box selection** suits tools, not pages. `SelectionBox(camera, scene)` from `three/addons/interactive/SelectionBox.js` returns the objects whose centres fall inside a rectangle given as two corners in normalised coordinates (`startPoint`, `endPoint`, then `select()`); `SelectionHelper(renderer, "class-name")` draws the rectangle as a `div` that the page styles.

### From 3D to the page and back

**`project` takes a world point to normalised device coordinates; `unproject` goes back.** A label over a 3D point stays HTML (readable, selectable, in the accessibility tree) and follows the point:

```ts
const anchor = new THREE.Vector3();
const label = document.querySelector<HTMLElement>("#label-battery")!; // absolute, top-left of the canvas's box

function placeLabel() {                      // after renderer.render(): the camera's matrices are current
  marker.getWorldPosition(anchor).project(camera);
  const x = (anchor.x * 0.5 + 0.5) * canvas.clientWidth;
  const y = (-anchor.y * 0.5 + 0.5) * canvas.clientHeight;
  label.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
  label.style.visibility = anchor.z > 1 ? "hidden" : "visible"; // behind the camera or past the far plane
}
```

| Rule | Value and reason |
|---|---|
| Behind the camera | After `project`, `z` above 1 means behind the camera or beyond the far plane: hide the label |
| Hidden behind the model | A label on the far side of the subject still projects. Raycast from the camera towards the anchor and hide the label when something nearer is hit |
| Many labels | `CSS2DRenderer` and `CSS2DObject` (`three/addons/renderers/CSS2DRenderer.js`) do the projection and hiding for every label; size and render it beside the WebGL renderer |
| Screen to world | `raycaster.setFromCamera(ndc, camera)` then `raycaster.ray.intersectPlane(plane, out)`, which returns `null` when the ray misses. Or `new THREE.Vector3(x, y, 0.5).unproject(camera)` for a point between the near and far planes |
| Matching the layout | At distance d from a perspective camera, the visible height in world units is `2 * d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))`. Divide the canvas height in pixels by it to size an object to an HTML box |

**Under WebGPU** none of this changes: the raycaster and every control are renderer-neutral. A `positionNode` displacement is as invisible to the raycaster as a GLSL one, so pick against an undisplaced stand-in.

## Performance

Measure, then cut in the order the numbers name. The page-wide limits (live contexts, canvas size, model weight, fallbacks) are in [Performance](performance.md#canvas-webgl-and-shader-cost); this section is how a Three.js scene stays inside them.

**Measure first**

| Rule | Value and reason |
|---|---|
| Read `renderer.info` after `render()` | `info.render.calls` (draw calls), `info.render.triangles`, `info.memory.geometries`, `info.memory.textures` and `info.programs.length`. The render counters reset at the start of every `render()`, so read them after it. With several renders a frame, set `info.autoReset = false` and call `info.reset()` once a frame after the last |
| Memory counters are counts | `info.memory` counts uploaded geometries and textures, not bytes; the bytes are worked out below. Each falls when the matching `dispose()` runs, which makes them the check that cleanup worked |
| Frame time, not frames a second | Measure milliseconds per frame while something moves. A frame-rate counter stops at the display's rate and hides the headroom, and under on-demand drawing it reads low at rest, which is the point |
| The browser's performance panel | Record a scroll through the scene with the CPU slowed four times. Read the main-thread work in each frame and the GPU track; long tasks during load are usually the library parsing or a shader compiling |
| Real, modest hardware | A cheap laptop's integrated graphics and a mid-range phone, never the development machine; desktop and phone GPUs differ by about ten to one |
| An overlay in development only | `three/addons/libs/stats.module.js` draws a live panel. It never ships |

```ts
import * as THREE from "three";

/** Development only: wraps the draw and logs the median and slowest 5% of 120 renders. */
export function measuredDraw(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
  const times: number[] = [];
  return () => {
    const start = performance.now();
    renderer.render(scene, camera);
    times.push(performance.now() - start); // CPU time only; the GPU's share is on the panel's GPU track
    if (times.length < 120) return;
    times.sort((a, b) => a - b);
    const { calls, triangles } = renderer.info.render; // read after render(): it resets at the start
    console.info(
      `render ${times[60].toFixed(2)} ms median, ${times[114].toFixed(2)} ms slowest 5%;`,
      `${calls} calls, ${triangles} triangles, ${renderer.info.memory.textures} textures`,
    );
    times.length = 0;
  };
}
```

Pass it as the `draw` of the on-demand loop while measuring.

**Draw calls**

Each visible mesh is one draw call, or one per geometry group when it carries an array of materials. A transparent material with `side: THREE.DoubleSide` draws twice, back faces then front, unless `forceSinglePass` is set; and while a material with `transmission` above 0 is in view, the opaque scene is drawn a second time behind it. Shadow-casting lights draw their casters again, too.

| Lever | When |
|---|---|
| Merge | Static meshes that share a material become one geometry (`mergeGeometries` from `three/addons/utils/BufferGeometryUtils.js`) and one call. The merged mesh is culled as a whole, so merge by cluster, not the whole scene |
| Instance | 50 or more copies of one geometry and material: `THREE.InstancedMesh`, one call. After moving instances, set `instanceMatrix.needsUpdate = true` and recompute its bounding sphere |
| Batch | Many different geometries sharing one material: `THREE.BatchedMesh`, culled and sorted per instance, one multi-draw where the browser supports it |
| Cull | Leave `frustumCulled` on. After editing vertices on the CPU, call `geometry.computeBoundingSphere()`, or a stale sphere hides a mesh still in view. Turn culling off only on the one mesh a vertex shader displaces |

All four are covered in full in [Geometry and many objects](#geometry-and-many-objects).

**GPU memory**

Textures dominate. An uncompressed texture costs 4 bytes a pixel, and a third more for its mipmaps: a 2048 by 2048 colour map is about 22 MB on the GPU, a 1024 map about 5.6 MB, a 4096 map about 89 MB, whatever its file weighed. A 300 KB JPEG still costs its full size once uploaded.

- **KTX2 stays compressed on the GPU.** A Basis Universal file is transcoded to a format the GPU reads directly (BC7, ASTC, ETC2 and others) and keeps 1 byte a pixel or less, against 4. Making the files is covered in [Shrinking models](#shrinking-models).
- **Size each map for its size on screen.** A texture never shown larger than 800 CSS pixels at ratio 2 needs 2048 at most; most need 1024. Mipmaps handle distance.
- **Dispose what leaves** (Cleanup above), and confirm `info.memory.textures` falls to its baseline afterwards.

**Fill rate**

Fill rate is the cost of shading pixels, and it often decides a page scene.

| Rule | Value and reason |
|---|---|
| Pixel ratio | Pixels shaded grow with the square of the ratio: a 3x screen shades 2.25 times as many as a 2x one for no visible gain. Cap at 2 and at the canvas-size limit (Renderer above) |
| Overdraw | Transparent surfaces are drawn back to front and cannot hide each other, so every layer shades its pixels again. A full-frame transparent plane shades the whole canvas once more. Prefer opaque materials, cut-outs with `alphaTest`, and few, small transparent quads. `renderer.info` does not show overdraw; only frame time does |
| Expensive materials | `MeshPhysicalMaterial` with transmission or clearcoat costs most per pixel; `MeshStandardMaterial` less; `MeshBasicMaterial` almost nothing. Use the cheap ones for small, far and background objects |
| Post-processing | Each full-screen pass shades the whole canvas again; bloom is several passes. Count every pass in the frame budget ([Post-processing](#post-processing)) |
| Shadow maps | One shadow-casting light, a map of 2048 at most, and a shadow camera fitted tightly to the casters. For a scene that does not move, draw the map once: `renderer.shadowMap.autoUpdate = false`, then `renderer.shadowMap.needsUpdate = true` whenever it must be redrawn |
| Step down when slow | Once frames run long (over about 22 ms) for a third of a second while something moves, lower the pixel-ratio cap a step and refit (below). The house thresholds are in [Performance](performance.md#canvas-webgl-and-shader-cost) |

```ts
/** Feed it every frame's delta in seconds; it lowers the cap after 20 long frames in a row. */
export function stepDown(refit: (ratioCap: number) => void) {
  let ratioCap = 2;
  let longFrames = 0;
  return (dt: number) => {
    longFrames = dt > 0.022 ? longFrames + 1 : 0;
    if (longFrames < 20 || ratioCap <= 1) return;
    ratioCap = Math.max(1, ratioCap - 0.25);
    longFrames = 0;
    refit(ratioCap); // setPixelRatio(min(devicePixelRatio, ratioCap, size budget)), then setSize
  };
}
```

**CPU work in the loop**

| Rule | Value and reason |
|---|---|
| No allocation per frame (critical) | A `new THREE.Vector3()`, array or closure made in the loop becomes garbage, and collecting it shows as a regular hitch. Keep scratch vectors, matrices and quaternions at module level and reuse them |
| No layout reads | `getBoundingClientRect()` or `offsetWidth` in the loop forces the browser to lay out the page mid-scroll. Take sizes from the `ResizeObserver` and progress from the scroll code |
| No searching per frame | No `traverse` or `getObjectByName` in the loop; find the meshes you animate once and keep references |
| Static stays static | `matrixAutoUpdate = false` on scenery (Scene above) |
| Raycast once a frame | From the last stored pointer position, inside the loop, against a short list, never in every `pointermove` ([Picking and controls](#picking-and-controls)) |
| No recompiles at run time | Changing `transparent`, `side`, `flatShading` or `vertexColors`, or adding or removing a map, builds a new shader program on the next frame. Prepare both versions up front and switch visibility or opacity instead |

```ts
import * as THREE from "three";

// Before: a new vector every frame, so garbage and, now and then, a hitch
// object.position.lerp(new THREE.Vector3(0, 1, 0), 1 - Math.exp(-4 * dt));

const rest = new THREE.Vector3(0, 1, 0); // made once

export function settle(object: THREE.Object3D, dt: number): void {
  object.position.lerp(rest, 1 - Math.exp(-4 * dt)); // the same motion, no allocation
}
```

**Shader compile stalls**

Programs compile the first time a material is drawn under conditions it has not met before, and that first frame freezes; on Windows, where Chrome translates shaders for Direct3D, a single compile can take hundreds of milliseconds. Compile while the poster still covers the canvas:

- **Build the whole scene first.** Lights, the environment, fog and shadow settings are compiled into every lit material's program; adding a light later recompiles all of them.
- **`await renderer.compileAsync(scene, camera)`** builds every program and resolves when they are ready, compiling in parallel where the browser allows. Plain `compile()` returns before they finish, so the next frame still waits.
- **Draw one frame while hidden.** Textures upload, and shadow programs build, on the first real render; doing it under the poster keeps that cost off the first visible frame.
- **Keep custom shader source small** ([Scroll and 3D](scroll-3d.md)): the Windows translator inlines every function call.

```ts
import * as THREE from "three";

/** The canvas starts at opacity 0 in CSS; [data-ready] fades it in over the poster. */
export async function reveal(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): Promise<void> {
  await renderer.compileAsync(scene, camera); // lights, environment and fog are already in the scene
  renderer.render(scene, camera); // a hidden first frame: textures upload here, not on screen
  renderer.domElement.dataset.ready = "true";
}
```

**A budget for one scene**

These are house targets for one scene on a marketing page, tested on a laptop's integrated graphics. Phones get the still unless the brief asks otherwise ([Performance](performance.md#canvas-webgl-and-shader-cost)).

| Item | Budget |
|---|---|
| First paint (critical) | The scene never delays it. The poster is in the markup at the scene's size; the library is fetched with a dynamic `import()` only when the section comes within about half a screen, and only after the page has appeared |
| The library | About 130 KiB gzipped for the core and `WebGLRenderer`, about 150 KiB with the glTF loader, about 210 KiB for the WebGPU build (measured on r186, minified). The page's whole script budget warns at 450 KiB |
| The model | Near 2 MB compressed, with a poster, as the page budget says |
| Draw calls | Under 100, ideally under 50 |
| Triangles | Under 500,000 on screen |
| Textures | 2048 at most per map, 1024 for most, about 100 MB of GPU memory in all; KTX2 where there are more than a few |
| Frame | The scene's own work under about 8 ms of a 16.7 ms frame while it moves, so scrolling and the page's other motion keep the rest |
| At rest | No frames drawn at all |
| Lights and passes | One shadow-casting light; one or two full-screen passes at most |

```ts
/** Ships with the page. three.js arrives only with ./scene, as the section nears the screen. */
export function mountWhenNear(host: HTMLElement): void {
  const still = matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px), (pointer: coarse)");
  if (still.matches) return; // the poster is the picture
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      near.disconnect();
      import("./scene")
        .then(({ mountScene }) => mountScene(host))
        .catch(() => host.setAttribute("data-scene-failed", "")); // the poster stays
    },
    { rootMargin: "50% 0px" }, // start half a screen early
  );
  near.observe(host);
}
```

**Under WebGPU**

The counters have other names: `renderer.info.render.drawCalls` is this frame's draw calls, while `info.render.calls` counts render passes since the page loaded, and `info.memory.total` estimates bytes (compressed textures are under-counted). `compileAsync` works the same way after `await renderer.init()`. The WebGPU build is about 80 KiB larger, gzipped, than the WebGL one; choose it only when the scene needs what it adds.

## React Three Fiber and drei

React Three Fiber writes the scene as React: `@react-three/fiber@9.8.x` over `three@0.186.1`, with helpers from `@react-three/drei@10.7.x`. Fiber 9 needs React 19, and drei 10 works only with fiber 9. Take it when the page is React and the scene loads a model or holds more than one object; for a single turning mesh the plain renderer in [Scroll and 3D](scroll-3d.md) is simpler. The page's rules do not change: one scene, a poster first, a demand loop, a pixel ratio of 2 at most, GSAP on the scroll.

**The Canvas**

| Rule | Value and reason |
|---|---|
| Size from the parent (critical) | `<Canvas>` fills its parent at 100% by 100% and measures it with a resize observer. Give the parent a size (an aspect box, or `absolute inset-0` inside one); a parent with no height draws nothing |
| `dpr={[1, 2]}` (critical) | Clamps the device's ratio between 1 and 2 and follows a move to another screen. Never above 2 |
| `frameloop="demand"` (critical) | A frame is drawn after a React change or a call to `invalidate()`, and at no other time. A change made outside React (a GSAP tween, a ref mutation) must call `invalidate()` or nothing repaints. At rest the scene costs nothing |
| `gl` | An object merges into fiber's defaults (`antialias: true`, `alpha: true`, `powerPreference: "high-performance"`); a renderer or a function replaces them. On a page pass `powerPreference: "default"` (decoration should not wake a laptop's second GPU) and `failIfMajorPerformanceCaveat: true` (a software-rendered context is refused, and the poster stays) |
| Transparent | `alpha` is on by default. Draw no `<color attach="background">`; the page's ground shows through |
| Camera | `camera={{ position: [0, 1.2, 6], fov: 45 }}`. Without it: fov 75 at z 5, looking at the origin. Fiber keeps aspect and projection in step with the canvas |
| Colour | Unlike plain Three.js, fiber turns on ACES filmic tone mapping; output stays sRGB. `flat` (no tone mapping) when unlit colours must match the brand's hex; `gl={{ toneMapping: NeutralToneMapping }}` keeps lit colours nearer their hex than ACES. Never `linear` (washed out) or `legacy` (colour management off for the whole Three.js module) |
| Shadows | Usually `ContactShadows` (below) instead of shadow maps. With shadow maps, `shadows="percentage"`; a bare `shadows` asks for `PCFSoftShadowMap`, deprecated since r182, and warns |
| The wheel scrolls the page (critical) | Fiber's own listeners are passive and never block scrolling. What does: `OrbitControls` (its wheel handler cancels the scroll unless `enableZoom={false}`, and it sets `touch-action: none`), drei's `ScrollControls`, and any `onWheel` that prevents the default. A scene with no handlers takes `style={{ pointerEvents: "none" }}`, so wheel, touch and clicks all belong to the page |
| A canvas behind content | A canvas fixed behind the page takes `eventSource` (a ref to the page's wrapper) and `eventPrefix="client"`. Fiber then turns pointer events off on its own wrapper: links and text above stay usable and the wheel reaches the page. `"client"` is right only when the canvas's top-left corner is the viewport's |
| Failure | A renderer that cannot be made (no WebGL 2, a refused context) is thrown out of the Canvas on its next render, and so is an error inside the scene (a model that 404s). An error boundary around the Canvas catches both and leaves the poster |

**The scene as JSX**

- **Every Three.js class is an element,** camel-cased: `<mesh>`, `<boxGeometry>`, `<meshStandardMaterial>`. Props set properties through the property's own `set()`, so `position={[0, 1, 0]}` and `color="#d8d4cc"` work; dashed props reach inside, as in `rotation-y` and `material-opacity`.
- **`args` are the constructor's arguments.** Changing them rebuilds the object, so keep them constant and animate properties.
- **`attach`** says where a child goes. Geometries and materials attach to their mesh by themselves; `attach="material-1"` fills one slot of an array.
- **`<primitive object={scene} />`** mounts an object made elsewhere, such as a loaded model. One parent per object, and fiber never disposes it.
- **Add-ons** register with `extend({ Water })`; in TypeScript, declare the tag on `ThreeElements` as `ThreeElement<typeof Water>`. The tags `line`, `path`, `audio` and `source` collide with DOM elements: write `threeLine` and so on.
- **Pointer events** (`onClick`, `onPointerOver`, `onPointerOut`) raycast the objects that carry them, nearest first, and bubble to their parents; `event.stopPropagation()` keeps them from the objects behind. A page scene usually carries none: no tilt, no custom cursor (E7). A hover that sets state re-renders, which draws a frame by itself.

**Hooks**

| Rule | Value and reason |
|---|---|
| `useFrame((state, delta) => …, priority)` | Runs before each drawn frame. Mutate through refs and allocate nothing: a `new Vector3()` per frame is garbage the collector pauses the page to clear, so keep scratch objects at module scope. A positive priority takes over rendering, and the callback must then call `state.gl.render(state.scene, state.camera)` or the canvas stays blank |
| No clock under demand | `delta` is the time since the last drawn frame, which on a demand loop can be seconds: never integrate motion from it. Motion comes from GSAP's values. Fiber 9.8 still makes a `THREE.Clock`, so the console's Clock deprecation warning is fiber's, not the page's |
| No React state per frame (critical) | `setState` in `useFrame` or in a GSAP `onUpdate` re-renders React on every frame. Write to refs and to the Three.js objects |
| `useThree(selector)` | Always with a selector, `useThree((s) => s.invalidate)`; without one the component re-renders on every store change, a resize among them. Inside `useFrame`, read its `state` argument instead |
| `useLoader(Loader, url)` | Suspends until the file is parsed and caches it by loader and address; `useLoader.preload` warms the cache and `useLoader.clear` drops an entry |

**Loading**

- **A `Suspense` inside the Canvas (critical),** around everything that loads. Without it, fiber suspends the Canvas itself, and the nearest boundary in the page hides everything under it.
- **`useGLTF(url)`** loads a glTF with Draco and meshopt decoding on. The Draco decoder is fetched from a third-party CDN, and only when a file is Draco-compressed: prefer meshopt (its decoder is built in), or pass a self-hosted path as the second argument, `useGLTF(url, "/draco/")`. Call `useGLTF.preload(url)` at the top of the scene's module, so the model downloads beside the renderer, not after it.
- **A shader compiles on the first frame that needs it,** and that frame stalls. The probe below draws under the poster and compiles everything there; without a probe, `<Preload all />` inside the Suspense, after the assets, does it on mount.

**drei on a page**

Only these helpers are checked at drei 10.7; read the source of any other before using it.

| Helper | On a page |
|---|---|
| `Environment` | Image-based light for standard materials, with no lights to tune. Self-host a small `.hdr` and pass `files="/scene/studio-1k.hdr"`; a `preset` downloads from a third-party host. Leave `background` off so the page shows through |
| `ContactShadows` | A soft shadow under the model without shadow maps. `frames={1}` bakes it once for a model that does not move; otherwise each drawn frame renders the scene again from below and blurs it |
| `Center` | Centres a loaded model on its bounds. It measures vertices, so it misplaces `Text`; place text with its anchors |
| `Bounds` | Frames the camera on its children by moving the camera itself, so it fights a GSAP camera. Only for a scene whose camera stays put |
| `Text` | SDF text. Always pass a self-hosted `font` (`.woff2`, `.woff`, `.ttf` or `.otf`) that covers every character it draws: with none, or for a character the font lacks, it fetches fonts from a third-party CDN. Every word it draws is also in the HTML. Under WebGPU it draws a blank quad |
| `Text3D` | Extruded text from a typeface JSON font; suspends while the font loads. Thickness is `height` (drei hands it to a geometry that renames it), not the `depth` of three's own text geometry. A word or two: the geometry is heavy |
| `Float` | Idle bobbing, so a frame on every tick for as long as it is mounted, on screen or off. Only when the direction names the scene as the page's one loop (M1), with `autoInvalidate` under a demand loop (without it, it moves only when something else draws), `enabled={false}` off screen, and a pause control (M12). Prefer motion tied to the scroll |
| `useProgress` | The loading manager's progress, readable outside the Canvas too. The poster is the loading state; at most a thin bar under a model of several megabytes |
| `PerformanceMonitor` | Calls `onDecline` or `onIncline` when the measured frame rate stays outside a band (40 to 60 on a 60 Hz screen). It measures only while frames run back to back; on an idle demand loop it reads rest as slowness. Mount it for a warm-up only, as in the probe |
| `AdaptiveDpr` | Lowers the pixel ratio while something calls `regress()`, which controls do while dragged. A scroll-driven scene with no controls gains nothing |
| `ScrollControls` (critical: never) | Builds its own scroll container over the canvas and takes the wheel. GSAP owns the page's scroll, and the two cannot share it |

**Driving it from GSAP**

- **The timeline lives inside the Canvas,** in the component that owns the objects it moves; the page passes the trigger element in as a ref. `useGSAP` (from `@gsap/react`, registered once) reverts the timeline and its ScrollTrigger when the scene unmounts.
- **Tween the Three.js objects themselves:** a group's `rotation`, `camera.position`, a light's `intensity`, a TSL uniform's `value` ([GSAP with Three.js](motion-gsap.md#gsap-with-threejs)).
- **One `onUpdate` on the timeline** calls `invalidate()`, and `camera.lookAt(…)` when the camera moves. A scrubbed timeline updates only while its progress changes, so the scene draws while the visitor scrolls through it and never otherwise.
- **`ease: "none"`, scrubbed:** `scrub: true` under the page's smoother, `scrub: 1` where the page scrolls natively.

**Performance**

| Rule | Value and reason |
|---|---|
| Instancing | From 50 identical objects: one `<instancedMesh args={[undefined, undefined, count]}>` with geometry and material as children, its matrices written in `useLayoutEffect` through one scratch `Object3D`. drei's `Instances` recomposes every instance on the CPU each frame: fine for dozens, not thousands |
| Moving instances | After the first frame, call `computeBoundingSphere()` once they have moved, or culling keeps testing the old bounds |
| Geometry built in code | `useMemo(() => new TorusKnotGeometry(1, 0.3, 160, 24), [])`, passed as `geometry={shape}`, so a re-render never rebuilds it; dispose it in an effect's cleanup, because fiber frees only what JSX created |
| Proof of frame rate | Before the poster gives way, the scene draws back to back for two seconds while `PerformanceMonitor` watches; a decline keeps the poster for the rest of the visit. It catches what the width test cannot: a weak laptop, an old integrated GPU |

```tsx
import { useLayoutEffect, useRef } from "react";
import { Object3D, type InstancedMesh } from "three";

const spot = new Object3D();                                   // one scratch object for every instance

export function Studs({ count = 400 }: Readonly<{ count?: number }>) {
  const field = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = field.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      spot.position.set((i % 20) - 9.5, 0, Math.floor(i / 20) - 9.5);
      spot.updateMatrix();
      mesh.setMatrixAt(i, spot.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;                    // or the GPU keeps the old matrices
  }, [count]);
  return (
    <instancedMesh ref={field} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color="#d8d4cc" />
    </instancedMesh>
  );
}
```

**Disposal**

On unmount, in idle time, fiber frees every object a JSX element created, with the geometries, materials and textures declared as its children, and the renderer it built; it then loses the WebGL context on purpose, because browsers cap live contexts. It never frees a `<primitive>`, an object passed in a prop (`geometry={shape}`, `map={texture}`), anything under `dispose={null}`, or the loader caches: `useGLTF` and `useTexture` keep their results for a remount. When the scene will not come back (the probe gave up), `useGLTF.clear(url)` drops the cached model. The module-level `dispose(object)` frees one object's own properties and does not walk its children.

**Loading the canvas lazily**

- **Three.js never enters the first bundle.** In Next.js, `dynamic(() => import("./product-scene"), { ssr: false })` in a `"use client"` module: a Server Component may not pass `ssr: false`, and the build fails. Elsewhere, `lazy(() => import("./product-scene"))` under a `Suspense`. The chunk is fetched the first time the component renders, so it renders only after the checks.
- **The checks,** all in the stage below: after first paint, near the screen, wide enough with motion allowed (read live), a WebGL 2 context without a performance caveat; then the probe.

**Poster first**

- **The poster is the scene's own first frame,** at the same framing and size, in the server's HTML, with the scene's label as its `alt`. It is the whole picture on a phone, under reduced motion, without WebGL, on a slow device and while loading.
- **The canvas fades in over it when the probe passes,** and the poster fades out over the same half second, so the two never rest on screen together (the canvas is transparent). The canvas's wrapper is `aria-hidden`; the poster's text speaks for both, and everything the scene shows is also said in the page's words.
- **Reduced motion switched on during the visit** unmounts the scene, and the poster returns. A scene that moves only with the scroll needs no pause control.

The example is three files: the probe, the scene (loaded lazily) and the stage the page renders.

```tsx
// probe.tsx: mounted beside the model, inside its Suspense, so it starts once everything has loaded
import { useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";

type ProbeProps = Readonly<{ onReady: () => void; onSlow: () => void }>;

export function Probe({ onReady, onSlow }: ProbeProps) {
  const [warming, setWarming] = useState(true);
  useFrame((state) => {
    if (warming) state.invalidate();                           // frames back to back while it measures
  });
  useEffect(() => {
    const id = window.setTimeout(() => { setWarming(false); onReady(); }, 2000);
    return () => window.clearTimeout(id);
  }, [onReady]);
  return warming ? <PerformanceMonitor iterations={6} onDecline={onSlow} /> : null;  // 6 × 250 ms of samples
}
```

```tsx
// product-scene.tsx: imported only by the stage, after its checks
import { Suspense, useRef, type RefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Center, ContactShadows, Environment, useGLTF } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import type { Group } from "three";
import { gsap } from "@/motion/engine";                        // the page's one GSAP module, ScrollTrigger registered
import { Probe } from "./probe";

gsap.registerPlugin(useGSAP);
const MODEL = "/scene/product.glb";                            // meshopt-compressed: no decoder from another host
useGLTF.preload(MODEL);

type Trigger = Readonly<{ trigger: RefObject<HTMLElement | null> }>;
type SceneProps = Trigger & Readonly<{ onReady: () => void; onSlow: () => void }>;

function Product({ trigger }: Trigger) {
  const { scene } = useGLTF(MODEL);
  const turn = useRef<Group>(null);
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  useGSAP(() => {
    if (!turn.current || !trigger.current) return;
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: trigger.current, start: "top bottom", end: "bottom top", scrub: true },
      onUpdate: () => { camera.lookAt(0, 0, 0); invalidate(); },   // one frame per change, none at rest
    })
      .to(turn.current.rotation, { y: Math.PI * 1.25 }, 0)
      .to(camera.position, { y: 0.4, z: 4.2 }, 0);
  });
  return <group ref={turn}><Center><primitive object={scene} /></Center></group>;
}

export default function ProductScene({ trigger, onReady, onSlow }: SceneProps) {
  return (
    <Canvas dpr={[1, 2]} frameloop="demand" camera={{ position: [0, 1.2, 6], fov: 45 }}
      gl={{ powerPreference: "default", failIfMajorPerformanceCaveat: true }}
      style={{ pointerEvents: "none" }}                          // no handlers: wheel and touch belong to the page
    >
      <Suspense fallback={null}>
        <Environment files="/scene/studio-1k.hdr" />
        <ContactShadows position={[0, -1.1, 0]} opacity={0.35} blur={2.5} far={3} />
        <Product trigger={trigger} />
        <Probe onReady={onReady} onSlow={onSlow} />
      </Suspense>
    </Canvas>
  );
}
```

```tsx
// product-stage.tsx: what the page renders; the poster is the picture until the scene proves itself
"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const ProductScene = dynamic(() => import("./product-scene"), { ssr: false });
const ROOM = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";   // E7

type KeepProps = Readonly<{ children: ReactNode; onFail: () => void }>;
class KeepPoster extends Component<KeepProps, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }   // no WebGL 2, a refused context, a 404
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function canDraw(): boolean {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();       // hand the test context back at once
  return gl !== null;
}

export function ProductStage({ label }: Readonly<{ label: string }>) {
  const box = useRef<HTMLDivElement>(null);
  const gaveUp = useRef(false);
  const [run, setRun] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onSlow = useCallback(() => { gaveUp.current = true; setRun(false); setReady(false); }, []);

  useEffect(() => {
    const room = window.matchMedia(ROOM);                        // read live: reduced motion can change
    let near = false;
    let able: boolean | undefined;
    const decide = () => {
      const wanted = near && room.matches && !gaveUp.current;
      if (wanted) able ??= canDraw();                            // tested once, and only when wanted
      const go = wanted && able === true;
      setRun(go);
      if (!go) setReady(false);
    };
    const seen = new IntersectionObserver((all) => { near ||= all.some((e) => e.isIntersecting); decide(); },
      { rootMargin: "50% 0px" });
    if (box.current) seen.observe(box.current);
    room.addEventListener("change", decide);
    return () => { seen.disconnect(); room.removeEventListener("change", decide); };
  }, []);

  return (
    <div ref={box} className="relative aspect-square">
      <Image src="/scene/product-poster.webp" alt={label} fill sizes="(min-width: 1024px) 50vw, 100vw"
        className={`object-contain transition-opacity duration-500 ${ready ? "opacity-0" : ""}`} />
      {run && (
        <KeepPoster onFail={onSlow}>
          <div aria-hidden className={`absolute inset-0 transition-opacity duration-500 ${ready ? "" : "opacity-0"}`}>
            <ProductScene trigger={box} onReady={onReady} onSlow={onSlow} />
          </div>
        </KeepPoster>
      )}
    </div>
  );
}
```

Without script, on a phone, under reduced motion and after a failed probe, this is the poster with its label: the finished picture. In the first screen, give the poster the framework's eager-loading setting.

## WebGPU and the WebGL fallback

`WebGPURenderer`, imported from `three/webgpu` at r186, is one renderer with two backends: WebGPU where the browser has it, and WebGL 2 otherwise, chosen by itself during initialisation. Its materials are node materials written in TSL, and its effects are a node pipeline. WebGLRenderer stays the default for every page scene.

```ts
import { WebGPURenderer } from "three/webgpu";

export async function startRenderer(canvas: HTMLCanvasElement): Promise<WebGPURenderer | null> {
  const renderer = new WebGPURenderer({ canvas, antialias: true, alpha: true });
  try {
    await renderer.init();                                     // picks WebGPU or WebGL 2; nothing before this
  } catch {
    return null;                                               // neither backend: the poster stays
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  return renderer;
}
```

| Rule | Value and reason |
|---|---|
| `await renderer.init()` first (critical) | `render()` throws until it resolves, and the WebGL 2 fallback replaces the backend during it. Then render synchronously; `renderAsync()` is deprecated since r181. `init()` rejects only when neither backend starts |
| Test the fallback | `new WebGPURenderer({ forceWebGL: true })` runs the WebGL 2 backend on any machine, and after `init()`, `renderer.backend.isWebGPUBackend` says which one is running. Check the scene on both before release; the fallback also logs a warning, which is expected |
| Browser support | Chromium-based browsers on desktop and recent Android; Safari 26 and later; Firefox on Windows and macOS, behind a flag on Linux and Android. Everything else gets the WebGL 2 backend. Because of the fallback, support decides speed, not whether the scene appears |
| Imports | The renderer and node materials from `three/webgpu`, TSL from `three/tsl`. Both builds share one core with `three`, so classes from either are the same classes |
| The page's rules hold | The poster first, a demand loop, a pixel ratio of 2 at most; nothing about WebGPU relaxes them |

**When a page takes it.** Rarely. Two reasons hold: GPU compute (a particle field of tens of thousands, simulated on the GPU with `instancedArray` and a `Fn(…)().compute(count)` node run by `renderer.compute()`, which a CPU loop could not keep up with) and an effect written as nodes that the brief asks for and a stock material cannot draw. Against it: a heavier module graph, an asynchronous start, fewer drei helpers that work, and a WebGL 2 fallback that must still look right. A brief that names neither gets WebGLRenderer.

**TSL in one paragraph.** TSL builds a shader as a graph of JavaScript calls from `three/tsl` (`uniform`, `vec3`, `mix`, `time`, `positionLocal`, `Fn`) and assigns it to a node material's slots: `colorNode`, `positionNode`, `emissiveNode`, `opacityNode`. The renderer compiles the graph to WGSL for WebGPU and to GLSL for the WebGL 2 backend, so one source serves both. Build a graph once and animate it through `uniform()` values, which GSAP tweens like any number; a new graph assigned later needs `material.needsUpdate = true` and costs a recompile. The language has its own section in this module.

**In React Three Fiber.** Fiber 9's `gl` prop takes an async factory: fiber hands it its defaults (the canvas among them), waits for the promise and renders the children once it resolves.

```tsx
"use client";

import { Canvas, extend, type ThreeElement } from "@react-three/fiber";
import { MeshBasicNodeMaterial, WebGPURenderer } from "three/webgpu";
import { color, mix, uniform } from "three/tsl";

extend({ MeshBasicNodeMaterial });                             // fiber's catalogue comes from "three": no node materials
declare module "@react-three/fiber" {
  interface ThreeElements {
    meshBasicNodeMaterial: ThreeElement<typeof MeshBasicNodeMaterial>;
  }
}

const heat = uniform(0);                                       // a timeline in the Canvas tweens heat.value, then invalidates
const tint = mix(color(0x2b3a55), color(0xff7a45), heat);      // built once: a new graph means a recompile

export default function OrbScene() {
  return (
    <Canvas flat dpr={[1, 2]} frameloop="demand"
      gl={async ({ canvas }) => {
        const renderer = new WebGPURenderer({ canvas: canvas as HTMLCanvasElement, antialias: true, alpha: true });
        await renderer.init();                                 // WebGPU, or WebGL 2 where WebGPU is missing
        return renderer;
      }}>
      <mesh>
        <sphereGeometry args={[1, 64, 32]} />
        <meshBasicNodeMaterial colorNode={tint} />
      </mesh>
    </Canvas>
  );
}
```

- **Fiber's colour defaults apply here too** (ACES tone mapping, sRGB output), and WebGPURenderer tone-maps the whole frame, background included; `flat` when colours must hold.
- **`useThree((s) => s.gl)` is still typed as WebGLRenderer.** Cast it to `WebGPURenderer` to call `compute()`.
- **Pointer events raycast the CPU geometry,** so displacement done in `positionNode` is invisible to them.
- **A `Suspense` around the Canvas shows nothing while the factory waits;** the poster covers the wait, and a factory that throws reaches the same error boundary as a failed WebGL context.

**What does not carry over**

| WebGL only | Under WebGPURenderer |
|---|---|
| `ShaderMaterial`, `RawShaderMaterial`, `onBeforeCompile` | Node materials (`MeshStandardNodeMaterial` and the rest) with TSL in their slots. Stock materials convert themselves |
| `EffectComposer` and its passes | `RenderPipeline` (named `PostProcessing` before r183): the scene from `pass(scene, camera)`, effect nodes from `three/addons/tsl/display/`, the result in `outputNode`, and `renderPipeline.render()` in place of `renderer.render()` |
| `WebGLRenderTarget`, `WebGLCubeRenderTarget` | `RenderTarget`, `CubeRenderTarget` from `three/webgpu` |
| `renderer.capabilities` | `renderer.getMaxAnisotropy()` |
| `info.render.calls` as this frame's draw calls | `info.render.drawCalls`; `calls` counts render passes since the start |
| drei `Text`, `ContactShadows`, `Html` with `occlude="blending"`, `Environment` with `ground` or `.jpg`/`.webp` files | They draw through WebGL-only shaders and come out wrong or blank. Keep words in HTML, bake a ground shadow into the model or a soft plane, and light with an `.hdr` file |
| drei `Environment` with children (`Lightformer`) | Works on WebGPU, but on the WebGL 2 fallback its reflections are black, with no error. Use an `.hdr` file |
| Node materials on WebGLRenderer | Only through the `WebGLNodesHandler` add-on (`renderer.setNodesHandler()`), a migration aid without MRT, VSM shadows, transmission or the node post-processing. Not for new work |

## A plain page's scene, whole

A quiet scene for a page without React: one of D3's gradients on a curved sheet that turns and comes nearer as its band scrolls past. The same shape serves a tech scene; only what is built in `scene.js` changes. The band holds the still first:

```html
<figure class="scene" data-scene data-texture="/assets/gradient-violet.webp">
  <img src="/assets/scene-still.webp" width="1280" height="800" alt="" />
</figure>
```

```css
.scene { position: relative; aspect-ratio: 16 / 10; }
.scene img, .scene canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.scene canvas { opacity: 0; transition: opacity 300ms ease-out; }
.scene canvas[data-ready] { opacity: 1; }
```

The page's own script decides whether the scene runs at all, and loads it late:

```js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const figure = document.querySelector("[data-scene]");
const mm = gsap.matchMedia();

// a band of its own: from 768; a scene beside the words would ask for 1024
mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
  let gone = false;
  let release = () => {};
  const near = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    const { mountScene } = await import("./scene.js");
    if (gone) return;
    const dispose = await mountScene(figure);
    if (gone) dispose();                               // left while it was loading
    else release = dispose;
  }, { rootMargin: "50% 0px" });
  near.observe(figure);
  return () => { gone = true; near.disconnect(); release(); };
});
```

`scene.js` builds the scene, draws only when the timeline moves, and gives everything back when asked:

```js
import * as THREE from "three";
import { gsap } from "gsap";

export async function mountScene(figure) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return () => {};                                   // no WebGL: the still stays
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  figure.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
  camera.position.set(0, 0, 4);

  const map = await new THREE.TextureLoader().loadAsync(figure.dataset.texture);
  map.colorSpace = THREE.SRGBColorSpace;               // a colour image
  const sheet = new THREE.PlaneGeometry(3.2, 2, 48, 1);
  const pos = sheet.attributes.position;
  for (let i = 0; i < pos.count; i += 1) pos.setZ(i, -0.3 * pos.getX(i) ** 2);
  const material = new THREE.MeshBasicMaterial({ map }); // unlit: the asset's own colour
  const mesh = new THREE.Mesh(sheet, material);
  scene.add(mesh);

  const draw = () => renderer.render(scene, camera);
  const fit = new ResizeObserver(() => {
    const w = figure.clientWidth, h = figure.clientHeight;
    if (h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);                       // CSS owns the canvas size
    draw();
  });
  fit.observe(figure);

  await renderer.compileAsync(scene, camera);
  draw();
  canvas.dataset.ready = "";

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top bottom", end: "bottom top", scrub: 1 },
    onUpdate: draw,
  });
  tl.fromTo(mesh.rotation, { y: -0.45 }, { y: 0.45 }, 0)
    .fromTo(camera.position, { z: 4.4 }, { z: 3.6 }, 0);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    fit.disconnect();
    sheet.dispose();
    material.dispose();
    map.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
```

- **Why it is built this way:** the still is the page until the scene has drawn; Three.js is fetched only on a wide screen that welcomes motion, when the band is half a screen away; the scene draws on the timeline's updates and on resizes, never in a loop; and leaving the media query (a narrower window, reduced motion switched on) returns every GPU resource.
- **Under ScrollSmoother** use `scrub: true`: the scroll is already eased.
- **A tech scene** replaces the sheet with its own material (planes carrying the product's screens, blocks for its stages), adds light if it uses standard materials, and keeps everything else.

## Outdated code and its fix

Each line is code an agent may remember from an older release, and what release 186 wants instead. A page carries none of the left column (THR-05).

| Outdated | Release 186 | Why |
|---|---|---|
| `const clock = new THREE.Clock(); clock.getDelta(); clock.getElapsedTime()` | `const timer = new THREE.Timer(); timer.connect(document);` then `timer.update()` once a frame before `getDelta()` / `getElapsed()` | `Clock` is deprecated since r183 and warns when constructed; `Timer` holds its values for the whole frame and handles hidden tabs |
| `function loop() { requestAnimationFrame(loop); renderer.render(scene, camera); }` | `renderer.setAnimationLoop(loop)`; `setAnimationLoop(null)` to stop | One call starts and stops it; XR frames run only through it; under WebGPU it waits for `init()` |
| `setInterval(render, 16)` | `renderer.setAnimationLoop(…)` | Timers ignore the display and keep running in a hidden tab |
| `renderer.outputEncoding = THREE.sRGBEncoding` | `renderer.outputColorSpace = THREE.SRGBColorSpace` (already the default) | The encoding API is removed |
| `texture.encoding = THREE.sRGBEncoding` | `texture.colorSpace = THREE.SRGBColorSpace` | The encoding API is removed |
| `THREE.ColorManagement.legacyMode = false` | Nothing: `THREE.ColorManagement.enabled` is `true` by default | `legacyMode` is removed |
| `renderer.shadowMap.type = THREE.PCFSoftShadowMap` | `THREE.PCFShadowMap` (the default) | Deprecated since r182; the renderer warns and uses `PCFShadowMap` |
| `renderer.compile(scene, camera)` before showing | `await renderer.compileAsync(scene, camera)` | `compile()` returns before programs finish, so the first visible frame still stalls |
| WebGL 1 context, or `new THREE.WebGL1Renderer()` | `new THREE.WebGLRenderer()` on WebGL 2, with a poster when it throws | WebGL 1 is unsupported since r163 |
| `await renderer.renderAsync(scene, camera)` / `initTextureAsync(texture)` (WebGPU) | `await renderer.init()` once, then `render()` / `initTexture()` | The async forms are deprecated since r181 |
| `webgpuRenderer.info.render.calls` as the draw count | `webgpuRenderer.info.render.drawCalls` | Under WebGPU, `render.calls` counts render passes since start-up |
| `renderer.setSize(window.innerWidth, window.innerHeight)` | `renderer.setSize(box.width, box.height, false)` from a `ResizeObserver` on the host | Not a removed API but an outdated habit: the canvas lives in a column, and CSS should own its size |
| `<script src="three.min.js">` and the global `THREE` | `import * as THREE from "three"` (a bundler, or an import map pinned to the exact release) | The global builds were removed in r161 |
| `new THREE.CapsuleGeometry(radius, length, capSegments, radialSegments)`, read back as `parameters.length` | `new THREE.CapsuleGeometry(radius, height, capSegments, radialSegments, heightSegments)`, `parameters.height` | Renamed in r176, with a fifth argument added. The positional call still works; code reading `length` gets `undefined`. The house table in scroll-3d still says "length" |
| `TextGeometry` option `height` | `depth` | Renamed in r163. Passing `height` now does nothing, so the letters come out 50 units deep, the default |
| `new THREE.BoxBufferGeometry(…)` and the other `*BufferGeometry` names | `new THREE.BoxGeometry(…)` | The aliases are gone; every built-in shape is already a `BufferGeometry` |
| `new THREE.Geometry()`, `computeFaceNormals()` | `new THREE.BufferGeometry()` with typed attributes | `Geometry` was removed long ago |
| `BufferGeometryUtils.mergeBufferGeometries(list)` | `BufferGeometryUtils.mergeGeometries(list)` | The old name is not exported; the call throws |
| `attribute.updateRange = { offset, count }` | `attribute.addUpdateRange(start, count)` | Replaced by a list of ranges (`updateRanges`); the old property does nothing |
| `geometry.maxInstancedCount` | `geometry.instanceCount` | Renamed; `copy()` also overwrites it, so set it after copying |
| `batchedMesh.addGeometry(geometry)` alone | `batchedMesh.addInstance(batchedMesh.addGeometry(geometry))` | Since r166 a geometry draws only through an instance |
| `new THREE.LineBasicMaterial({ linewidth: 4 })` for a thick line | `Line2` + `LineGeometry` + `LineMaterial` from `three/addons/lines/` | WebGL and WebGPU draw line primitives 1px wide whatever `linewidth` says |
| `vertexColors: THREE.VertexColors`, `shading: THREE.FlatShading` | `vertexColors: true`, `flatShading: true` | The constants were removed in favour of booleans |
| `geometry.setAttribute("uv2", geometry.attributes.uv)` for an `aoMap` or `lightMap` | Nothing; or `texture.channel = 1` with a `uv1` attribute for a separate bake | Maps sample the channel their texture names, `uv` by default; `uv2` is read only by a texture whose `channel` is 2 |
| `new RGBELoader()` from `three/addons/loaders/RGBELoader.js` | `new HDRLoader()` from `three/addons/loaders/HDRLoader.js` | Renamed in r180; the old class still loads, with a deprecation warning |
| `pmrem.fromEquirectangular(hdr).texture` for a loaded file | `hdr.mapping = THREE.EquirectangularReflectionMapping; scene.environment = hdr;` | Both renderers prefilter an equirectangular environment themselves |
| `new THREE.WebGLMultipleRenderTargets(w, h, n)` | `new THREE.WebGLRenderTarget(w, h, { count: n })`, attachments in `target.textures` | Removed from the core |
| `videoTexture.needsUpdate = true` every frame | Nothing | `VideoTexture` flags itself when a new frame is presented; forcing it uploads unchanged frames |
| `renderer.capabilities.getMaxAnisotropy()` under WebGPU | `renderer.getMaxAnisotropy()` | `WebGPURenderer` has no `capabilities` object |
| `ktx2Loader.detectSupportAsync(renderer)` | `await renderer.init(); ktx2Loader.detectSupport(renderer);` | The async form is deprecated since r181 |
| `import … from "three/examples/jsm/…"` | `import … from "three/addons/…"` | `three/addons/` is the documented specifier and the one an import map defines; the examples path resolves only through a bundler |
| `renderer.useLegacyLights`, `renderer.physicallyCorrectLights` | Nothing to set; retune intensities (about × 3, candela for point and spot) | Physical units became the default in r155; the switch was removed in r165 |
| `new RoomEnvironment(renderer)` | `new RoomEnvironment()` | The constructor takes no argument |
| `material.envMapIntensity` to dim `scene.environment` | `scene.environmentIntensity` | The material value applies only to its own `envMap` |
| `dracoLoader.setDecoderConfig({ type: "js" })` | Leave it out | Deprecated in r185, removal announced for r194; WASM is used wherever WebAssembly exists |
| `new USDZLoader()` | `new USDLoader()` | Deprecated in r179; the newer loader covers USDZ as well as the text and binary USD files |
| A Draco or Basis decoder path on a public CDN | A self-hosted copy of the same `three` release's `libs/draco/gltf/` and `libs/basis/` | House rule: no third-party request at load time; versions cannot drift |
| `RectAreaLightUniformsLib.init()` under WebGPURenderer | `THREE.RectAreaLightNode.setLTC(RectAreaLightTexturesLib.init())` | WebGPU never reads the uniforms library |
| `#include <output_fragment>` | `#include <opaque_fragment>` | Renamed; a `replace()` aimed at the old name matches nothing |
| `#include <encodings_fragment>` | `#include <colorspace_fragment>` | Renamed with the colour-management change (r154) |
| `extensions: { derivatives: true, fragDepth: true }` | Nothing | WebGL 1 is gone (r163); those features are core in GLSL ES 3.00 |
| `composer.addPass(new ShaderPass(GammaCorrectionShader))` | `composer.addPass(new OutputPass())` | `OutputPass` applies tone mapping, exposure and the output colour space; the old shader only encoded |
| `new SMAAPass(width, height)` | `new SMAAPass()` | Size arguments removed (r175); the composer sizes it |
| `new ShaderPass(FXAAShader)` with a hand-set resolution | `new FXAAPass()` | Sets its own resolution from the composer, pixel ratio included |
| `new THREE.PostProcessing(renderer)` | `new THREE.RenderPipeline(renderer)` | Renamed in r183; the old name warns |
| `await postProcessing.renderAsync()` | `pipeline.render()` after `await renderer.init()` | `renderAsync` is deprecated (r181) |
| `import { … } from "three/nodes"` | `three/tsl` (functions), `three/webgpu` (renderer and node materials) | `three/nodes` does not exist |
| `controls.update()` | `controls.update(timer.getDelta())` | With the delta, damping and auto-rotate are frame-rate independent |
| `scene.add(transformControls)` | `scene.add(transformControls.getHelper())` | The controls are not an `Object3D` since r169 |
| `dragControls.getObjects()`, `activate()` | `dragControls.objects`, `connect(element)` | Renamed in r168 |
| `hit.face instanceof THREE.Face3` | `hit.face.normal` | `Face3` is gone; the face is a plain object |
| `touchstart` / `touchmove` listeners beside mouse ones | One set of pointer events | Not an API change: pointer events cover mouse, pen and touch, and the `touch-action` value decides scrolling |
| fiber 8 with React 18, drei 9 | fiber 9.8 with React 19, drei 10.7 | Fiber 9 requires React 19 (peer range `>=19 <19.4`); drei 10 requires fiber 9 |
| `<Canvas gl={(canvas) => new WebGPURenderer({ canvas })}>` | `gl={async ({ canvas }) => { const r = new WebGPURenderer({ canvas: canvas as HTMLCanvasElement }); await r.init(); return r; }}` | Fiber 9 hands the factory its default props, not the bare canvas, and waits for a returned promise |
| `gl={new WebGPURenderer()}` | the async factory above | A renderer made without fiber's canvas draws into a canvas never shown, and throws until `init()` resolves |
| `new EffectComposer(webgpuRenderer)` | `RenderPipeline` with TSL nodes | Composer passes run only under WebGLRenderer |
| `WebGPURenderer` or node classes imported from deep add-on or source paths | `import { WebGPURenderer } from "three/webgpu"`, nodes from `three/tsl` | These two entry points are the published ones; a deep path can move between releases |
| `declare global { namespace JSX { interface IntrinsicElements { water: Object3DNode<Water, typeof Water> } } }` | `declare module "@react-three/fiber" { interface ThreeElements { water: ThreeElement<typeof Water> } }` | Fiber 9 dropped `Object3DNode`, `MaterialNode` and the rest for `ThreeElement`, and React 19's types dropped the global `JSX` namespace |
| `<Canvas shadows>` | `<Canvas shadows="percentage">` | `shadows={true}` asks for the soft PCF map, which r182 deprecated: it logs a warning and quietly uses plain PCF |
| `state.clock.getElapsedTime()` or `delta` to move things on a demand loop | values from a GSAP timeline | Under demand, `delta` spans idle time; `getElapsedTime()` also shortens fiber's next delta; `Clock` is deprecated in r183 |
| `<Environment preset="city" />` | `<Environment files="/scene/studio-1k.hdr" />` | A preset downloads from a third-party host |
| `useGLTF(url)` on a Draco file | `useGLTF(url, "/draco/")`, or a meshopt file | The default Draco decoder comes from a third-party CDN |
| `<Float>` on a demand loop | `<Float autoInvalidate>` | `autoInvalidate` defaults to false, and without it Float never asks for a frame |
| `<ScrollControls>` with `useScroll()` | a ScrollTrigger timeline that calls `invalidate()` | ScrollControls takes the wheel; GSAP owns the scroll |
| `<PerformanceMonitor>` left mounted on a demand loop | mounted for a warm-up only | It reads an idle loop as a low frame rate |
| `dynamic(…, { ssr: false })` in a Server Component | the same call in a `"use client"` module | Next.js 15 and later refuse `ssr: false` in Server Components |

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| THR-01 | The scene is the subject's own | A generic shape (a knot, a blob, floating spheres, a particle galaxy, a wireframe globe, a default grey material); on `service`, `place` or a product with no model, a scene made from anything but one of D3's assets; a product modelled in code and not declared | Build it from the subject's material, the supplied model or a Devault asset; declare stand-ins | judgement |
| THR-02 | It draws on demand | A loop that runs while nothing changes (`setAnimationLoop` left running, `frameloop="always"`); a frame left stale after a resize, a texture arriving or a timeline update | Draw from the timeline's `onUpdate`, the pointer and the resize; `frameloop="demand"` and `invalidate()` | machine |
| THR-03 | It loads late | `three` in the page's first script; the scene imported before the first paint, far from the screen, or on a phone or under reduced motion where the still is the picture | A dynamic `import()` behind the media query and an `IntersectionObserver` | machine |
| THR-04 | The still comes first and stands alone | No still in the markup; a still not captured from the scene; the canvas visible before its first frame; with WebGL off or reduced motion on, an empty or broken frame | Capture the still; fade the canvas in after its first frame | machine |
| THR-05 | Current code | Any entry of [Outdated code and its fix](#outdated-code-and-its-fix) in the page's code; `three` not `0.186.1`, or add-ons from another release | Replace by the current form; pin the release | machine |
| THR-06 | Colour is right | A colour texture not tagged `SRGBColorSpace`, a data map tagged it; `outputColorSpace` changed; a custom shader without the tone-mapping and colour-space chunks; tone mapping on an unlit scene | Tag by role; restore the defaults; include the chunks | machine |
| THR-07 | Lit, or unlit on purpose | A standard or physical material with no environment and no light (it renders black); lights added to a scene of basic materials | An environment or an ambient and a key light; or basic materials and no lights | machine |
| THR-08 | Nothing made per frame | A geometry, material, texture, vector or colour created in a draw, a `useFrame` or a tween's update; React state set in `useFrame` | Make once outside, mutate in place; refs | machine |
| THR-09 | Everything given back | On leaving: an undisposed geometry, material, texture, render target, controls or renderer; a ScrollTrigger left alive; a primitive object in React Three Fiber never disposed | Dispose of all of it; kill the timeline | machine |
| THR-10 | The wheel scrolls the page | Orbit controls with zoom on; a canvas that captures the wheel; `ScrollControls`; a canvas over the page that blocks pointer events to it | Zoom off; events through `eventSource`; GSAP holds the scroll | machine |
| THR-11 | Models arrive small | A glTF not compressed by gltf-transform; textures that are not KTX2 or WebP; a decoder loaded from another host or another release | `gltf-transform optimize`; decoders copied into the page's files | machine |
| THR-12 | No stall on the first scroll | The first scrubbed frames drop below 50 frames a second while shaders compile | `compileAsync` before the first frame that counts | machine |
| THR-13 | Post-processing within budget | More than two full-screen passes; any pass on a phone unmeasured; a composer without `OutputPass` | Cut to one or two; end in `OutputPass` | machine |
| THR-14 | WebGPU only for a reason | `WebGPURenderer` for a scene WebGL draws; `ShaderMaterial` or `onBeforeCompile` under it | `WebGLRenderer`; node materials where WebGPU is the choice | judgement |

## Other approaches

- **A scene on every page.** House (D6): every new page carries one, quiet on kinds that sell with photographs. Other approaches: 3D only when the product itself is three-dimensional and the visitor handles it, an earlier house rule, still right for an edit and for a brief that turns D6 off; one of three effect families a tech direction chooses from at `motion` 8 to 10, as an earlier house rule had it.
- **What moves it.** House: the scroll, through GSAP, drawing on demand. Other approaches: a scene that idles in a loop of its own, right only when the brief asks, with a pause control; a library's own scroll container (React Three Fiber's `ScrollControls`), which fights GSAP for the scroll and is not used.
- **The still.** House: a frame captured from the scene. Another approach: a still drawn separately or a stock render, which drifts from the scene and is not used.
- **Which renderer.** House: `WebGLRenderer`, with `WebGPURenderer` only for an effect WebGL cannot do. Another approach: WebGPU first with its WebGL 2 backend as the fallback, right for compute-heavy scenes.
- **Plain or React.** House: plain Three.js on a plain page, React Three Fiber and drei in a React project. Another approach: React Three Fiber everywhere, which brings React to a page that has none.
- **Where the words come from.** This module is Devault's own, written for release 186 and checked against the published packages (every import, every class, every `gltf-transform` command).
