# Shaders

> The one module that teaches writing shaders, for the shader every new page carries (HOUSE.md D8): what the page's shader may show and how it behaves, then the craft itself in GLSL ES 3.00 under WebGL2, from coordinates and distance fields through noise, image effects, ray marching, several passes and simulation, to cost, failure and complete recipes. How a shader is wired into three.js (the materials, the names three injects, uniforms, the colour chunks, TSL) belongs to [Three.js](threejs.md#shaders-and-tsl); where a canvas may run and at what widths belongs to [Scroll and 3D](scroll-3d.md) and E7; GSAP, which moves the shader, is [Motion with GSAP](motion-gsap.md).

A rule marked *(critical)* is one whose breach breaks the page: a black or empty frame, a shader that does not compile on a real GPU, a frame rate that stalls the scroll, a flash that can harm someone. Code is written for `three@0.186.1`, WebGL2 and GLSL ES 3.00; every shader below was compiled in a real WebGL2 context before it was written down.

## Contents

- [Essentials](#essentials)
- [The page's shader](#the-pages-shader)
- [Writing GLSL ES 3.00](#writing-glsl-es-300)
- [Coordinates and space](#coordinates-and-space)
- [Shapes from distance](#shapes-from-distance)
- [Noise](#noise) · [Patterns](#patterns) · [Colour in a shader](#colour-in-a-shader)
- [Sampling images](#sampling-images) · [Image and surface effects](#image-and-surface-effects) · [Transitions between pictures](#transitions-between-pictures)
- [Three dimensions by ray marching](#three-dimensions-by-ray-marching) · [Light on a distance field](#light-on-a-distance-field) · [Atmosphere, water, terrain and other worlds](#atmosphere-water-terrain-and-other-worlds)
- [Several passes](#several-passes) · [Particles](#particles) · [Simulation](#simulation) · [Post-processing passes](#post-processing-passes)
- [Cost and performance](#cost-and-performance) · [Failure and fallback](#failure-and-fallback) · [Debugging a shader](#debugging-a-shader)
- [Recipes for the page's shader](#recipes-for-the-pages-shader) · [The shader in React](#the-shader-in-react)
- [Outdated code and its fix](#outdated-code-and-its-fix)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Every new page carries a shader of its own** (D8): the page's Three.js scene (D6) is drawn with at least one shader written for this page, never with built-in materials alone. An edit adds none, a clone only the one its inspiration has, and a brief can turn it off in words.
2. **It shows the scene's subject.** On a tech kind, the product's own idea made in the shader: its screens refracted, dissolved or rebuilt, its data as a field, its structure as distance shapes. On the quiet scene, one of D3's assets given depth: fluted glass, a fold, a halftone or dither that resolves, light passing over it. Never a stock effect: a plasma, a tunnel, a fractal zoom, a rainbow palette.
3. **One canvas and no loop of its own.** It lives in the scene's canvas (E7). GSAP scrubs its uniforms, `uProgress` from 0 to 1 and on a tech hero `uPointer`, and the timeline's `onUpdate` draws the frame. Time enters only as scroll progress; the page's one loop is D3's animated gradient (M12).
4. **Reversible.** Every look is a function of its uniforms, so scrolling back undoes it exactly. State carried between frames (feedback, simulation) only when the brief asks for it.
5. **GLSL ES 3.00 in a `ShaderMaterial`** ([Three.js](threejs.md#shaders-and-tsl)): never redeclare what three injects; the fragment shader ends with `#include <tonemapping_fragment>` and `#include <colorspace_fragment>`.
6. **Colour from the tokens:** passed as linear `THREE.Color` uniforms, mixed in OKLab, graded through a gradient map rather than invented palettes, and dithered where it shades softly.
7. **Within budget, measured** in its frame at a 1512 by 800 window on a laptop's integrated GPU, the canvas at pixel ratio 2 and 1.5 megapixels at most ([Performance](performance.md#canvas-webgl-and-shader-cost)): 60 frames a second while scrubbing. Ray marching at half resolution and 64 steps at most; 16 shadow steps; 5 noise octaves; one extra render target ([Cost and performance](#cost-and-performance)).
8. **Cheapest first:** a texture lookup before computed noise, a 2D distance field before ray marching, an exact intersection before a marched one, one pass before two.
9. **Edges are anti-aliased** with `fwidth` and `smoothstep`, never a hard `step` on a visible edge; images have mipmaps.
10. **Integer hashes,** never `fract(sin(…))`, which breaks at `mediump` and differs between GPUs.
11. **Compiles everywhere** *(critical)*: no reserved word as a name, constant loop bounds, small source, `compileAsync` before the first frame that counts, and the still shown when it fails or the context is lost.
12. **The still is the shader's own:** its most telling frame, captured from the canvas, in the markup first (D6).
13. **Safe to look at** *(critical)*: no flash more than three times a second, no large high-contrast stripes in motion; under reduced motion the still is the picture; text over it 4.5:1 or on a panel.
14. **Simulations only when asked:** fluid, buffer particles, reaction-diffusion and cellular automata need time, so a loop: only when the brief asks, on a tech kind, measured, paused off screen, with a pause control.
15. **Written for the page:** named for what it does (`flutedGlass`, `dissolveToScreen`), never pasted from elsewhere.
16. **Debug by drawing the value:** UVs, distances, normals and step counts as colour before guessing.
17. **Reported:** the shader's name, what it does, its measured cost, and whether it was seen running on a real GPU.

## The page's shader

The rules every page's shader keeps, before any of the craft. [Three.js](threejs.md#the-pages-scene) decides what the scene shows and where it sits; this section decides what its shader does there.

**What it does**

| Scene | The shader | Start from |
|---|---|---|
| A tech kind's scene: the product's screens | The screens seen through glass, dissolved into one another, halftoned or dithered into place, or rippled by the pointer | [Image and surface effects](#image-and-surface-effects), [Transitions between pictures](#transitions-between-pictures) |
| A tech kind's scene: its data or structure | The data as a field (a heat of values, a flow), the structure as distance shapes that morph between the steps a chapter names, particles that gather into the figure the data draws | [Shapes from distance](#shapes-from-distance), [Particles](#particles) |
| A tech kind's scene: one object of its idea | A small ray-marched object on a dark page, lit as in a studio | [Three dimensions by ray marching](#three-dimensions-by-ray-marching) |
| The quiet scene (a product without a model, a service, a place) | D3's gradient or ASCII image given depth: fluted or ribbed glass, a fold, a halftone or dither that resolves, a sweep of light | [Recipes](#recipes-for-the-pages-shader) 1 to 3 and 8 |

- **Built from the subject's material.** The screens are the product's own captures or the page's drawn interface; the data and structure come from the brief and the research note (D1); the image is the D3 asset the scene is made from.
- **One idea.** The shader does one thing well, scrubbed through the chapter's steps. Two effects stacked (glass and a glitch and a grain) is a demo, not a page.
- **Never generic:** no plasma, tunnel, starfield, fractal zoom, rainbow cosine palette or noise blob with nothing of the subject in it ([Tells](tells.md), depth as craft).

**What drives it**

| Input | How | Notes |
|---|---|---|
| The scroll | A GSAP timeline scrubbed by ScrollTrigger tweens `uProgress` (and any other uniform) as plain numbers; `onUpdate` draws | `scrub: 1` where the page scrolls natively, `scrub: true` under ScrollSmoother |
| The pointer | Only on a tech hero: `uPointer` follows a lerp (`value += (target - value) * 0.08`) and each pointer move draws | Off on touch and under reduced motion |
| A resize or a texture arriving | Draws once | Nothing else draws |
| Time | Never on its own | A simulation the brief asks for is the one exception (Essentials 14) |

**Its budget.** The frame is the scene's frame: pixel ratio 2 at most and 1.5 megapixels at most, so a canvas wider than about 870 by 870 CSS pixels draws at a lower ratio ([Performance](performance.md#canvas-webgl-and-shader-cost)). The shader holds 60 frames a second while the scroll scrubs it, measured in a 1512 by 800 window on a laptop's integrated GPU. The per-technique limits are in [Cost and performance](#cost-and-performance); a shader over them renders at a lower resolution and is upscaled, or is simplified, never shipped slow.

**Its still and its failure.** The scene's still (D6) is captured from the shader's most telling frame. It is the picture under reduced motion, without WebGL, below the widths E7 names, and whenever the shader fails to compile or the context is lost ([Failure and fallback](#failure-and-fallback)). The shader is warmed with `renderer.compileAsync` before the canvas fades in.

**Honest and safe.** A shader that draws something standing for a real thing (a device, a part, a chart of numbers) shows only what the brief supplies, or is a placeholder in the report. It never flashes more than three times a second and never moves large high-contrast stripes. Text sits beside it, not on it, unless measured to 4.5:1 on its worst frame.

**In the report.** The shader's name and what it does, the uniforms that drive it, its measured frame time at 1512 by 800, whether it was seen running on a real GPU (a headless test browser's software renderer accepts shaders that real drivers reject), and its still.

## Writing GLSL ES 3.00

WebGL2 compiles GLSL ES 3.00; this section is that language as a page's shader uses it. The blocks in this module leave out their first lines: `#version`, precision, and the declarations of the names the module shares (`vUv`, `fragColor`, `uProgress`, `uResolution`, `uPointer`, `uDpr`, `uMap`, `uColorA`, `uColorB`). [The first lines](#the-first-lines) shows them once. Moved into a `ShaderMaterial`, a block changes in three ways: delete any declaration of a name three injects, write `gl_FragColor` where it says `fragColor` (three declares the output under that alias, and the colour chunks read it), and end `main()` with the tone-mapping and colour-space chunks. What three adds, and why, is in [Three.js](threejs.md#shaders-and-tsl).

### The shader pair

| Stage | Runs | Reads | Writes |
|---|---|---|---|
| Vertex | Once per vertex: 4 for a plane of one segment, 66,049 for one of 256 × 256 segments | Attributes (`position`, `uv`), uniforms | `gl_Position` in clip space, and `out` values for the next stage |
| Rasteriser (fixed) | Once per triangle | The three `gl_Position`s | The pixels the triangle covers, each `out` value blended across it with perspective |
| Fragment | Once per covered pixel: 3.84 million for a 1200 × 800 frame at pixel ratio 2 | The blended values, uniforms, textures | One `vec4`, or nothing after `discard` |

- **The fragment stage does the work.** Cost is pixels covered times work per pixel; a page's shader is nearly always a plane whose fragment shader draws everything while its vertex shader passes `uv` through.
- **Move vertices only to change the shape** (a fold, a bend, a ripple): that needs segments, and the moved surface keeps its old normals ([Three.js](threejs.md#shaders-and-tsl), patterns).
- **What crosses between the stages is blended;** a value that must stay whole per triangle is `flat` ([Qualifiers](#qualifiers)).

```glsl
// vertex
void main() {
  vUv = uv;                                  // handed on, blended across each triangle
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

```glsl
uniform vec3 uGround;
uniform vec3 uInk;

void main() {
  float d = length(vUv - 0.5) - 0.45 * uProgress;   // the distance to a disc that grows with the scroll
  float px = fwidth(d);                            // how much d changes over one pixel
  float inside = clamp(0.5 - d / px, 0.0, 1.0);
  fragColor = vec4(mix(uGround, uInk, inside), 1.0);
}
```

**On a page:** the scene's plane carries the shader, sized to the pinned chapter's frame or the hero's visual column (D6), so the fragment count is that frame's pixels, never the page's.

### The first lines

| Rule | Value and reason |
|---|---|
| `#version 300 es` first *(critical)* | The source's very first characters. Chrome rejects even a blank line before it, and a template literal that opens on a new line is exactly that. Open the literal with the directive, or `.trim()` the string |
| Inside three | Never write it: a `ShaderMaterial` adds it, and a `RawShaderMaterial` adds it once `glslVersion: THREE.GLSL3` is set |
| Precision *(critical)* | `precision highp float;` and `precision highp int;` next, in every fragment shader of your own: the fragment stage has no default float precision |
| Output | `out vec4 fragColor;` (any name) in raw WebGL2. In a `ShaderMaterial` three declares the output and `gl_FragColor` names it; a second `out` of your own fails |

```glsl
#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
uniform float uProgress;
out vec4 fragColor;

void main() {
  fragColor = vec4(vUv, uProgress, 1.0);
}
```

**On a page:** three writes these lines for a `ShaderMaterial`; they matter when a raw shader sits in a template literal, and a fault in them fails the whole program, so the page shows its still.

### Precision

| Precision | A float on a phone's GPU | Breaks |
|---|---|---|
| `highp` | 32 bits: about 7 significant digits, range ±3.4 × 10³⁸ | Nothing a page draws |
| `mediump` | Often 16 bits: about 3 digits (steps of 1/1024 of the value), range ±65,504 | Coordinates past a few hundred, time, hashes, long sums |
| `lowp` | At least ±2 in steps of 1/256; often run as `mediump` | Anything but a colour already between 0 and 1 |

- **Large coordinates.** Between 256 and 512 a 16-bit float moves in steps of 0.25, so `fract(vUv * 400.0)` has four values per cell and a fine pattern turns to blocks; from 2,048 to 4,096 the step is 2, too coarse to name every pixel of a wide canvas. (`gl_FragCoord` itself is `highp`.)
- **Time.** A clock in seconds passes 64 within a minute, where the step is 1/16 s: motion falls to 16 positions a second. Scroll progress runs from 0 to 1 and has none of this, one more reason the page's shader runs on `uProgress`.
- **Hashes.** `fract(sin(x) * 43758.5453)` lives on digits only 32 bits keep; at 16 bits it returns a few values across wide areas. An integer hash on `uint` is exact ([Integers and bits](#integers-and-bits)).
- **`highp` in every fragment shader** *(critical)*. ES 3.0 hardware must support it there, so WebGL2 loses no device by asking; three asks by default (`precision` on the renderer or a material). `mediump` only for colour arithmetic measured as a phone's bottleneck.
- **Test where it differs.** Most laptop and desktop GPUs run `mediump` at 32 bits, so the bug rarely shows where the page is built; phone GPUs run it at 16.

**On a page:** `highp` throughout; the scene runs under 768 only when measured on a phone (E7), and a phone is where `mediump` would break it.

### Types and strict conversion

GLSL ES converts nothing by itself. Every mismatch is a compile error naming both types.

| Write | Not | Why |
|---|---|---|
| `float x = 1.0;` | `float x = 1;` | An `int` literal never becomes a `float` |
| `float(i) * 0.5` | `i * 0.5` | No operator takes an `int` and a `float` together |
| `vec3 c = vec3(1.0);` | `vec3 c = 1.0;` | A constructor converts and fills; an assignment does neither |
| `uint h = 7u;`, `0x9e3779b9u` | `uint h = 7;`, `0x9e3779b9` | A literal without `u` is an `int`, hexadecimal ones included |
| `ivec2(floor(p))` | `ivec2(p)` | `int()` drops the fraction toward zero, so -0.5 and 0.5 both give 0 and two cells merge |
| `mod(x, 1.0)`, `fract(x)` | `x % 1.0` | `%` takes integers only. `mod` and `fract` wrap negatives upward: `fract(-0.25)` is 0.75 |
| `all(lessThan(a, b))` | `if (a < b)` on vectors | `<` compares scalars. `lessThan`, `greaterThan`, `equal` return a `bvec`, which `any` and `all` reduce; `==` on two vectors is one `bool` |
| `mix(a, b, greaterThan(x, edge))` | A ternary per component | `mix` with a `bvec` picks per component |

**On a page:** most first compiles of a page's shader fail on these; the compile check in [Failure and fallback](#failure-and-fallback) catches them before the page ships.

### Vectors, swizzles and matrices

- **Swizzles:** `xyzw`, `rgba` and `stpq` name the same four parts, one set per swizzle. A part may repeat when read (`c.rrr`), never when written.
- **Arithmetic is per part:** `a * b` on two `vec3`s multiplies part by part; `dot`, `cross` (`vec3` only), `length`, `distance` and `normalize` do the geometry. `normalize` of a zero vector is undefined (NaN on most GPUs): divide by `max(length(v), 1e-6)` where a zero can occur.
- **Matrices are stored in columns.** `mat2(a, b, c, d)` has the columns (a, b) and (c, d); `m[1]` is the second column; `m * v` treats `v` as a column, and `v * m` multiplies by the transpose, which turns the other way.
- **three keeps that order.** `Matrix3.set()` and `Matrix4.set()` take values in rows, as on paper, and store columns; uniforms upload in columns, so a `Matrix4` arrives as a `mat4` unchanged.
- **ES 3.00 adds** `transpose`, `inverse`, `determinant` and non-square types (`mat2x3`). `inverse` per pixel repeats one result millions of times: invert on the CPU and pass the result.

```glsl
// Turns p anticlockwise by a (radians) as turn(a) * p
mat2 turn(float a) {
  vec2 cs = vec2(cos(a), sin(a));
  return mat2(cs.x, cs.y, -cs.y, cs.x);      // first column (cos, sin), second (-sin, cos)
}
```

**On a page:** the 2D turn carries every rotation a scrubbed shape makes ([Rotation, scale and shear](#rotation-scale-and-shear)); matrices from three need no transpose.

### Qualifiers

| Qualifier | On | Means |
|---|---|---|
| `in` | Vertex | One value per vertex from the geometry: an attribute |
| `in` | Fragment | A value from the vertex stage, blended across the triangle |
| `out` | Vertex | Handed to the rasteriser |
| `out` | Fragment | The colour written; with two or more, each takes `layout(location = n)` |
| `uniform` | Both | One value for the whole draw, read-only |
| `const` | Anywhere | Fixed at compile time; in ES 3.00 a built-in called on constants counts |
| `flat` | A matching `out` and `in` | Not blended: every pixel of a triangle takes its last vertex's value. Required for `int` and `uint` values |
| `centroid` | A matching `out` and `in` | Under multisampling, evaluated inside the covered part of an edge pixel |
| `highp`, `mediump`, `lowp` | One declaration | That name's precision alone |

```glsl
// vertex
flat out int vTile;

void main() {
  vTile = gl_InstanceID;                     // which copy of the tile this vertex belongs to
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

`gl_InstanceID` (the copy's index) and `gl_VertexID` exist in the vertex stage only. The fragment stage declares `flat in int vTile;` and times each tile from it: `smoothstep(float(vTile) / 24.0, float(vTile) / 24.0 + 0.1, uProgress)` brings 24 tiles in one after another.

**On a page:** `uniform` carries everything GSAP tweens; `flat` carries a tile's index when the product's screens are instanced tiles arriving in turn as the chapter scrolls.

### Built-ins a page uses

| Built-in | Gives | Watch |
|---|---|---|
| `gl_FragCoord` | The pixel's centre in drawing-buffer pixels (CSS pixels × pixel ratio) from the canvas's bottom-left; `.z` its depth | Its y runs up, the DOM's down. It counts from the canvas, not the plane: anything on a mesh uses `vUv` |
| `gl_FrontFacing` | `true` on a triangle's front | With `side: THREE.DoubleSide`, a card's back can show another picture |
| `dFdx(v)`, `dFdy(v)` | The change of `v` to the next pixel across and up, measured in groups of 2 × 2 | Undefined in a branch that some pixels of a group skip: take them at the top of `main()`. They spike where `v` jumps (`fract`, the `atan` seam) |
| `fwidth(v)` | `abs(dFdx(v)) + abs(dFdy(v))`: the change of `v` over one pixel | The basis of every smooth edge in [Shapes from distance](#shapes-from-distance) |
| `texture(s, uv)` | A filtered sample, its mip level chosen from how fast `uv` changes | Where `uv` jumps (tiles cut by `fract`), a one-pixel seam of the smallest mip: `textureGrad(s, uv, dFdx(q), dFdy(q))` with `q` the unbroken coordinate |
| `textureLod(s, uv, lod)` | A sample at the mip level given | A blur by level, or a sample inside a branch |
| `texelFetch(s, ivec2(x, y), lod)` | One texel exactly, unfiltered, by integer position | No wrap: keep the position inside the image. For data images and render targets read pixel for pixel |
| `textureSize(s, lod)` | The image's size in texels | The image's aspect, for fitting it without a uniform |

**On a page:** `vUv` for everything on the plane; `gl_FragCoord` only for a pattern fixed to the screen (a dither that must not swim as the plane moves); `fwidth` for every edge; `textureSize` to fit D3's image.

### Functions

- **Defined, or declared, before the first call.** A call to a function defined further down fails with the misleading "no matching overloaded function found": reorder, or write a prototype above.
- **Parameters are copies.** `in` (the default) copies in; `out` starts undefined and copies back on return; `inout` does both. Arrays and structs copy whole; a constant cannot go to `out` or `inout`.
- **No recursion,** direct or through another function: write the loop. **Overloads** by parameter type are allowed, default arguments are not.
- **Every path returns.** A function that can fall off its end compiles in Chrome without a word and returns garbage.
- **Few, small helpers.** On Windows the browser translates the shader for Direct3D, whose compiler inlines every call, so a helper called inside a long unrolled loop multiplies the code compiled ([Shaders](scroll-3d.md#shaders) records 40 seconds for one called 16 times).

```glsl
float ringMask(vec2 p, float radius, out float angle);   // the prototype: callable from here on

vec3 shade(vec2 p) {
  float angle;
  float ring = ringMask(p, 0.3, angle);
  return vec3(ring, angle / 6.2831853 + 0.5, 0.0);
}

float ringMask(vec2 p, float radius, out float angle) {
  angle = atan(p.y, p.x);
  float off = abs(length(p) - radius);
  return 1.0 - smoothstep(0.0, 2.0 * fwidth(off), off);
}

void main() {
  fragColor = vec4(shade(vUv - 0.5), 1.0);
}
```

**On a page:** a page's shader is a few named helpers (`sdRoundBox`, `coverUv`, `blendUnite`) and a short `main()`: quick to read in review, quick to compile on Windows.

### Loops and branches

- **A constant bound and an early `break`.** ES 3.00 compiles a loop counted by a uniform, but a constant bound states the worst cost, lets the compiler unroll a short loop, and cannot run away when a uniform arrives wrong.
- **No loop that can run long** *(critical)*. An operating system resets a GPU that stops answering for about 2 s (the Windows default), and every WebGL context in the browser is lost with it, other tabs included.
- **A branch on a uniform is free; one on a per-pixel value can cost both sides.** Pixels run in groups (32 or so), and a group that disagrees runs both paths. Branch to skip heavy work over large calm areas; pick between two cheap values with `mix` and `step`.
- **The rest exists:** `while`, `do`, `continue`, `switch`. An array read at a per-pixel index compiles but can be slow on some GPUs: keep such tables short.

```glsl
const int MOST_RINGS = 8;

void main() {
  vec2 p = vUv - 0.5;
  float px = fwidth(length(p));              // derivatives first, before the loop branches
  float drawn = 1.0 + 7.0 * uProgress;       // how many rings the scroll has reached
  float ink = 0.0;
  for (int i = 0; i < MOST_RINGS; i++) {
    if (float(i) >= drawn) break;
    float off = abs(length(p) - (0.05 + 0.05 * float(i)));
    ink = max(ink, clamp(1.5 - off / px, 0.0, 1.0));    // a ring two pixels wide
  }
  fragColor = vec4(vec3(ink), 1.0);
}
```

**On a page:** loops stay short with constant bounds: 3 × 3 neighbours, 5 noise octaves, 64 march steps at most (D8's budget).

### Integers and bits

- **32 bits:** `int` signed and `uint` unsigned, both `highp`; arithmetic with `+ - * / %`, bits with `& | ^ ~ << >>`.
- **No mixing:** a `uint` times an `int` fails; convert with `uint(i)`, which keeps the bits of a negative `int`. Shifts take either kind on either side.
- **Division truncates** toward zero, and `%` with a negative operand is undefined: wrap negative cells with `uint` or float `mod`.
- **A float's exact bits:** `floatBitsToUint(x)` (and back with `uintBitsToFloat`) hashes a float without rounding it first.

An integer hash gives neighbouring inputs unrelated outputs, the same on every GPU:

```glsl
// Scrambles 32 bits so that neighbouring inputs land far apart
uint scramble(uint v) {
  v ^= v >> 16;
  v *= 0x21f0aaadu;
  v ^= v >> 15;
  v *= 0xd35a2d97u;
  v ^= v >> 15;
  return v;
}

// One value from 0 to 1 per grid cell
float cellRandom(ivec2 cell) {
  uint h = scramble(uint(cell.x) ^ scramble(uint(cell.y) + 0x9e3779b9u));
  return float(h >> 8) / 16777216.0;         // the top 24 bits, each value exact in a float
}
```

**On a page:** per-tile variation (each of the product's screens arriving at its own moment), the order of a dither, and the hash under every noise ([Noise](#noise)).

### `const` and `#define`

- **`const` for every fixed number and vector:** typed, scoped and folded by the compiler. ES 3.00 lets it call built-ins on constants, as `LIGHT_DIR` below does; ES 1.00 did not.
- **`#define` for what the preprocessor must decide:** an `#if`, and three's `defines`, each change of which builds a new program ([Three.js](threejs.md#shaders-and-tsl)). A macro is pasted text with no type or scope: parenthesise each argument and the whole body, or `1.0 / SQUARE(a + b)` expands wrongly.
- **three's macros clash.** `#include <common>` defines `PI`, `PI2`, `PI_HALF`, `RECIPROCAL_PI`, `EPSILON` and `saturate`, so a later `const float PI = 3.14159;` reads as `const float 3.141592653589793 = …` and fails. After the include use three's `PI`; without it, name your own `TAU`.

```glsl
const float TAU = 6.28318530718;
const vec3 LIGHT_DIR = normalize(vec3(-0.4, 0.8, 0.45));   // folded at compile time
#define SAMPLES 4                                           // read by the preprocessor
#define SQUARE(x) ((x) * (x))

void main() {
  float lit = max(dot(LIGHT_DIR, vec3(0, 0, 1)), 0.0);
#if SAMPLES > 2
  lit = SQUARE(lit);
#endif
  fragColor = vec4(vec3(lit * fract(vUv.x * TAU)), 1.0);
}
```

**On a page:** numbers as `const`; a `#define` only where three's `defines` picks a variant once (fewer steps on a phone), never per frame.

### Names never to use

- **Reserved words** *(critical)*. The qualifiers `flat`, `smooth`, `centroid`, `layout`, `invariant`, the keyword `default`, and the words held for later: `sample`, `filter`, `input`, `output`, `common`, `active`, `patch`, `partition`, `half`, `fixed`, `long`, `short`, `double`, `unsigned`, `union`, `class`, `cast`, `this`, `using`, `inline`, `noinline`, `static`, `public`, `extern`, `external`, `template`, `namespace`, `interface`, `resource`, `enum`, `typedef`, `sizeof`, `goto`, `asm`, `volatile`, `coherent`, `restrict`, `readonly`, `writeonly`, `subroutine`, `noperspective`, `superp`, `attribute`, `varying`. A page's shader trips on four: `half` (half a size), `union` (a boolean), `smooth` (a softening width) and `sample` (a texture read).
- **Prefixes:** names beginning `gl_`, `webgl_` or `_webgl_` are the browser's, and no name may hold two underscores in a row.
- **Built-in functions as variables.** `float step = 0.1;` compiles until `step()` is called in the same scope; so do `texture`, `length`, `distance`, `mix`, `sign` and `mod`.
- **three's names in a `ShaderMaterial`:** the attributes and matrices ([Three.js](threejs.md#shaders-and-tsl)), and from the fragment prefix `viewMatrix`, `cameraPosition`, `isOrthographic`, `toneMapping`, `linearToOutputTexel`, `sRGBTransferEOTF`, `sRGBTransferOETF` and `luminance`. A function of your own called `luminance` fails; call it `lumaOf`.
- **A test browser is not proof.** A software renderer accepts some of these that the visitor's GPU driver rejects ([Shaders](scroll-3d.md#shaders)): search each shader for them after every change.

**On a page:** this list is the search run over every shader before it ships, because the failure shows only on real hardware.

### Compiler errors and their fixes

Messages as Chrome reports them, each reproduced for this table; other browsers word some differently. In a `ShaderMaterial` the line numbers count from the top of the source three assembled, dozens of lines above yours, and three's default report prints the lines round the fault.

| Message (Chrome) | Cause | Fix |
|---|---|---|
| `#version directive must occur before anything else, except for comments and white space` | A blank line or anything else before `#version` | Open the source with the directive, or `.trim()` it |
| `No precision specified for (float)` | A raw fragment shader without a precision line | `precision highp float;` after `#version` |
| `'varying' : Illegal use of reserved word` | An ES 1.00 keyword in a raw ES 3.00 shader | `out` in the vertex stage, `in` in the fragment |
| `'texture2D' : no matching overloaded function found` | An ES 1.00 function | `texture()` |
| `'gl_FragColor' : undeclared identifier` | The ES 1.00 output in a raw shader; only three's `ShaderMaterial` aliases it | `out vec4 fragColor;` |
| `'fragCoord' : undeclared identifier` | Code written for a `mainImage(out vec4, in vec2 fragCoord)` entry point | `gl_FragCoord.xy`, and one `main()` |
| `'=' : cannot convert from 'const int' to 'highp float'` | `float x = 1;` | `1.0` |
| `'*' : wrong operand types - no operation '*' exists that takes a left-hand operand of type 'highp int' and a right operand of type 'const float'` | An `int` times a `float` | `float(i) * 0.5` |
| `'=' : dimension mismatch` | `vec3 c = 1.0;` | `vec3(1.0)` |
| `'name' : no matching overloaded function found` | A call before the definition, or an argument of the wrong type (`vec3` to a `vec2` parameter) | Define first or write a prototype; check each argument |
| `'sample' : Illegal use of reserved word` (a bare `syntax error` for `flat`, `smooth`, `layout`, `default`) | A reserved word as a name | Rename: `tap`, `soft`, `area` |
| `'step' : function name expected` | A variable named after a built-in, then the built-in called | Rename the variable |
| `l-value required (can't modify a uniform "uProgress")` | Writing to a uniform | Copy it to a local first |
| `'=' : cannot convert from 'const int' to 'highp uint'` | `uint h = 7;`, or a hex literal without `u` | `7u`, `0x9e3779b9u` |
| `'in' : must use 'flat' interpolation here` | An `int` passed between stages | `flat out` and `flat in` |
| `must explicitly specify all locations when using multiple fragment outputs` | Your own `out vec4` in a `ShaderMaterial`, beside three's | `gl_FragColor` there; in a raw shader, `layout(location = n)` on each output |
| `'include' : invalid directive name` | `#include <…>` in raw WebGL2, which has no includes | A `ShaderMaterial`, which resolves them, or the chunk's code pasted in |
| `'?:' : ternary operator is not allowed for structures in ESSL 1.0 and webgl` | `cond ? hitA : hitB` on structs; WebGL refuses it in ES 3.00 too | `if` and `else` |
| `'luminance' : function already has a body` | A function named like one three's prefix declares | Rename |
| `'3.141592653589793' : syntax error` | `const float PI` after `#include <common>` | three's `PI`, or another name |
| `'uv' : redefinition` | Declaring an attribute three injects | Delete the declaration |
| `Recursive function call in the following call chain` | Recursion | A loop |

**On a page:** any of these leaves the frame empty, so the page shows its still ([Failure and fallback](#failure-and-fallback)); read the message in the console before changing anything.

## Coordinates and space

Everything a fragment shader draws is a function of where the pixel is. This section sets that position up: the space it is measured in, how it is centred and fitted, and how it is turned, repeated, folded and bent before a shape or an image reads it. In `vUv` and in `gl_FragCoord` the y axis runs up; the DOM's runs down.

### UV space and pixel space

| Space | From | Runs | Use for |
|---|---|---|---|
| UV | `vUv`, from the geometry's `uv` | 0 to 1 across the mesh, (0, 0) at its bottom-left | Anything on the surface: a picture on a plane, a shape on a card. It stays on the surface however the camera moves |
| Pixel | `gl_FragCoord.xy` | Pixel centres from 0.5 to the drawing buffer's width (and height) less 0.5 | Anything fixed to the screen: a dither, grain or halftone locked to the pixel grid |
| Centred | Either, moved to the middle and scaled by one side | -1 to 1 along the shorter side | Shapes, angles, rays |

- **Pixels are device pixels.** At pixel ratio 2 one CSS pixel is 2 × 2 of `gl_FragCoord`; a pattern 3 CSS pixels wide uses `3.0 * uDpr`, with `uDpr` from `renderer.getPixelRatio()`.
- **The canvas, not the plane:** `gl_FragCoord` counts from the canvas's corner wherever the plane sits; a plane that moves or turns reads `vUv`.
- **`uResolution` is the drawing buffer's size,** from `renderer.getDrawingBufferSize(target)`, updated on every resize.
- **The pointer in UV:** `(x / width, 1 - y / height)` against the canvas's `getBoundingClientRect()`, so its y runs up like `vUv`.

**On a page:** UV for nearly everything the scene's shader draws; pixel space only for a screen-locked dither or grain on a plane that does not move.

### Aspect and centring

`vUv` stretches with the plane: a circle drawn in it is an ellipse on any plane that is not square. Centre it and scale one axis by the plane's aspect (width over height), passed as `uAspect` and updated with the frame.

```glsl
uniform float uAspect;                       // the plane's width over its height

// Centred, the shorter side running from -1 to 1: a centred mark stays whole on any frame shape
vec2 centred(vec2 uv) {
  vec2 p = uv * 2.0 - 1.0;
  return uAspect > 1.0 ? vec2(p.x * uAspect, p.y) : vec2(p.x, p.y / uAspect);
}

// The same from pixels, for a pass that covers the whole canvas
vec2 centredPx(vec2 px) {
  return (2.0 * px - uResolution) / min(uResolution.x, uResolution.y);
}

void main() {
  float d = length(centred(vUv)) - 0.8;      // a disc that stays round on any plane
  float px = fwidth(d);
  fragColor = vec4(vec3(clamp(0.5 - d / px, 0.0, 1.0)), 1.0);
}
```

- **Divide by the shorter side to contain:** the square from -1 to 1 stays in view on every frame shape. Dividing by the longer side fills the frame and crops that square, which suits a ground, not a mark.
- **The frame changes shape:** the hero's visual column at 1024 and a full-width band at 1440 differ, and only the shorter-side form keeps a centred mark whole on both.

**On a page:** every shader that draws a shape or a mark; `uAspect` is set in the resize handler that sizes the renderer.

### Fitting an image: cover and contain

D3's image rarely has the plane's aspect. Cover crops it to fill the plane, as CSS `object-fit: cover` does; contain shows it whole with ground round it.

```glsl
uniform float uPlaneAspect;                  // the plane's width over its height
uniform vec2 uFocus;                         // the point of the image to keep in view, 0 to 1 each way

vec2 coverUv(vec2 uv, float imageAspect, float zoom) {
  float ratio = uPlaneAspect / imageAspect;
  vec2 shown = vec2(min(ratio, 1.0), min(1.0 / ratio, 1.0)) / zoom;   // the share of the image in view
  vec2 centre = mix(shown * 0.5, 1.0 - shown * 0.5, uFocus);          // moves the crop, never past an edge
  return centre + (uv - 0.5) * shown;
}

void main() {
  ivec2 size = textureSize(uMap, 0);
  float zoom = mix(1.0, 1.12, uProgress);    // a slow push across the chapter
  fragColor = texture(uMap, coverUv(vUv, float(size.x) / float(size.y), zoom));
}
```

- **The share in view:** a plane wider than the image shows all its width and `1 / ratio` of its height; a taller one the reverse. The two `min`s pick the case without a branch.
- **`uFocus` is `object-position`:** (0.5, 0.5) centres, (0.5, 0.8) keeps the upper part; the `mix` holds the crop inside the image at any zoom of 1 or more.
- **Contain:** `max` in place of both `min`s, and the ground wherever the result leaves 0 to 1, its edge smoothed like a shape's ([Drawing them](#drawing-them-fill-stroke-glow-and-shadow)).
- **The aspect** from `textureSize` once the texture has arrived (when the page draws anyway), or from `texture.image.width / texture.image.height` as a uniform. A colour image is tagged `SRGBColorSpace` ([Three.js](threejs.md#shaders-and-tsl)).

**On a page:** the quiet scene's D3 asset, the gradient or the ASCII image, fitted to its plane with its centre of interest kept by `uFocus`; a push of up to 12% is its scrubbed move.

### Pixel-sized units with `fwidth`

`fwidth(v)` is the change of `v` over one pixel, so dividing a measure by it turns that measure into pixels, whatever the scale, the perspective or the pixel ratio.

```glsl
uniform float uCells;                        // grid cells across the plane
uniform float uLine;                         // line width in CSS pixels

void main() {
  vec2 p = vUv * uCells;
  vec2 perPixel = fwidth(p);                 // grid units per device pixel, on each axis
  vec2 offLine = abs(fract(p - 0.5) - 0.5) / perPixel;     // pixels to the nearest line on each axis
  float fromLine = min(offLine.x, offLine.y);
  float line = clamp(0.5 * uLine * uDpr + 0.5 - fromLine, 0.0, 1.0);
  line *= 1.0 - smoothstep(0.15, 0.35, max(perPixel.x, perPixel.y));   // fade out before cells shrink below 7 pixels
  fragColor = vec4(vec3(line), 1.0);
}
```

- **Lines keep their width at any distance.** On a plane in perspective the far side shrinks and `fwidth` grows with it, so a line set in pixels stays put; a width set in UV thins to nothing.
- **Fade the fine end.** Cells of a few pixels shimmer as moiré while the scroll moves the plane; the last line fades the grid out between about 7 and 3 pixels a cell.
- **A scalar width** for a shape is `fwidth(d)` of its distance ([Shapes from distance](#shapes-from-distance)).

**On a page:** the grid ground under a tech kind's data or structure scene (a developer tool, an infrastructure product), its lines one CSS pixel at every width and pixel ratio, for a few instructions a pixel.

### Rotation, scale and shear

- **Move the coordinates, not the picture.** To turn a shape by +a, turn the coordinates by -a; to grow it twice as large, halve them; to move it right by 0.2, subtract 0.2.
- **Reverse the picture's order:** for a shape turning about its own centre, subtract the centre, then turn, then scale.
- **Scaling the coordinates scales the distances** read in them: multiply the result back ([Keeping distances honest](#keeping-distances-honest)).
- **Shear** slants one axis by the other and stretches distances unevenly: the edge holds, exact outlines do not.

```glsl
mat2 turn(float a) {
  vec2 cs = vec2(cos(a), sin(a));
  return mat2(cs.x, cs.y, -cs.y, cs.x);
}
mat2 slantX(float k) { return mat2(1.0, 0.0, k, 1.0); }      // x moves by k for each unit of y

float sdBox(vec2 p, vec2 ext) {
  vec2 q = abs(p) - ext;
  return length(max(q, 0.0)) + min(0.0, max(q.x, q.y));
}

void main() {
  vec2 p = vUv - 0.5;
  vec2 centre = vec2(0.1, 0.0);
  float angle = uProgress * 1.5707963;       // a quarter turn across the chapter
  float scale = mix(0.6, 1.0, uProgress);
  vec2 q = turn(-angle) * (p - centre) / scale;
  float d = sdBox(slantX(-0.2) * q, vec2(0.15, 0.1)) * scale;
  float px = fwidth(d);
  fragColor = vec4(vec3(clamp(0.5 - d / px, 0.0, 1.0)), 1.0);
}
```

To turn about a point `c`: `turn(-a) * (p - c) + c`. Two turns in a row are one turn by the sum of the angles.

**On a page:** a shape that turns, grows or slants as the chapter scrolls, its angle and scale from `uProgress`; the cost is negligible.

### Tiling with `fract` and the cell id

`floor` names the cell a point is in; `fract` gives its place inside it. With the integer hash, each cell can differ.

```glsl
uint scramble(uint v) {
  v ^= v >> 16; v *= 0x21f0aaadu; v ^= v >> 15; v *= 0xd35a2d97u; v ^= v >> 15;
  return v;
}
float cellRandom(ivec2 cell) {
  return float(scramble(uint(cell.x) ^ scramble(uint(cell.y) + 0x9e3779b9u)) >> 8) / 16777216.0;
}

uniform float uAspect;
uniform float uColumns;

void main() {
  vec2 p = vUv * vec2(uColumns, uColumns / uAspect);   // square cells on any plane
  vec2 cell = floor(p);
  vec2 local = fract(p) - 0.5;               // -0.5 to 0.5 inside each cell
  float due = 0.8 * cellRandom(ivec2(cell)); // when this cell arrives
  float grown = 0.35 * smoothstep(due, due + 0.2, uProgress);
  float d = length(local) - grown;
  float px = fwidth(p.x);                    // from p, which never jumps, not from d or local
  fragColor = vec4(vec3(clamp(0.5 - d / px, 0.0, 1.0)), 1.0);
}
```

- **Square cells** on a plane that is not square: divide the rows by the aspect, as above. **Offset rows** like brickwork: `p.x += 0.5 * mod(floor(p.y), 2.0);` before taking the cell.
- **Edges jump.** At a border, `local` and everything made from the cell id jump, and `fwidth` of them spikes into a line of grey pixels along every border. Take the pixel width from the unbroken `p`, and sample an image inside a cell with `textureGrad`.
- **A shape stays inside its cell,** or the border cuts it; one that crosses needs its neighbours ([Repeating shapes](#repeating-shapes)).

**On a page:** a field of the product's data points or screens arriving cell by cell as the scroll runs (`software`, `hardware`), the hash setting each one's moment; the halftone and dither cells of [Image and surface effects](#image-and-surface-effects) start here.

### Mirrors and folds

- **`abs(p)` folds the plane into one quarter,** so a shape drawn there appears four times; `p.x = abs(p.x)` gives left-right symmetry at half the work.
- **Mirrored repeat** runs 0 to 1 and back, so neighbouring copies of an image meet edge to edge. For a texture, `MirroredRepeatWrapping` does it in the sampler, the cheaper way.
- **A fold across any line** through the centre reflects the half behind it onto the half in front, and keeps a distance field right for a shape wholly on the kept side.

```glsl
// Reflects the half of the plane behind the line (unit normal n, through the origin) onto the front half
vec2 foldAcross(vec2 p, vec2 n) {
  return p - 2.0 * min(dot(p, n), 0.0) * n;
}

// 0 to 1 then back to 0, so neighbouring copies meet edge to edge
vec2 mirrorRepeat(vec2 uv) {
  return 1.0 - abs(1.0 - mod(uv, 2.0));
}
```

**On a page:** symmetric marks and device outlines at half the cost; mirrored repeat to carry D3's image across a plane wider than the image without a visible seam.

### Polar and log-polar coordinates

A point as its distance from the centre and its angle: `radius = length(p)`, `angle = atan(p.y, p.x)`.

```glsl
const float TAU = 6.28318530718;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float radius = length(p);
  float angle = atan(p.y, p.x);              // -pi to pi, anticlockwise from +x; the seam lies along -x
  float ticks = 60.0;
  float across = abs(fract(angle / TAU * ticks) - 0.5);    // 0 on a tick, 0.5 between; a whole count hides the seam
  float perPixel = ticks * length(fwidth(p)) / (TAU * max(radius, 1e-4));   // from p, which has no seam
  float onTick = clamp(0.5 - (across - 0.06) / perPixel, 0.0, 1.0);
  float inner = mix(0.95, 0.6, uProgress);   // the ticks lengthen inward as the scroll runs
  float rw = fwidth(radius);
  float band = smoothstep(inner - rw, inner + rw, radius) * (1.0 - smoothstep(0.95 - rw, 0.95 + rw, radius));
  fragColor = vec4(vec3(onTick * band), 1.0);
}
```

- **Range and seam.** `atan(y, x)` returns -π to π, anticlockwise from +x, and jumps where it crosses -x. `angle / TAU + 0.5` runs 0 to 1 round the circle; `fract(0.25 - angle / TAU)` is 0 at twelve o'clock and rises clockwise, the way a dial reads.
- **The centre.** `atan(0.0, 0.0)` is undefined, and `1.0 / radius`, `log(radius)` or `normalize(p)` there need `max(radius, 1e-4)`.
- **No `fwidth` of the angle:** it spikes at the seam and draws a hairline along -x. Work the change per pixel out from `p`, as above; a pattern repeated a whole number of times round the circle has no seam to show.
- **Back to x and y:** `radius * vec2(cos(angle), sin(angle))`.
- **Log-polar,** `vec2(log(radius), angle)`, turns scaling into a shift along its first axis and turning into a shift along its second: rings of a pattern keep their proportions as they widen, and adding to the first axis moves every ring outward by one factor.

**On a page:** dials, gauges and a meter's ticks on a tech kind's data scene, scrubbed to the figure the copy names. Log-polar rarely: the rings of a radial data scene; the endless zoom it makes easy is a stock look (Essentials 2).

### Folds round a centre: kaleidoscopes and rings of copies

```glsl
const float TAU = 6.28318530718;

// Folds the plane into `count` mirrored wedges round the centre: a pattern drawn once fills them all
vec2 foldWedges(vec2 p, float count) {
  float wedge = TAU / count;
  float ang = abs(mod(atan(p.y, p.x), wedge) - 0.5 * wedge);   // each wedge mirrored about its middle
  return length(p) * vec2(cos(ang), sin(ang));
}

// Repeats the space `count` times round the centre, unmirrored; each copy's middle on the local +x axis
vec2 aroundCircle(vec2 p, float count, out float index) {
  float wedge = TAU / count;
  float ang = atan(p.y, p.x) + 0.5 * wedge;
  index = mod(floor(ang / wedge), count);    // 0 to count - 1
  ang = mod(ang, wedge) - 0.5 * wedge;
  return length(p) * vec2(cos(ang), sin(ang));
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float index;
  vec2 q = aroundCircle(p, 8.0, index);
  float shown = smoothstep(index / 8.0, index / 8.0 + 0.1, uProgress);   // the eight arrive in turn
  float d = length(q - vec2(0.6, 0.0)) - 0.09 * shown;
  float px = fwidth(length(p));              // from p: d jumps at each wedge's border
  fragColor = vec4(vec3(clamp(0.5 - d / px, 0.0, 1.0)), 1.0);
}
```

- **A fold mirrors,** so the pattern is symmetric inside each wedge. **A ring of copies** repeats unmirrored and hands back each copy's index, so each can arrive at its own moment or take its own colour.
- **One drawing, n copies:** the pattern costs the same however many wedges there are. Whole counts only (a fraction leaves one odd wedge at the seam), and each copy inside its wedge, or the wedge's edge cuts it.

**On a page:** a ring of copies for a device's ports, a dial's marks, or the services a product connects round its mark, each arriving in turn. **Not on a page:** a mirrored kaleidoscope of an image as a picture of its own, a stock look that says nothing of the subject; the fold earns its place inside the polygon and the star below.

### Spirals and twists

A twist turns each point by an angle that depends on its radius: strong at the centre, nothing at the edge.

```glsl
// Turns each point by an angle falling from `amount` at the centre to none at radius 1
vec2 twist(vec2 p, float amount) {
  float a = amount * (1.0 - smoothstep(0.0, 1.0, length(p)));
  vec2 cs = vec2(cos(a), sin(a));
  return mat2(cs.x, cs.y, -cs.y, cs.x) * p;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  vec2 q = twist(p, 2.5 * (1.0 - uProgress));   // twisted as the chapter opens, straight at its end
  fragColor = texture(uMap, q * 0.5 + 0.5);
}
```

- **An Archimedean spiral** is a level of `fract(arms * angle / TAU - turns * radius)`: constant along each arm, its turns evenly spaced. **A logarithmic one** puts `log(radius)` in place of `radius`, for arms that widen as they leave the centre.
- **A twist driven to zero** returns the picture exactly, so the scroll can wind it back.

**On a page:** the twist that unwinds D3's gradient into place on the quiet scene; a spiral only as the path a reveal follows (a mask whose threshold is `uProgress`). **Not on a page:** a spiral that turns: high-contrast stripes in motion, and a stock look (Essentials 13).

### A camera ray

Ray marching ([Three dimensions by ray marching](#three-dimensions-by-ray-marching)) starts with one ray per pixel from a camera that looks at a point.

```glsl
// The ray through pixel p (y from -1 to 1) for a camera at eye looking at target, vertical field of view fovY
vec3 cameraRay(vec2 p, vec3 eye, vec3 target, float fovY) {
  vec3 toward = normalize(target - eye);
  vec3 across = normalize(cross(toward, vec3(0, 1, 0)));
  vec3 upward = cross(across, toward);
  float focal = 1.0 / tan(0.5 * fovY);
  return normalize(p.x * across + p.y * upward + focal * toward);
}

void main() {
  vec2 p = (2.0 * gl_FragCoord.xy - uResolution) / uResolution.y;
  float swing = uProgress * 1.2;             // the eye travels about 70 degrees round the target
  vec3 eye = vec3(3.0 * sin(swing), 1.2, 3.0 * cos(swing));
  vec3 dir = cameraRay(p, eye, vec3(0.0), radians(40.0));
  fragColor = vec4(dir * 0.5 + 0.5, 1.0);    // drawn as colour to check it: right reads red, up green
}
```

- **Three axes from one direction:** `toward` the target, `across` from that crossed with the world's up, `upward` from `across` crossed with `toward`. Looking straight up or down makes that cross product zero: keep the eye off the vertical through the target.
- **Field of view as three has it:** `PerspectiveCamera.fov` is vertical and in degrees, so divide `p` by the height and pass `radians(fov)`; the marched picture then frames like the scene's camera.
- **The eye moves with `uProgress`,** tweened by the chapter's timeline, never with time. **Beside meshes,** a marched object takes three's own camera: the ray rebuilt from `cameraPosition` and the inverse projection and view matrices, so both agree.

**On a page:** the first line of a ray-marched object in a dark tech hero, at half resolution and 64 steps at most (D8).

## Shapes from distance

### What a distance field is

A signed distance function returns how far a point is from a shape's edge: negative inside, zero on the edge, positive outside. That one number gives the fill (its sign), a smooth edge (its value near zero over `fwidth`), an outline (its absolute value), a glow (its value outside) and a shadow (the same field moved). Shapes drawn this way are sharp at any size and pixel ratio, combine with `min` and `max`, and morph by mixing numbers a GSAP timeline scrubs.

- **Exact** when the value is the true distance everywhere; **a bound** when it never overstates the distance but may understate it.
- **What needs which:** a smooth edge needs the field right only near zero; outlines, glows and offsets need it right further out; ray marching needs at least a bound, or rays overshoot ([Keeping distances honest](#keeping-distances-honest)).
- **Units near 1:** shapes about 1 unit across keep float precision and make every width read as a share of the shape.

**On a page:** a tech kind's structure as distance shapes (D8): its stages, its nodes, a gauge, its mark, crisp at any width on the scene's plane and scrubbed through uniforms.

### A library of primitives

Each shape is centred on the origin; turn and move it with [Rotation, scale and shear](#rotation-scale-and-shear). `ext` is a half-extent (never `half`, which is reserved).

```glsl
float sdCircle(vec2 p, float radius) {
  return length(p) - radius;
}

float sdBox(vec2 p, vec2 ext) {
  vec2 q = abs(p) - ext;                     // outside a corner both parts are positive
  return length(max(q, 0.0)) + min(0.0, max(q.x, q.y));
}

float sdRoundBox(vec2 p, vec2 ext, float r) {
  return sdBox(p, ext - r) - r;              // shrink, then grow back with round corners
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a, ap = p - a;
  float t = clamp(dot(ap, ab) / dot(ab, ab), 0.0, 1.0);   // the nearest point's place along the segment
  return length(ap - ab * t);
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  return sdSegment(p, a, b) - r;
}

// Squared distance to the edge from a to b (x), and which side of that edge p lies on (y)
vec2 edgeTo(vec2 p, vec2 a, vec2 b) {
  vec2 e = b - a, w = p - a;
  vec2 gap = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  return vec2(dot(gap, gap), e.x * w.y - e.y * w.x);
}

float sdTriangle(vec2 p, vec2 c0, vec2 c1, vec2 c2) {
  vec2 s0 = edgeTo(p, c0, c1), s1 = edgeTo(p, c1, c2), s2 = edgeTo(p, c2, c0);
  float nearest = sqrt(min(min(s0.x, s1.x), s2.x));
  // inside when p is on the same side of all three edges, whichever way the corners run
  bool inside = (s0.y >= 0.0 && s1.y >= 0.0 && s2.y >= 0.0) || (s0.y <= 0.0 && s1.y <= 0.0 && s2.y <= 0.0);
  return inside ? -nearest : nearest;
}

// `sides` sides, corners on a circle of radius r, one side facing +x
float sdPolygon(vec2 p, float r, float sides) {
  float wedge = 3.14159265 / sides;          // half the angle one side spans
  float ang = mod(atan(p.y, p.x) + wedge, 2.0 * wedge) - wedge;
  vec2 q = length(p) * vec2(cos(ang), abs(sin(ang)));
  vec2 corner = r * vec2(cos(wedge), sin(wedge));
  q -= vec2(corner.x, clamp(q.y, 0.0, corner.y));          // from the nearest point of that side
  return length(q) * sign(q.x);
}

// `points` tips on a circle of radius outer, the valleys between at radius inner; one tip on +x
float sdStar(vec2 p, float outer, float inner, float points) {
  float wedge = 3.14159265 / points;
  float ang = mod(atan(p.y, p.x) + wedge, 2.0 * wedge) - wedge;
  vec2 q = length(p) * vec2(cos(ang), abs(sin(ang)));
  vec2 tip = vec2(outer, 0.0);
  vec2 valley = inner * vec2(cos(wedge), sin(wedge));
  vec2 e = valley - tip, w = q - tip;
  vec2 gap = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  return length(gap) * sign(e.y * w.x - e.x * w.y);        // negative on the centre's side of the edge
}

// An arc of radius r opening `aperture` radians either side of +y, round-ended; w is half its thickness
float sdArc(vec2 p, float r, float aperture, float w) {
  p.x = abs(p.x);
  vec2 end = r * vec2(sin(aperture), cos(aperture));
  float d = end.y * p.x < end.x * p.y ? abs(length(p) - r) : length(p - end);
  return d - w;
}

float sdRing(vec2 p, float r, float w) {
  return abs(length(p) - r) - w;
}

// Radii along x and y: exact on the edge, approximate away from it
float sdEllipse(vec2 p, vec2 radii) {
  float k0 = length(p / radii);              // 1 on the edge
  float k1 = length(p / (radii * radii));    // k0's slope, which turns k0 into a distance
  return k1 > 0.0 ? k0 * (k0 - 1.0) / k1 : -min(radii.x, radii.y);
}
```

| Shape | Call | Exact | On a page |
|---|---|---|---|
| Circle | `sdCircle(p, radius)` | Yes | Points of a data field, a node, the start of a morph |
| Box | `sdBox(p, ext)` | Yes | Panels, a chart's bars |
| Rounded box | `sdRoundBox(p, ext, r)` | Yes | A screen or card at the page's own radius token |
| Segment | `sdSegment(p, a, b)` | Yes, unsigned | Links between nodes, a chart's line |
| Capsule | `sdCapsule(p, a, b, r)` | Yes | Pills, toggles, a progress track |
| Triangle | `sdTriangle(p, c0, c1, c2)` | Yes | Play marks, arrows, a mark built of triangles |
| Regular polygon | `sdPolygon(p, r, sides)` | Yes | Hexagonal cells, a badge |
| Star | `sdStar(p, outer, inner, points)` | Yes | A brand mark with points |
| Arc | `sdArc(p, r, aperture, w)` | Yes | Gauges and dials scrubbed to a value |
| Ring | `sdRing(p, r, w)` | Yes | Orbits, a focus ring |
| Ellipse | `sdEllipse(p, radii)` | Near the edge only | Lenses, a soft shadow on the ground |

- **The arc as a gauge:** an aperture of `uProgress * 3.14159265` fills a ring from twelve o'clock both ways. To fill clockwise from twelve, also turn the coordinates anticlockwise by that aperture, `turn(aperture) * p`, so the start stays at the top.
- **Whole sides only** for the polygon; a fraction leaves a seam.

**On a page:** shapes come from the subject: its panels and stages as boxes, its links as segments, its metric as an arc; never a decorative scatter of primitives.

### Rounded-corner rectangles

An interface panel often rounds some corners and not others: a sheet docked to the bottom, a tab, one card of a joined pair. The radii come in the order of CSS's `border-radius`.

```glsl
// Each corner its own radius, in CSS order: top-left, top-right, bottom-right, bottom-left (y runs up)
float sdCornerBox(vec2 p, vec2 ext, vec4 radii) {
  float r = p.y > 0.0 ? (p.x > 0.0 ? radii.y : radii.x)
                      : (p.x > 0.0 ? radii.z : radii.w);
  vec2 q = abs(p) - ext + r;
  return length(max(q, vec2(0.0))) + min(0.0, max(q.x, q.y)) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float d = sdCornerBox(p, vec2(0.8, 0.5), vec4(0.12, 0.12, 0.0, 0.0));   // a sheet docked to the bottom
  float px = fwidth(d);
  fragColor = vec4(vec3(clamp(0.5 - d / px, 0.0, 1.0)), 1.0);
}
```

- **Each radius at most the smaller half-extent,** or the corners overlap.
- **The page's radius token in plane units:** `radiusPx / framePx * planeUnits`. A 16px radius on a plane 2 units wide shown 640 px wide is 0.05; recompute it on resize so the corner stays 16 CSS pixels at every width.
- **Exact near each corner;** where neighbouring radii differ greatly the field steps along the axes inside the shape, which a fill never shows.

**On a page:** the product's own interface panels drawn at the page's radius token, so the scene and the page's CSS cards read as one family.

### Booleans

```glsl
float unite(float da, float db) { return min(da, db); }    // either shape
float meet(float da, float db) { return max(da, db); }     // only where both are
float cut(float da, float db) { return max(da, -db); }     // the first with the second taken out
float either(float da, float db) { return max(min(da, db), -max(da, db)); }   // in one, not both
```

- **`unite` is exact outside;** inside it, and everywhere for `meet` and `cut`, the field is a bound. Fills and edges are right; wide outlines and glows thicken or thin near the joins.
- **Never name the function `union`:** it is reserved.

**On a page:** the product's parts built up and carved: a device's outline with its ports cut out, two panels joined into one, a cutout that widens with the scroll.

### Smooth unions

A smooth union rounds the seam where two shapes meet, as if poured together. `k` is the blend's width in the space's units.

```glsl
// Quadratic: joins the shapes within k of where they meet, sharp beyond
float smoothUnite(float da, float db, float k) {
  float h = max(0.0, k - abs(da - db)) / k;
  return min(da, db) - 0.25 * k * h * h;
}

// Exponential: rounds a little everywhere, and gives the same result in any order
float softUnite(float da, float db, float k) {
  return -k * log2(exp2(-da / k) + exp2(-db / k));
}

// Quadratic again, also returning how much the point belongs to the first shape (x distance, y that share)
vec2 blendUnite(float da, float db, float k) {
  float w = clamp(0.5 + 0.5 * (db - da) / k, 0.0, 1.0);
  return vec2(mix(db, da, w) - k * w * (1.0 - w), w);
}

float smoothCut(float da, float db, float k) { return -smoothUnite(-da, db, k); }     // the second carved out softly
float smoothMeet(float da, float db, float k) { return -smoothUnite(-da, -db, k); }   // the soft overlap
```

| Blend | Cost | Behaviour | Use |
|---|---|---|---|
| `smoothUnite` (quadratic) | One `abs`, one `max`, a few multiplies | Joins within `k` of the seam, sharp beyond; with three or more shapes the order changes the result slightly | The default |
| `softUnite` (exponential) | Two `exp2`, one `log2` | Rounds a little even far from the seam; the same in any order, so a loop can fold many shapes in | Groups of many shapes that pool together |
| `blendUnite` | As quadratic | Also returns each shape's share, for colour | Two parts of different colours that merge |

- **`k` above zero:** the quadratic divides by it; keep it at least 1e-4. **The exponential overflows** once `-da / k` passes 128: keep `k` above a hundredth of the shapes' size.
- **Scrub `k`:** `k = mix(0.0, 0.3, uProgress)` grows two parts together as the chapter runs, and parts them again on the way back.
- **The share picks the colour,** mixed between the two tokens in OKLab ([Colour in a shader](#colour-in-a-shader)), as the whole example below does.

**On a page:** a software product's stages merging into one flow, a hardware part's components fusing into the assembled device, scrubbed by `k` and by their positions.

### Rounding, outlines, onion layers and offsets

```glsl
float rounded(float d, float r) { return d - r; }          // grows by r, rounding convex corners
float outline(float d, float w) { return abs(d) - w; }     // a band 2w wide along the edge
float contours(float d, float gap, float w) {              // lines every `gap`, inside and out
  return abs(d - gap * round(d / gap)) - w;
}
```

- **Rounding grows the shape.** `d - r` adds r all round and rounds convex corners only; shrink first (`sdBox(p, ext - r) - r`) to keep the size.
- **An outline** of width 2w sits centred on the edge; one wholly outside is `abs(d - w) - w`. **Onion layers** nest outlines: `outline(outline(d, 0.04), 0.008)` draws two thin lines either side of the edge.
- **Contours** are evenly spaced only on an exact field; on a bound they bunch, which is also how to spot one.
- **Offsets:** `d - k` grows, `d + k` shrinks, and a part thinner than 2k vanishes when shrunk.

**On a page:** an outline drawn on as the chapter scrolls (its width from 0), a focus ring round the part the copy names, contours as the field of a data scene (signal strength round a device, coverage round a place the product serves).

### Repeating shapes

```glsl
uint scramble(uint v) {
  v ^= v >> 16; v *= 0x21f0aaadu; v ^= v >> 15; v *= 0xd35a2d97u; v ^= v >> 15;
  return v;
}
float cellRandom(ivec2 cell) {
  return float(scramble(uint(cell.x) ^ scramble(uint(cell.y) + 0x9e3779b9u)) >> 8) / 16777216.0;
}

vec2 repeatEvery(vec2 p, float gap) {
  return p - gap * round(p / gap);
}

vec2 repeatCount(vec2 p, float gap, vec2 copies) {         // copies each way from the middle one
  return p - gap * clamp(round(p / gap), -copies, copies);
}

// Copies of different sizes may reach into the next cell: look in the 3 x 3 cells round the point
float dotField(vec2 p, float gap) {
  vec2 home = round(p / gap);
  float best = 1e9;
  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      vec2 cell = home + vec2(dx, dy);
      float size = gap * mix(0.2, 0.9, cellRandom(ivec2(cell)));   // up to 0.9 of a gap: into the next cell, never further
      best = min(best, length(p - cell * gap) - size);
    }
  }
  return best;
}
```

- **Every cell:** `p - gap * round(p / gap)` lands each point in a cell from -gap/2 to gap/2, so one shape drawn there appears everywhere. **A counted row** clamps the cell number: nine copies, not a field.
- **Copies that differ,** sized or moved per cell, cross into their neighbours and are cut at the border unless the 3 × 3 cells round the point are each checked: 9 evaluations instead of 1.
- **Round a circle:** `aroundCircle` ([Folds round a centre](#folds-round-a-centre-kaleidoscopes-and-rings-of-copies)).

**On a page:** a dot matrix of the product's data, a chart's bars as a counted row, the integrations a product lists as a row of marks that grow in as the scroll reaches them.

### Morphing by `uProgress`

A morph is a mix of two distances, or one parameter of one shape tweened. Each step takes its share of `uProgress` through `smoothstep`, so the shape holds still between steps while the timeline itself stays `ease: "none"`.

```glsl
float sdBox(vec2 p, vec2 ext) {
  vec2 q = abs(p) - ext;
  return length(max(q, 0.0)) + min(0.0, max(q.x, q.y));
}
float sdStar(vec2 p, float outer, float inner, float points) {
  float wedge = 3.14159265 / points;
  float ang = mod(atan(p.y, p.x) + wedge, 2.0 * wedge) - wedge;
  vec2 q = length(p) * vec2(cos(ang), abs(sin(ang)));
  vec2 e = inner * vec2(cos(wedge), sin(wedge)) - vec2(outer, 0.0), w = q - vec2(outer, 0.0);
  vec2 gap = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  return length(gap) * sign(e.y * w.x - e.x * w.y);
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  // step one, the first 40%: a circle squares off as its corner radius shrinks
  float corner = mix(0.5, 0.12, smoothstep(0.0, 0.4, uProgress));
  float square = sdBox(p, vec2(0.5 - corner)) - corner;
  // step two, 50% to 90%: the square gives way to the mark (a star stands in for it here)
  float mark = sdStar(p.yx, 0.62, 0.3, 5.0);
  float d = mix(square, mark, smoothstep(0.5, 0.9, uProgress));
  float px = fwidth(d);
  fragColor = vec4(mix(uColorA, uColorB, clamp(0.5 - d / px, 0.0, 1.0)), 1.0);
}
```

- **One shape, both ends:** a rounded box whose radius equals its half-size is a circle, so tweening the radius morphs exactly; an arc's aperture from 0 to π draws a ring.
- **A mix of two shapes** passes through a sensible middle where they overlap; shapes far apart thin out and vanish halfway, so move them together first. The mix of exact fields is a bound, fine for a fill.
- **`p.yx` stands the star on a tip:** swapping the axes mirrors across the diagonal, a quarter turn for a symmetric shape.

**On a page:** a tech kind's structure changing through the steps a chapter names: a node that becomes a cluster, a card that becomes the product's mark, each step held while its copy is read.

### Drawing them: fill, stroke, glow and shadow

```glsl
float sdRoundBox(vec2 p, vec2 ext, float r) {
  vec2 q = abs(p) - ext + r;
  return length(max(q, vec2(0.0))) + min(0.0, max(q.x, q.y)) - r;
}

uniform vec3 uGround;
uniform vec3 uFill;
uniform vec3 uEdge;
uniform vec3 uGlow;

// The share of this pixel inside the shape: a one-pixel box filter across the edge
float coverage(float d, float px) {
  return clamp(0.5 - d / px, 0.0, 1.0);
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float d = sdRoundBox(p, vec2(0.6, 0.35), 0.08);
  float px = max(fwidth(d), 1e-5);           // before any branch
  float dropped = sdRoundBox(p - vec2(0.0, -0.06), vec2(0.6, 0.35), 0.08);

  vec3 col = uGround;
  col *= 1.0 - 0.35 * (1.0 - smoothstep(-0.05, 0.12, dropped));   // the shadow: its span is the blur
  col = mix(col, uFill, coverage(d, px));
  float stroke = 0.5 * 1.5 * uDpr * px;      // half of a 1.5 CSS pixel stroke
  col = mix(col, uEdge, coverage(abs(d) - stroke, px));
  col += uGlow * exp(-12.0 * max(d, 0.0)) * uProgress * (1.0 - coverage(d, px));   // light leaving the edge
  fragColor = vec4(col, 1.0);
}
```

| Layer | From the distance | Its width |
|---|---|---|
| Fill | `clamp(0.5 - d / px, 0.0, 1.0)`, with `px = fwidth(d)` | A one-pixel edge at any scale |
| Stroke | The fill of `abs(d) - w`, w half the stroke | `w = 0.5 * widthCss * uDpr * px` keeps it in CSS pixels |
| Glow | `exp(-k * max(d, 0.0))` outside | Reaches about 3/k units |
| Drop shadow | The field moved by the offset, through a wide `smoothstep` | The `smoothstep`'s span is the blur |
| Inner shade | `smoothstep(-w, 0.0, d)` inside the fill | w units in from the edge |

- **A one-pixel ramp, not two.** `smoothstep(-px, px, d)` spreads the edge over two pixels and softens it; the clamp form is a one-pixel box filter, the crispness of the page's CSS shapes. Never a hard `step` on a visible edge (Essentials 9).
- **Layer order:** ground, shadow, fill, stroke, glow, each mixed by its coverage. Coverage mixes in linear light, which is right for an edge; a gradient between two tokens mixes in OKLab.
- **A glow adds light,** so add it, and keep it off the area where the page's text sits.
- **`fwidth` at the top of `main()`,** before any branch or `discard`.

**On a page:** every distance shape the scene draws, the stroke drawn on and the glow raised by `uProgress` as a part becomes the one the copy names; a handful of instructions a layer.

### A page's shape scene, whole

A software product's two pipeline stages, ingest and serve, close up and merge into one flow as the pinned chapter scrolls. The stage colours are the page's tokens, blended in OKLab where the shapes join.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// set up as in Three.js: one renderer, the scene, an orthographic camera framing the plane
declare const renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.OrthographicCamera;

const uniforms = {
  uProgress: { value: 0 },
  uAspect: { value: 16 / 9 },                // updated with the frame on resize
  uGround: { value: new THREE.Color("#0d1117") },   // the page's tokens; Color stores them linear
  uIngest: { value: new THREE.Color("#7c9cff") },
  uServe: { value: new THREE.Color("#4fd1a5") },
};

const stagesJoining = new THREE.ShaderMaterial({
  uniforms,
  toneMapped: false,                         // the ground must equal the page's CSS
  vertexShader: /* glsl */ `
    out vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform float uProgress;
    uniform float uAspect;
    uniform vec3 uGround;
    uniform vec3 uIngest;
    uniform vec3 uServe;
    in vec2 vUv;

    float sdRoundBox(vec2 p, vec2 ext, float r) {
      vec2 q = abs(p) - ext + r;
      return length(max(q, vec2(0.0))) + min(0.0, max(q.x, q.y)) - r;
    }
    vec2 blendUnite(float da, float db, float k) {
      float w = clamp(0.5 + 0.5 * (db - da) / k, 0.0, 1.0);
      return vec2(mix(db, da, w) - k * w * (1.0 - w), w);
    }
    vec3 toOklab(vec3 rgb) {
      vec3 lms = mat3(0.4122214708, 0.2119034982, 0.0883024619,
                      0.5363325363, 0.6806995451, 0.2817188376,
                      0.0514459929, 0.1073969566, 0.6299787005) * rgb;
      return mat3(0.2104542553, 1.9779984951, 0.0259040371,
                  0.7936177850, -2.4285922050, 0.7827717662,
                  -0.0040720468, 0.4505937099, -0.8086757660) * pow(lms, vec3(1.0 / 3.0));
    }
    vec3 fromOklab(vec3 lab) {
      vec3 lms = mat3(1.0, 1.0, 1.0,
                      0.3963377774, -0.1055613458, -0.0894841775,
                      0.2158037573, -0.0638541728, -1.2914855480) * lab;
      return mat3(4.0767416621, -1.2684380046, -0.0041960863,
                  -3.3077115913, 2.6097574011, -0.7034186147,
                  0.2309699292, -0.3413193965, 1.7076147010) * (lms * lms * lms);
    }

    void main() {
      vec2 p = (vUv - 0.5) * 2.0 * vec2(uAspect, 1.0);
      float apart = mix(0.95, 0.55, uProgress);            // the stages close up
      float ingest = sdRoundBox(p + vec2(apart, 0.0), vec2(0.4, 0.28), 0.07);
      float serve = sdRoundBox(p - vec2(apart, 0.0), vec2(0.4, 0.28), 0.07);
      vec2 joined = blendUnite(ingest, serve, 0.01 + 0.35 * uProgress);   // and pour into one
      float px = max(fwidth(joined.x), 1e-5);
      float inside = clamp(0.5 - joined.x / px, 0.0, 1.0);
      vec3 stage = fromOklab(mix(toOklab(uServe), toOklab(uIngest), joined.y));
      gl_FragColor = vec4(mix(uGround, stage, inside), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2 * uniforms.uAspect.value, 2), stagesJoining));

gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: { trigger: "#pipeline", start: "top top", end: "+=150%", pin: true, scrub: 1 },
  onUpdate: () => renderer.render(scene, camera),   // a frame only when the scroll moves it
}).to(uniforms.uProgress, { value: 1 });
```

- **Everything is a uniform:** the timeline tweens `uProgress` as a plain number and draws on each update, so scrolling back undoes the merge exactly.
- **One shader, named for what it does,** written for this page's stages; the still is its frame at `uProgress` 0.5, captured from the canvas (D6). It is compiled before it shows (`renderer.compileAsync`) and watched for failure ([Failure and fallback](#failure-and-fallback)).

**On a page:** the pinned chapter of a `software` page whose copy walks through the product's stages. Two rounded boxes, one blend and an OKLab mix come to under two hundred arithmetic operations a pixel, far inside D8's budget; measure it in its frame as [Cost and performance](#cost-and-performance) says.

### Keeping distances honest

| Operation | The field after it | What to do |
|---|---|---|
| Move, turn | Exact | Nothing |
| Uniform scale, `sd(p / s)` | Too small or large by the factor s | Multiply back: `sd(p / s) * s` |
| Uneven scale or shear | Wrong by direction | Multiply by the smallest scale for a bound, or build the stretched shape from its own primitive (a box with other extents) |
| `unite` | Exact outside, a bound inside | Nothing for drawing |
| `meet`, `cut`, smooth unions, mixes | A bound | Fine for fills; outlines and glows far from the edge come out uneven |
| `abs(d) - w`, `d - r` | Exact when `d` was | Nothing |
| A warp by noise, `p + amplitude * noise(p)` | Can overstate | Divide `d` by the largest factor the warp stretches space by |
| The ellipse | Right near the edge | Not for wide outlines |

- **A cheap bound first.** For a costly field (a smooth union of twenty parts, many stars) test a circle round it, and beyond its margin return that distance and skip the rest. On a flat page shader this pays only where the shape is drawn many times; in ray marching it always pays ([Three dimensions by ray marching](#three-dimensions-by-ray-marching)).
- **Look at the field.** Draw `0.5 + 0.5 * cos(d * 80.0)`, tinted by sign: evenly spaced bands mean exact; bands that bunch or spread mean a bound or a scale left out ([Debugging a shader](#debugging-a-shader)).
- **`fwidth` hides a scale bug at the edge,** because it measures the field's own slope; the bug shows in strokes, glows and offsets. Fix the scale anyway.
- **Values from uniforms move smoothly.** Sizes and positions tweened from `uProgress` move the shape continuously; a value that jumps between frames makes the edge flicker.

**On a page:** honest fields keep a scrubbed stroke one width all the way round, a glow even, and a ray-marched object free of holes.

## Noise

Noise draws what is nearly regular: the grain in a ground, the fold in glass, the ragged edge of a dissolve. On a page it is a material, never the subject; a scene that is a noise field and nothing else is the blob D6 forbids. It bends, grains, lights or reveals the page's own material: the product's screens and data on a tech kind, a Devault gradient or ASCII piece on the quiet scene.

| Rule | Value and reason |
|---|---|
| Integer hashes *(critical)* | Every lattice value comes from a `uint` hash (below). The sine hash differs from GPU to GPU, so the still captured on one machine stops matching the canvas that fades in over it on another |
| Float to `uint` through `int` *(critical)* | `uvec2(ivec2(floor(p)))`. A negative float converted straight to `uint` is undefined in GLSL ES 3.00; some GPUs return 0, and half the plane repeats one value |
| Precision | Keep `highp` (WebGL 2 guarantees it; three.js asks for it). A material set to `precision: "mediump"` holds whole numbers only up to 2,048, and a lattice past that turns to steps |
| Octaves | 5 at most (D8), none finer than 2 device pixels: a smaller octave only sparkles as the page scrolls |
| Time | None. Noise moves by `uProgress` (0 to 1 across the chapter), so one scroll position draws one frame and scrolling back reverses it |
| Maths or texture | Computed noise for a handful of lookups a pixel; the noise texture `uNoise` past about 20 (warping, curl, anything in a loop) |

| Technique | What it draws | Cost per sample | On a page |
|---|---|---|---|
| Value noise | Soft blobs that show their square grid | 4 hashes (2D) | Grain, dissolve thresholds |
| Gradient noise | Smooth hills with no obvious grid | 4 hashes, 4 `cos`/`sin` | Bends, folds |
| Simplex noise | The same without axis lines; cheap in 3D | 3 hashes (2D), 4 (3D) | A field that morphs in place as `uProgress` moves |
| Cellular noise | Cells, cracks, cobbles, membranes | 9 hashes (2D), 27 (3D) | Structure: panels, crystals, a network |
| FBM | Detail at several scales | One noise per octave | Clouds, stone, terrain, paper |
| Domain warping | Marbled, folded, smoke-like flow | 3 FBM (one level), 5 (two) | Glass or liquid over an asset |
| Curl noise | Swirls that never bunch or empty | 4 noises per step | An image streaming along flow lines |
| Noise texture | Any of these, baked | 1 fetch | Whatever sits inside a loop |

### Hashes

A hash turns a whole-number coordinate into a repeatable random number: one cell always gets one value, and neighbours get unrelated ones. Every noise below is a hash at a lattice's corners, blended in between.

**Why the sine hash fails.** The familiar one-liner multiplies `sin` of a dot product by about 43,758 and keeps the fraction. Its randomness lives in digits of `sin` far below the decimal point, which is exactly where GPUs disagree:

- **At mediump** (an 11-bit significand) the product keeps no fractional bits: the output collapses to a few values, drawn as blocks and stripes.
- **At highp,** the accuracy of `sin` on a large argument is the vendor's choice. Past a few thousand radians some mobile GPUs repeat or band, so the pattern breaks as the coordinate grows (a scrolled offset, a high octave).
- **Between machines** the grain differs, and the still is captured on one machine while the canvas fades in over it on another.

three.js's own `rand()` (the `common` chunk) reduces the argument with `mod(dt, PI)` first, which keeps it usable for its dithering and nothing else.

**Integer hashes hold everywhere.** WebGL 2's 32-bit unsigned integers wrap and shift exactly as the standard defines, so every conformant GPU returns the same bits. One round of the PCG permutation mixes well enough for any page:

```glsl
// One PCG round: 32 bits in, 32 well-mixed bits out, identical on every GPU.
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}

// A lattice cell arrives as a float: through int to uint, never straight to uint.
uint hashCell(vec2 cell) {
  uvec2 u = uvec2(ivec2(floor(cell)));
  return mixBits(u.x + mixBits(u.y));
}
uint hashCell(vec3 cell) {
  uvec3 u = uvec3(ivec3(floor(cell)));
  return mixBits(u.x + mixBits(u.y + mixBits(u.z)));
}

// The top 24 bits fill a float's significand exactly: a value in [0, 1).
float unitFloat(uint h) { return float(h >> 8u) / 16777216.0; }

// Three numbers from one hash, 10 bits each: plenty for a direction.
vec3 unitVec3(uint h) { return vec3(uvec3(h, h >> 10u, h >> 20u) & 1023u) / 1023.0; }

// A pixel's own number, for dithering: gl_FragCoord.xy is already a pixel centre.
float pixelHash() {
  uvec2 p = uvec2(gl_FragCoord.xy);
  return unitFloat(mixBits(p.x + mixBits(p.y)));
}
```

| Rule | Value and reason |
|---|---|
| One round per axis | Nest the axes (`x + mix(y + mix(z))`). Packing them first (`x + y * 57`) makes cell (57, 0) hash like (0, 1), and the repeat shows |
| Bits to float | Shift to 24 bits first. `float(h) / 4294967295.0` rounds the low bits away |
| Several values | Split one hash into fields (10 or 16 bits) before paying for a second round |
| Seeds | An unrelated pattern adds a seed inside the first round (`mixBits(u.y + seed)`). Adding to the coordinate only moves the same pattern |

**On a page:** every noise, cell, per-cell colour and dither starts here, on every kind; a few integer operations, and the reason the still and the live canvas agree.

### Value noise

A random height at each lattice corner, blended across the cell. The blend weight is the quintic fade `6t⁵ − 15t⁴ + 10t³`: the cubic `smoothstep` is cheaper, but its second derivative jumps at every cell wall, which shows as creases the moment the noise is lit or differentiated.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
float latticeValue(vec2 c) {
  uvec2 u = uvec2(ivec2(c));
  return float(mixBits(u.x + mixBits(u.y)) >> 8u) / 16777216.0;
}

// Value noise in [0, 1]: four corner heights, blended with the quintic fade.
float valueNoise(vec2 p) {
  vec2 c = floor(p);
  vec2 t = p - c;
  vec2 w = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float lower = mix(latticeValue(c), latticeValue(c + vec2(1, 0)), w.x);
  float upper = mix(latticeValue(c + vec2(0, 1)), latticeValue(c + vec2(1, 1)), w.x);
  return mix(lower, upper, w.y);
}
```

Value noise is the cheapest and the plainest: its features sit on the square grid, so a single octave reads as soft tiles. In FBM the grid hides; alone, rotate the domain a little or use gradient noise.

**On a page:** a dissolve threshold, or a paper grain in the quiet scene's asset, where its blockiness never shows; moved by `uProgress`, 4 hashes a sample.

### Gradient noise

Each corner holds a random unit slope instead of a height; the noise is each slope dotted with the offset from its corner, blended with the same fade. Every corner is a zero crossing, so the features fall between lattice points and the grid is far harder to see. Its raw range is about ±0.7; multiplying by 1.43 brings it near ±1.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
vec2 cornerSlope(vec2 c) {
  uvec2 u = uvec2(ivec2(c));
  float a = float(mixBits(u.x + mixBits(u.y)) >> 8u) * (6.2831853 / 16777216.0);
  return vec2(cos(a), sin(a));
}

// Gradient (Perlin) noise, about -1 to 1.
float gradientNoise(vec2 p) {
  vec2 c = floor(p);
  vec2 t = p - c;
  vec2 w = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float n00 = dot(cornerSlope(c), t);
  float n10 = dot(cornerSlope(c + vec2(1, 0)), t - vec2(1, 0));
  float n01 = dot(cornerSlope(c + vec2(0, 1)), t - vec2(0, 1));
  float n11 = dot(cornerSlope(c + vec2(1, 1)), t - vec2(1, 1));
  return 1.43 * mix(mix(n00, n10, w.x), mix(n01, n11, w.x), w.y);
}
```

**On a page:** the bend in a gradient's line, the fold in a band, the base of the FBM below; any kind, 4 hashes and 4 `cos`/`sin` a sample.

### Simplex noise in 2D and 3D

Simplex noise skews space so the lattice is made of triangles (2D) or tetrahedra (3D), and sums a smooth radial bump from each corner of the one that holds the point. It visits 3 corners in 2D and 4 in 3D, against 4 and 8 for a square lattice, and it has no axis-aligned streaks. The 3D form is the one a page wants: two coordinates for the picture and the third moved by `uProgress`, so the field changes shape in place instead of sliding.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
uint cellBits(vec3 c) {
  uvec3 u = uvec3(ivec3(c));
  return mixBits(u.x + mixBits(u.y + mixBits(u.z)));
}
vec2 slope2(vec2 c) {
  float a = float(cellBits(vec3(c, 0.0)) >> 8u) * (6.2831853 / 16777216.0);
  return vec2(cos(a), sin(a));
}
vec3 slope3(vec3 c) {
  uint h = cellBits(c);
  return normalize(vec3(uvec3(h, h >> 10u, h >> 20u) & 1023u) / 511.5 - 1.0);
}

// 2D simplex: the three corners of a triangle. About -1 to 1.
float simplex2(vec2 p) {
  const float SKEW = 0.3660254;     // (sqrt(3) - 1) / 2
  const float UNSKEW = 0.2113249;   // (3 - sqrt(3)) / 6
  vec2 base = floor(p + dot(p, vec2(SKEW)));
  vec2 d0 = p - base + dot(base, vec2(UNSKEW));
  vec2 mid = d0.x > d0.y ? vec2(1, 0) : vec2(0, 1);    // the corner between, by which side of the diagonal
  vec2 d1 = d0 - mid + UNSKEW;
  vec2 d2 = d0 - 1.0 + 2.0 * UNSKEW;
  vec3 k = max(0.5 - vec3(dot(d0, d0), dot(d1, d1), dot(d2, d2)), 0.0);
  k *= k;
  vec3 s = vec3(dot(slope2(base), d0), dot(slope2(base + mid), d1), dot(slope2(base + 1.0), d2));
  return 98.0 * dot(k * k, s);
}

// 3D simplex: the four corners of a tetrahedron. About -1 to 1.
float simplex3(vec3 p) {
  vec3 base = floor(p + dot(p, vec3(1.0 / 3.0)));
  vec3 d0 = p - base + dot(base, vec3(1.0 / 6.0));
  vec3 ge = step(d0.yzx, d0.xyz);            // which axes lead decides the middle corners
  vec3 first = min(ge, 1.0 - ge.zxy);
  vec3 second = max(ge, 1.0 - ge.zxy);
  vec3 d1 = d0 - first + 1.0 / 6.0;
  vec3 d2 = d0 - second + 2.0 / 6.0;
  vec3 d3 = d0 - 0.5;
  vec4 k = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  k *= k;
  vec4 s = vec4(dot(slope3(base), d0), dot(slope3(base + first), d1),
                dot(slope3(base + second), d2), dot(slope3(base + 1.0), d3));
  return 40.0 * dot(k * k, s);
}
```

The factors 98 and 40 were measured for these slopes over 12 million samples; other slopes need their own. Clamp where a strict range matters, such as a threshold.

**On a page:** the default noise of the scene's shader: `simplex3(vec3(p, uProgress * 1.5))` reshapes a fold, a grain or a dissolve edge in place as the chapter scrolls, on any kind; 4 hashes a sample.

### Tileable noise

Noise repeats when its lattice does: wrap each corner's cell index by the period before hashing it, and the last column hashes like the first. The period must be a whole number of cells, and for FBM each octave's period doubles with its frequency, so the frequency step is exactly 2 and no rotation is applied between octaves.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
vec2 wrappedSlope(vec2 c, vec2 period) {
  uvec2 u = uvec2(ivec2(mod(c, period)));    // the wrap: cell `period` hashes like cell 0
  float a = float(mixBits(u.x + mixBits(u.y)) >> 8u) * (6.2831853 / 16777216.0);
  return vec2(cos(a), sin(a));
}

// Gradient noise that repeats every `period` cells.
float tiledNoise(vec2 p, vec2 period) {
  vec2 c = floor(p);
  vec2 t = p - c;
  vec2 w = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float n00 = dot(wrappedSlope(c, period), t);
  float n10 = dot(wrappedSlope(c + vec2(1, 0), period), t - vec2(1, 0));
  float n01 = dot(wrappedSlope(c + vec2(0, 1), period), t - vec2(0, 1));
  float n11 = dot(wrappedSlope(c + vec2(1, 1), period), t - vec2(1, 1));
  return 1.43 * mix(mix(n00, n10, w.x), mix(n01, n11, w.x), w.y);
}

// Four octaves, still tiling: the period doubles with the frequency.
float tiledFbm(vec2 uv, vec2 period) {
  float sum = 0.0, amp = 0.5;
  for (int octave = 0; octave < 4; octave++) {
    sum += amp * tiledNoise(uv * period, period);
    period *= 2.0;
    amp *= 0.5;
  }
  return sum / 0.9375;
}
```

Simplex noise is harder to tile, since its skewed lattice lines up with a square repeat only at special periods; use gradient noise wherever a seam would show.

**On a page:** a noise baked into `uNoise` (it must tile), a cylinder or ribbon whose U coordinate wraps from 1 back to 0, a band that repeats across a wide frame; any kind, the cost of the noise it wraps plus one `mod`.

### Cellular noise

Cellular (Worley, or Voronoi) noise scatters one feature point in each cell and measures how far the pixel is from the nearest ones. With every point kept inside its own cell, the nearest point is always in the 3 × 3 block around the pixel's cell. Three quantities come out of one search:

- **F1,** the distance to the nearest point: round cells, bright at the walls, dark at the centres (or the reverse).
- **F2,** the distance to the second nearest. **F2 − F1** is near 0 along the walls: a cheap edge line whose width varies a little with the cells' shapes.
- **The id,** the cell of the nearest point: hash it for a per-cell colour, height or delay.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
// The cell's feature point; jitter 0 is a regular grid, 1 is fully random, always inside the cell.
vec2 seedIn(vec2 cell, float jitter) {
  uvec2 u = uvec2(ivec2(cell));
  uint h = mixBits(u.x + mixBits(u.y));
  vec2 r = vec2(uvec2(h, h >> 16u) & 65535u) / 65535.0;
  return cell + 0.5 + (r - 0.5) * jitter;
}

// The k-th cell of the block around `home`: k 0..8 walks 3 x 3, k 0..24 walks 5 x 5.
vec2 around(vec2 home, int k, int side) {
  return home + vec2(k % side, k / side) - float(side / 2);
}

// vec4(F1, F2, the nearest point's cell).
vec4 cellular(vec2 p, float jitter) {
  vec2 home = floor(p);
  float f1 = 9.0, f2 = 9.0;
  vec2 id = home;
  for (int k = 0; k < 9; k++) {
    vec2 cell = around(home, k, 3);
    vec2 d = seedIn(cell, jitter) - p;
    float dd = dot(d, d);                    // squared: two roots at the end, not nine
    if (dd < f1) { f2 = f1; f1 = dd; id = cell; }
    else if (dd < f2) { f2 = dd; }
  }
  return vec4(sqrt(f1), sqrt(f2), id);
}

// Exact distance to the nearest wall: find the nearest point, then measure to each bisector around it.
float wallDistance(vec2 p, float jitter) {
  vec2 home = floor(p);
  vec2 nearCell = home;
  vec2 toNear = vec2(9.0);
  for (int k = 0; k < 9; k++) {
    vec2 d = seedIn(around(home, k, 3), jitter) - p;
    if (dot(d, d) < dot(toNear, toNear)) { toNear = d; nearCell = around(home, k, 3); }
  }
  float wall = 9.0;
  for (int k = 0; k < 25; k++) {
    vec2 toOther = seedIn(around(nearCell, k, 5), jitter) - p;
    vec2 across = toOther - toNear;
    if (dot(across, across) > 1e-6) {        // skips the nearest point itself
      wall = min(wall, dot(0.5 * (toNear + toOther), normalize(across)));
    }
  }
  return wall;
}

// Smooth F1: a soft minimum, so neighbouring cells melt together. Sharpness 8 is soft, 32 nearly sharp.
float softCells(vec2 p, float sharpness) {
  vec2 home = floor(p);
  float total = 0.0;
  for (int k = 0; k < 9; k++) {
    total += exp(-sharpness * length(seedIn(around(home, k, 3), 1.0) - p));
  }
  return -log(total) / sharpness;
}
```

| Choice | Value and reason |
|---|---|
| A drawn wall | `wallDistance` (9 + 25 cells): F2 − F1 thins where two points sit close, which only a glow forgives |
| Search | 3 × 3 finds F1 exactly; F2 can slip at jitter 1. If a seam shows, lower the jitter to 0.9 before widening the search |
| Distance | Euclidean for cells; `abs(d.x) + abs(d.y)` (Manhattan) for diamond facets; `max(abs(d.x), abs(d.y))` (Chebyshev) for rectangular tiles |
| Moving points | `mix(seedA, seedB, uProgress)`, every point kept within its cell or the search misses it |
| 3D | 27 cells a sample: move 2D cells by `uProgress` instead |

**On a page:** structure on a tech kind: a hardware product's cells or panels, a network of nodes drawn as walls, a membrane over the product's screen that opens as `uProgress` thins the walls, each cell's id picking one of the page's tokens; 9 hashes a sample (34 for exact walls). Smooth cells suit the quiet scene as pebbled glass over its asset.

### FBM and its variants

Fractal Brownian motion sums octaves of one noise, each at about twice the frequency (the lacunarity) and half the amplitude (the gain) of the last, so big shapes carry small ones as in stone, cloud and paper. A step slightly off 2 (2.03) and a small turn each octave keep the octaves' grids from lining up.

| Variant | Each octave adds | Looks like | Suits |
|---|---|---|---|
| Plain | `n` | Cloud, mist, soft terrain | A ground's grain, a dissolve edge |
| Billowed | `abs(n) * 2 − 1` | Round puffs with sharp creases between | Cotton, cumulus, foam |
| Turbulence | `abs(n)`, kept positive | The same folds read as an amount; bent through `sin` it gives veined stone, used as heat it gives flame | Marble, smoke |
| Ridged | `(1 − abs(n))²`, weighted by the octave before | Sharp crests: ranges, lightning, creased paper | Terrain, a crumpled sheet |

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
vec2 cornerSlope(vec2 c) {
  uvec2 u = uvec2(ivec2(c));
  float a = float(mixBits(u.x + mixBits(u.y)) >> 8u) * (6.2831853 / 16777216.0);
  return vec2(cos(a), sin(a));
}
float gradientNoise(vec2 p) {
  vec2 c = floor(p), t = p - c;
  vec2 w = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  return 1.43 * mix(mix(dot(cornerSlope(c), t), dot(cornerSlope(c + vec2(1, 0)), t - vec2(1, 0)), w.x),
                    mix(dot(cornerSlope(c + vec2(0, 1)), t - vec2(0, 1)), dot(cornerSlope(c + 1.0), t - 1.0), w.x), w.y);
}

const mat2 TURN = mat2(0.8776, 0.4794, -0.4794, 0.8776);   // about 29 degrees

// shape 0 plain (about -1 to 1), 1 billowed, 2 turbulence (0 to 1), 3 ridged (0 to 1); octaves 1 to 5.
float shapedFbm(vec2 p, int shape, int octaves) {
  float sum = 0.0, amp = 0.5, total = 0.0, weight = 1.0;
  for (int octave = 0; octave < 5; octave++) {
    if (octave >= octaves) break;
    float n = gradientNoise(p);
    if (shape == 1) n = abs(n) * 2.0 - 1.0;
    else if (shape == 2) n = abs(n);
    else if (shape == 3) {
      float crest = 1.0 - abs(n);              // a crest wherever the noise crosses zero
      crest *= crest;
      n = crest * weight;
      weight = clamp(crest * 1.6, 0.0, 1.0);   // fine detail gathers on the crests
    }
    sum += amp * n;
    total += amp;
    p = TURN * p * 2.03;
    amp *= 0.5;
  }
  return sum / total;
}

// Veined stone: turbulence bending a sine across the frame.
float veins(vec2 p) { return 0.5 + 0.5 * sin(p.x * 3.0 + shapedFbm(p, 2, 5) * 6.0); }
```

**Octaves from the pixel.** An octave's features are about one lattice cell wide, and a cell under 2 device pixels only aliases. With `f` cells across a frame `H` device pixels tall, the useful count is `floor(log2(H / (2f))) + 1`, capped at 5: a 900 px frame at 4 cells allows 7 (so 5); a 300 px frame at 16 cells allows 4.

**On a page:** the grain and folds of nearly every quiet-scene material; terrain or cloud only where the product is about land, weather or maps. 3 to 5 noises a sample, 20 corner hashes at most.

### Derivatives of noise

A noise's slope turns a flat field into a lit surface, steers a flow, or quietens an octave on a steep slope. Three ways to get it:

| Method | Cost | Quality |
|---|---|---|
| Analytic | About 1.5 times the noise alone | Exact, smooth; written per noise type |
| Finite differences | 3 samples (centre, +x, +y) | Good; choose the step near a tenth of a cell |
| `dFdx` / `dFdy` | Free | Per 2 × 2 pixel block: blocky up close, fine for a faint bump |

For value noise the analytic slope falls out of the blend: differentiate the fade, keep the corner differences.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
float latticeValue(vec2 c) {
  uvec2 u = uvec2(ivec2(c));
  return float(mixBits(u.x + mixBits(u.y)) >> 8u) / 16777216.0;
}

// vec3(value, d/dx, d/dy) of quintic value noise.
vec3 valueNoiseD(vec2 p) {
  vec2 c = floor(p);
  vec2 t = p - c;
  vec2 w = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  vec2 dw = 30.0 * t * t * (t * (t - 2.0) + 1.0);       // the fade's own slope
  float a = latticeValue(c), b = latticeValue(c + vec2(1, 0));
  float e = latticeValue(c + vec2(0, 1)), f = latticeValue(c + vec2(1, 1));
  float k = a - b - e + f;
  float v = a + (b - a) * w.x + (e - a) * w.y + k * w.x * w.y;
  return vec3(v, dw * (vec2(b - a, e - a) + k * w.yx));
}

// Three octaves with their slopes: the chain rule scales each slope by its frequency.
vec3 bumps(vec2 p) {
  vec3 sum = vec3(0.0);
  float amp = 0.5, freq = 1.0;
  for (int octave = 0; octave < 3; octave++) {
    vec3 n = valueNoiseD(p * freq);
    sum += amp * vec3(n.x, n.yz * freq);
    freq *= 2.0;
    amp *= 0.5;
  }
  return sum;
}

// Light passes over the asset as if it were pressed into the surface.
void main() {
  vec3 h = bumps(vUv * 5.0);
  vec3 normal = normalize(vec3(-h.yz * 0.08, 1.0));
  vec3 light = normalize(vec3(mix(-1.0, 1.0, uProgress), 0.4, 0.6));   // sweeps left to right
  float lit = 0.8 + 0.3 * dot(normal, light);
  fragColor = vec4(texture(uMap, vUv).rgb * lit, 1.0);
}
```

Turning octaves breaks the chain rule unless each slope is turned back, so derivative FBM steps the frequency only. The eroded variant divides each octave by `1 + dot(slope, slope)` of the octaves so far, which smooths slopes and keeps detail on flat ground: terrain, rarely a page.

**On a page:** "light passing over" the quiet scene's asset (a service or a place): the gradient embossed by low noise while a light direction tweened by `uProgress` crosses it, 12 hashes a pixel; on a tech kind, the normal of a surface drawn from the product's data.

### Domain warping

Warping feeds noise into the coordinate of more noise. One level offsets the point by a vector of two FBMs and reads a third there; two levels warp the warp. It reads as marbling, smoke or poured liquid, and the in-between vectors colour the folds along their flow.

```glsl
// Smooth value noise from uNoise, two channels at once, centred on 0 (p in texels).
vec2 twoNoises(vec2 p) {
  vec2 c = floor(p);
  vec2 t = p - c;
  t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  return textureLod(uNoise, (c + t + 0.5) / 256.0, 0.0).rg * 2.0 - 1.0;
}

// Four octaves of both channels: a vector field for 4 fetches.
vec2 field(vec2 p) {
  vec2 sum = vec2(0.0);
  float share = 0.5;                         // each octave half the last
  for (int octave = 0; octave < 4; octave++) {
    sum += share * twoNoises(p);
    p = p * 2.0 + vec2(41.0, 13.0);
    share *= 0.5;
  }
  return sum;
}

// One level: the field, then the value read where it points. 8 fetches.
float warpOnce(vec2 p, float strength, out vec2 q) {
  q = field(p);
  return field(p + strength * q + vec2(23.0, 7.0)).x;
}

// Two levels: 12 fetches. `drift` moves only the inner field, so the folds flow while the big shapes hold.
float warpTwice(vec2 p, float strength, vec2 drift, out vec2 q, out vec2 r) {
  q = field(p);
  r = field(p + strength * q + drift + vec2(23.0, 7.0));
  return field(p + strength * r + vec2(5.0, 61.0)).x;
}

void main() {
  vec2 q, r;
  float v = warpTwice(vUv * 3.0, 3.0 * (1.0 - uProgress), vec2(uProgress * 0.6, 0.0), q, r);
  float tone = clamp(0.5 + 0.5 * v + 0.25 * length(q) * r.x, 0.0, 1.0);
  // paper to ink along the folds (mixed in OKLab in practice: Colour, below)
  fragColor = vec4(mix(uColorB, uColorA, tone), 1.0);
}
```

| Rule | Value and reason |
|---|---|
| From the texture | Two levels of 4-octave computed FBM is 80 noises a pixel, over budget on an integrated GPU at pixel ratio 2. From `uNoise` it is 12 fetches, two axes to a fetch (above); a field that does not move is drawn once into a texture |
| Strength | 1 to 4 lattice cells. Past that the field turns to static, and scrolling reads as noise, not flow |
| Settling | Strength towards 0 as `uProgress` nears 1: a warp that resolves into the clean asset is a reveal with an end |
| An image, not a field | Warp the UV of a texture: `texture(uMap, vUv + q * 0.04)`. Set the image to `MirroredRepeatWrapping` so a bent edge folds back instead of smearing its last row |

**On a page:** the quiet scene's fluted or liquid glass: the Devault gradient's UVs warped one level from `uNoise`, the warp easing out as the chapter scrolls (service, place, product without a model); on a tech kind, the product's screen dissolving into a warped field and rebuilding. One level costs 8 fetches.

### Curl noise

A flow taken straight from noise bunches: points drift into its valleys and leave gaps on its peaks. The curl of a noise has no sources or sinks, so what it moves keeps its spacing. In 2D, a scalar noise ψ is a stream function and the flow is `(∂ψ/∂y, −∂ψ/∂x)`, running along its contour lines. 3D needs three potentials and six differences: too much for a page.

```glsl
// The stream function: smooth value noise from the texture, one fetch (p in texels).
float potential(vec2 p) {
  vec2 c = floor(p);
  vec2 t = p - c;
  t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  return textureLod(uNoise, (c + t + 0.5) / 256.0, 0.0).r;
}

// Its curl, by central differences a tenth of a texel apart.
vec2 curl(vec2 p) {
  const float e = 0.1;
  float up = potential(p + vec2(0.0, e)), down = potential(p - vec2(0.0, e));
  float right = potential(p + vec2(e, 0.0)), left = potential(p - vec2(e, 0.0));
  return vec2(up - down, left - right) / (2.0 * e);
}

// The asset streams along the flow lines, further as the chapter scrolls.
void main() {
  vec2 p = vUv;
  float stepLength = uProgress * 0.004;
  for (int walk = 0; walk < 8; walk++) {
    p += curl(p * 12.0) * stepLength;       // 12 noise cells across the frame
  }
  fragColor = vec4(texture(uMap, p).rgb, 1.0);
}
```

Not a simulation: each frame walks the same 8 steps from the same start, so the picture is a pure function of `uProgress` and scrolling back unwinds it. Particles carried from frame to frame are one (state kept between frames): only when the brief asks, on a tech kind, measured.

**On a page:** a tech kind's data or screens drawn out into streams as the chapter scrolls, or the quiet scene's ASCII piece smeared gently along flow lines; 32 texture fetches a pixel for 8 steps, so keep the frame small or render it at half resolution.

### A noise texture instead of maths

`uNoise` is a 256 × 256 RGBA texture of seeded white noise. Linear filtering turns white noise into value noise for free, `RepeatWrapping` makes it tile every 256 texels, and its four channels are four unrelated noises in one fetch. Five octaves of FBM become five fetches.

```ts
import * as THREE from "three";

// Seeded, so every visitor (and the captured still) gets the same texture.
function makeNoiseTexture(size = 256, seed = 7) {
  const data = new Uint8Array(size * size * 4);
  let state = seed >>> 0;
  for (let i = 0; i < data.length; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    data[i] = state >>> 24;                  // the top byte is the random one
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.colorSpace = THREE.NoColorSpace;   // data: never decoded or colour-managed
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;    // no mipmaps: octaves stop at 2 px anyway
  texture.needsUpdate = true;
  return texture;
}
```

```glsl
// Hardware blending is bilinear, which creases at every texel. Fading the coordinate first makes it quintic.
float texNoise(vec2 p) {                     // p in texels
  vec2 c = floor(p);
  vec2 t = p - c;
  t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  return textureLod(uNoise, (c + t + 0.5) / 256.0, 0.0).r;
}

// Five octaves for five fetches; whole-number steps and offsets keep it tiling.
float texFbm(vec2 p) {
  float sum = 0.0, amp = 0.5;
  for (int octave = 0; octave < 5; octave++) {
    sum += amp * texNoise(p);
    p = p * 2.0 + vec2(17.0, 31.0);
    amp *= 0.5;
  }
  return sum / 0.96875;
}
```

| Rule | Value and reason |
|---|---|
| Colour space *(critical)* | `NoColorSpace`. Tagged sRGB, every value is decoded on sampling and the noise leans dark |
| Seeded | A fixed generator, never `Math.random()`: an unseeded texture draws a different grain on every load, and the still no longer matches |
| Sample with `textureLod(…, 0.0)` | `floor` makes the coordinate's screen derivative jump at texel walls; with mipmaps on, that picks the wrong level along a grid of lines |
| Precision | 8 bits a channel is 256 levels: fine for warps and thresholds; for a surface that is lit, store two channels as one 16-bit value or use `HalfFloatType` |
| Made in the page | White noise does not compress: a PNG of it is about 260 KB. Made in the page (above) it costs a few milliseconds and no download |

**On a page:** the default once an effect loops (warping, curl, FBM per step of a loop); any kind; one texture (256 KB of GPU memory) shared by every material in the scene.

### Moved by `uProgress`, not time

The scrubbed timeline hands the shader one number, `uProgress`, 0 at the chapter's start and 1 at its end. Every technique above is a pure function of it: a scroll position's frame never depends on how the visitor got there.

| Technique | Moved by `uProgress` | What the visitor sees |
|---|---|---|
| Value, gradient noise | The domain slides: `p + dir * uProgress * span` | A grain or fold drifting across the frame |
| Simplex 3D | The third coordinate: `vec3(p, uProgress * depth)` | The field reshaping in place |
| FBM | Each octave slides a different way | Depth: big shapes slow, fine detail faster |
| Cellular | Points mix between two seeds; or the wall width thins | Cells sliding past each other; a membrane opening |
| Domain warp | Strength towards 0; the inner drift | Glass settling into the clear image |
| Curl | The step length | An image streaming out and coming back |
| Dissolve | The threshold: `discard` where noise < `uProgress` | The surface burning away from its thin spots |

| Rule | Value and reason |
|---|---|
| Span | 1 to 3 cells a chapter. At 20, every pixel changes every frame of a fast scroll and the field reads as static |
| No fast cycles *(critical)* | Never `sin(uProgress * 60.0)` or a hash of `uProgress`: the visitor sets the speed, and a flick of the wheel can push a periodic pattern past three flashes a second |
| End at rest | The frame at `uProgress` 1 is calm and whole: warps settled, the dissolve finished |
| Reduced motion | The shader does not run; the still is the picture |

The wiring, on the quiet scene: the Devault gradient as glass that settles as the chapter scrolls.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare const renderer: THREE.WebGLRenderer;  // the page's one renderer (D6)
declare const scene: THREE.Scene;
declare const camera: THREE.Camera;
declare const gradient: THREE.Texture;        // the Devault gradient, SRGBColorSpace, MirroredRepeatWrapping
declare const noise: THREE.Texture;           // makeNoiseTexture()

const settlingGlass = new THREE.ShaderMaterial({
  uniforms: {
    uMap: { value: gradient },
    uNoise: { value: noise },
    uProgress: { value: 0 },
  },
  toneMapped: false,
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D uMap;
    uniform sampler2D uNoise;
    uniform float uProgress;
    varying vec2 vUv;

    vec2 drift(vec2 p) {                      // two noises from one fetch, centred on 0
      vec2 c = floor(p);
      vec2 t = p - c;
      t = t * t * (3.0 - 2.0 * t);
      return textureLod(uNoise, (c + t + 0.5) / 256.0, 0.0).rg * 2.0 - 1.0;
    }

    void main() {
      vec2 p = vUv * vec2(9.0, 3.0) + vec2(uProgress * 1.5, 0.0);   // ribbed across, sliding 1.5 cells
      vec2 bend = drift(p) * 0.6 + drift(p * 2.0 + 37.0) * 0.3;
      float strength = 0.05 * (1.0 - smoothstep(0.15, 0.85, uProgress)); // clear before the end
      gl_FragColor = vec4(texture(uMap, vUv + bend * strength).rgb, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), settlingGlass));

gsap.timeline({
  scrollTrigger: { trigger: "#chapter", start: "top top", end: "+=150%", pin: true, scrub: 1 },
  onUpdate: () => renderer.render(scene, camera),
}).to(settlingGlass.uniforms.uProgress, { value: 1, ease: "none" });
```

**On a page:** this shape (one material, one uniform tweened, one draw per update) is every noise effect's wiring; the ShaderMaterial details are in [Three.js](threejs.md#shaders-and-tsl).

## Patterns

A pattern is space cut into repeating cells: `fract(p)` is the position in a cell, `floor(p)` names it, and the rest is a shape drawn in the cell and a choice made from its hash. Patterns have sharp edges, so anti-aliasing is part of every one, not a finish.

| Rule | Value and reason |
|---|---|
| Square cells | Scale by the frame's aspect before repeating: `vUv * vec2(uAspect, 1.0) * count`; unscaled, every cell stretches with the frame |
| Sizes in pixels | A line sized for the screen carries `uDpr` or is measured with `fwidth`: 1 CSS px is 2 device px at pixel ratio 2 |
| Anti-aliased *(critical)* | Every edge is a coverage from `fwidth`, never a bare `step`: a hard edge crawls on the slightest scroll, and a fine grid turns to moiré |
| Not under text | A pattern is all edges: never behind body text |
| Cell size | From the page's spacing scale, so the scene sits on the layout's grid |

### Anti-aliasing with `fwidth`

`fwidth(x)` is how much `x` changes across one pixel (`abs(dFdx(x)) + abs(dFdy(x))`). A distance divided by it is in pixels, and a one-pixel ramp across the edge box-filters the shape.

```glsl
// Coverage (0 to 1) of a shape whose signed distance is d (negative inside), one pixel soft.
float coverage(float d) {
  return clamp(0.5 - d / max(fwidth(d), 1e-6), 0.0, 1.0);
}

// A line of half-width w around d = 0, faded rather than thinned below one pixel, so it never flickers.
float lineCoverage(float d, float w) {
  float px = fwidth(d);
  float wide = max(w, 0.5 * px);
  return clamp(0.5 - (abs(d) - wide) / px, 0.0, 1.0) * min(w / wide, 1.0);
}

// When cells shrink below about 2 pixels, show the pattern's average instead of its noise.
float fadeToAverage(float pattern, float average, vec2 cellCoord) {
  vec2 perPixel = fwidth(cellCoord);         // cells per pixel
  return mix(pattern, average, smoothstep(0.3, 0.5, max(perPixel.x, perPixel.y)));
}
```

| Rule | Value and reason |
|---|---|
| Derivatives before branches *(critical)* | `fwidth` is computed across a 2 × 2 block of pixels; inside an `if` that some of them skip, or after a `discard`, it is undefined. Take it at the top of `main` |
| Of what | The continuous coordinate, never a `floor`ed or `fract`ed one: `fract` jumps at cell walls, and its `fwidth` draws a line of fat pixels there |
| Exact width | `fwidth` over-reads diagonals by up to 1.41; `length(vec2(dFdx(d), dFdy(d)))` is exact for two more instructions |
| On a 3D surface | The same: at a grazing angle `fwidth` grows and the pattern fades to its average, which is right |

**On a page:** in every pattern below and in any edge a shader draws (a dissolve line, a cell wall), on every kind; a few instructions.

### Stripes

The distance to the nearest stripe's centre line is `abs(fract(s) - 0.5)` for any linear coordinate `s`: `p.x` for vertical stripes, `p.x + p.y` for diagonal ones, `length(p)` for rings.

```glsl
uniform float uAspect;     // the frame's width over its height
uniform float uCount;      // stripes across the frame's height

void main() {
  vec2 p = vUv * vec2(uAspect, 1.0) * uCount;
  float s = (p.x + p.y) * 0.7071068;                // 45 degrees, spacing kept
  float d = abs(fract(s) - 0.5);                    // 0 on a stripe's centre line
  float halfWidth = mix(0.04, 0.5, uProgress);      // stripes fatten until they fill
  float ink = clamp((halfWidth - d) / fwidth(s) + 0.5, 0.0, 1.0);
  // paper to ink
  fragColor = vec4(mix(uColorB, uColorA, ink), 1.0);
}
```

**On a page:** the ribs of the quiet scene's fluted glass (as UV offsets over the asset, not ink); on a tech kind, a ribbed surface in the scene that thickens into solid colour as the chapter scrolls; a few instructions.

### Grids and dots

A grid is two sets of stripes; a dot is a distance from the cell's centre. The halftone is the one a page uses most: dots on a screen tilted 45°, each sized by the image under the cell's centre, so the picture is made of the page's ink and paper until the scroll lets the image through.

```glsl
uniform float uAspect;
uniform float uCells;      // cells across the frame's height

float lightness(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  mat2 screen = mat2(0.7071068, 0.7071068, -0.7071068, 0.7071068);   // turn by 45 degrees
  vec2 p = screen * (vUv * vec2(uAspect, 1.0)) * uCells;
  vec2 centre = floor(p) + 0.5;
  vec2 centreUv = (transpose(screen) * (centre / uCells)) / vec2(uAspect, 1.0);
  vec3 image = texture(uMap, centreUv).rgb;
  float radius = sqrt(1.0 - lightness(image)) * 0.72;   // past the half diagonal, so dark areas join up
  float d = length(p - centre) - radius;
  float ink = clamp(0.5 - d / fwidth(p.x), 0.0, 1.0);   // fwidth of p, which never jumps
  vec3 dots = mix(uColorB, uColorA, ink);               // paper, ink
  fragColor = vec4(mix(dots, image, smoothstep(0.55, 1.0, uProgress)), 1.0);
}

// The grid itself: two sets of lines, one pixel soft.
float gridLines(vec2 p, float halfWidth) {
  vec2 d = abs(fract(p - 0.5) - 0.5);
  vec2 ink = clamp((halfWidth - d) / fwidth(p) + 0.5, 0.0, 1.0);
  return max(ink.x, ink.y);
}
```

**On a page:** the quiet scene's "halftone that resolves as the page scrolls": the Devault gradient or ASCII piece printed as dots in the page's tokens, giving way to the image itself by the chapter's end (service, place, product without a model); on a tech kind, a measured grid behind the product's own diagram. 1 fetch a pixel.

### Bricks and herringbone

Bricks offset every other row by half a brick. Herringbone lays 2 × 1 tiles in an L-shaped staircase: number the unit cells by `x − y` modulo 4, and cells 0 and 1 belong to a brick lying across, 2 and 3 to one standing up.

```glsl
// Brick space: one unit is the brick's height. Returns the position in the brick (0 to 1) and its id.
vec4 bricks(vec2 p, float ratio) {
  float row = floor(p.y);
  p.x = p.x / ratio + 0.5 * mod(row, 2.0);         // every other row shifted by half
  vec2 id = floor(vec2(p.x, row));
  return vec4(fract(p.x), fract(p.y), id);
}

// Herringbone of 2 x 1 tiles: position in the tile (0 to 1, along its length first) and the tile's origin cell.
vec4 herringbone(vec2 p) {
  vec2 cell = floor(p);
  float c = mod(cell.x - cell.y, 4.0);
  bool across = c < 2.0;
  vec2 origin = across ? cell - vec2(c, 0.0) : cell - vec2(0.0, 3.0 - c);
  vec2 local = (p - origin) / (across ? vec2(2.0, 1.0) : vec2(1.0, 2.0));
  return vec4(across ? local : local.yx, origin);
}

// The joint between tiles: distance to the nearest edge of the tile, in tile units scaled back to cells.
float joint(vec2 local, vec2 size, float halfWidth) {
  vec2 q = local * size;
  float d = min(min(q.x, size.x - q.x), min(q.y, size.y - q.y));
  return clamp((halfWidth - d) / fwidth(d) + 0.5, 0.0, 1.0);
}
```

**On a page:** rarely: a tech kind whose product is built of blocks (storage, a building or floor-planning tool) laying its own units in courses, each id lifting in turn as the chapter scrolls; a few instructions. A place's floor belongs to its photographs, not to a drawn pattern.

### Hexagonal tiling with cell ids

A hexagonal lattice is two rectangular lattices of the same spacing, the second shifted by half a cell; the nearer of the two candidate centres is the hexagon the point is in. The centre is the id.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}

const vec2 HEX = vec2(1.0, 1.7320508);   // neighbours 1 unit apart; pointy side up

// Offset from the hexagon's centre (xy) and the centre itself (zw).
vec4 hexCell(vec2 p) {
  vec2 a = (floor(p / HEX) + 0.5) * HEX;
  vec2 b = floor(p / HEX + 0.5) * HEX;
  vec2 centre = dot(p - a, p - a) < dot(p - b, p - b) ? a : b;
  return vec4(p - centre, centre);
}

// Distance to the hexagon's edge: 0 on the wall, 0.5 at the centre.
float hexEdge(vec2 offset) {
  vec2 q = abs(offset);
  return 0.5 - max(q.x, dot(q, vec2(0.5, 0.8660254)));
}

// A stable random number per hexagon: the centre in half-steps is a pair of whole numbers.
float hexRandom(vec2 centre) {
  uvec2 u = uvec2(ivec2(round(centre / (0.5 * HEX))));
  return float(mixBits(u.x + mixBits(u.y)) >> 8u) / 16777216.0;
}

void main() {
  vec2 p = vUv * vec2(1.6, 1.0) * 12.0;
  float px = fwidth(p.x);                                    // of p: the offset jumps at every wall
  vec4 h = hexCell(p);
  float delay = hexRandom(h.zw) * 0.6;                       // each cell turns at its own moment
  float shown = smoothstep(delay, delay + 0.4, uProgress);
  float wall = clamp(0.5 - (hexEdge(h.xy) - 0.04) / px, 0.0, 1.0);
  fragColor = vec4(mix(mix(uColorB, uColorA, shown), uColorB, wall), 1.0);
}
```

**On a page:** a tech kind whose product is cells (sensors, a mesh network, a honeycomb part): hexagons that light in turn as `uProgress` passes each one's random delay; 2 hashes a pixel.

### Triangles

Skew the plane as simplex noise does and each skewed square splits into two triangles along its diagonal; which half the point is in is one comparison.

```glsl
// Equilateral triangles: two of the point's three barycentric weights (xy) and the triangle's id (zw),
// a pair of whole numbers: twice the column plus the half, and the row.
vec4 triCell(vec2 p) {
  vec2 skewed = vec2(p.x - p.y * 0.5773503, p.y * 1.1547005);   // to the triangle lattice
  vec2 cell = floor(skewed);
  vec2 f = skewed - cell;
  float upper = step(1.0, f.x + f.y);
  return vec4(upper > 0.5 ? 1.0 - f : f, cell.x * 2.0 + upper, cell.y);
}

// Distance to the nearest triangle edge, in lattice units.
float triEdge(vec2 f) { return min(min(f.x, f.y), 1.0 - f.x - f.y); }
```

**On a page:** a hardware product's faceted shell or a low-poly treatment of the product's own shape; on other kinds, **not on a page:** facets read as a theme template more than as anyone's material.

### Truchet tiles

Each square cell holds two quarter-circle arcs joining the midpoints of its edges, mirrored or not by the cell's hash. Every arc meets its neighbours' arcs, so the tiles join into long winding paths with no visible grid.

```glsl
uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
float cellRandom(vec2 cell) {
  uvec2 u = uvec2(ivec2(cell));
  return float(mixBits(u.x + mixBits(u.y)) >> 8u) / 16777216.0;
}

// Distance to the nearer of the cell's two arcs; `flipAt` turns tiles whose number is below it.
float truchet(vec2 p, float flipAt) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  if (cellRandom(cell) < flipAt) f.x = 1.0 - f.x;
  float toCorner0 = abs(length(f) - 0.5);
  float toCorner1 = abs(length(f - 1.0) - 0.5);
  return min(toCorner0, toCorner1);
}

void main() {
  vec2 p = vUv * vec2(1.6, 1.0) * 10.0;
  float px = fwidth(p.x);                                  // before anything branches
  float d = truchet(p, 0.5 + 0.5 * uProgress);             // paths reroute as the scroll moves
  fragColor = vec4(mix(uColorB, uColorA, clamp((0.06 - d) / px + 0.5, 0.0, 1.0)), 1.0);
}
```

**On a page:** a software kind whose subject is routing (a pipeline, a network, a workflow engine): paths that reconnect as `uProgress` flips one tile after another. Each flip is a visible jump, so spread them: no more than a few a frame at a normal scroll; 2 hashes a pixel.

### Waves and moiré

A few summed sines interfere: plane waves at different angles weave a shimmer, circular waves from two or three points meet as ripples. Moiré is interference on purpose: two fine gratings a little apart in angle or spacing beat into wide slow bands, and a tiny change in one sweeps the bands across the frame.

```glsl
// Ripples from three sources, each a circular wave; uProgress moves the sources, not a clock.
float ripples(vec2 p) {
  vec2 s0 = vec2(0.2, 0.3) + uProgress * vec2(0.1, 0.0);
  vec2 s1 = vec2(0.8, 0.4);
  vec2 s2 = vec2(0.5, 0.9) - uProgress * vec2(0.0, 0.1);
  float w = sin(length(p - s0) * 40.0) + sin(length(p - s1) * 40.0) + sin(length(p - s2) * 40.0);
  return w / 3.0;
}

// Two gratings, the second turned by `tilt` radians: their product beats into wide bands.
float moire(vec2 p, float spacing, float tilt) {
  float c = cos(tilt), s = sin(tilt);
  vec2 q = mat2(c, s, -s, c) * p;
  float a = 0.5 + 0.5 * cos(6.2831853 * p.x / spacing);
  float b = 0.5 + 0.5 * cos(6.2831853 * q.x / spacing);
  return a * b;
}
```

| Rule | Value and reason |
|---|---|
| Grating spacing | 4 device px or more, with smooth (cosine) lines: finer, the gratings beat with the screen's own pixels and draw moiré nobody designed |
| Flashing *(critical)* | The bands move far faster than the angle driving them (a 2 degree turn can cross the frame), and a fast scroll can sweep them past three a second. Cap the angle so the whole chapter moves a few bands at most |

**On a page:** a hardware kind about optics, displays or sensing, where interference is the product's own physics; otherwise **not on a page:** ripples and moiré are motion for its own sake, and moiré fights the screen it is shown on.

### Checkers

The plain checker, `mod(floor(p.x) + floor(p.y), 2.0)`, is all hard edges and crawls. The filtered checker integrates the pattern over the pixel's footprint: the integral of a square wave is a triangle wave, so the average over a box is a difference of triangle waves divided by the box width.

```glsl
// Box-filtered checker: 0 or 1 where sharp, 0.5 where it is too fine to show.
float checker(vec2 p) {
  vec2 w = max(fwidth(p), 1e-4);                // the pixel's footprint, in cells
  vec2 left = abs(fract((p - 0.5 * w) * 0.5) - 0.5);
  vec2 right = abs(fract((p + 0.5 * w) * 0.5) - 0.5);
  vec2 s = 2.0 * (left - right) / w;            // the square wave's average across the footprint, per axis
  return 0.5 - 0.5 * s.x * s.y;                 // two square waves multiplied make the checker
}
```

**Not on a page** as a ground: a checker reads as a missing texture or a race flag. It earns a place as the transparency grid behind a design tool's own canvas (a software kind), drawn filtered.

### Mandelbrot and Julia as patterns

Escape-time fractals iterate `z → z² + c` and colour each pixel by how many steps it takes `z` to leave a circle. The Mandelbrot set starts at `z = 0` with `c` the pixel; a Julia set fixes `c` and starts `z` at the pixel. A smoothed count, `n + 1 − log2(log2 |z|)`, removes the colour bands.

```glsl
// Smoothed escape count for a Julia set; 64 steps at most.
float juliaCount(vec2 z, vec2 c) {
  for (int n = 0; n < 64; n++) {
    z = mat2(z, -z.y, z.x) * z + c;          // z squared, written as z times its own rotation
    float r2 = dot(z, z);
    if (r2 > 256.0) return float(n) + 1.0 - log2(0.5 * log2(r2));
  }
  return 64.0;
}

void main() {
  vec2 z = (vUv - 0.5) * vec2(3.2, 2.0);
  vec2 c = vec2(-0.75, 0.11) + 0.05 * vec2(cos(uProgress * 3.14159), sin(uProgress * 3.14159));
  float n = juliaCount(z, c) / 64.0;
  fragColor = vec4(mix(uColorB, uColorA, sqrt(n)), 1.0);
}
```

**Not on a page,** nearly always:

- **Generic.** One of computing's most reproduced images, saying nothing about the subject: D6's rule against stock shapes.
- **Uneven cost.** Pixels inside the set run every step, so the dullest areas cost most and the frame time swings as the view moves.
- **Aliasing.** The boundary has detail at every scale and sparkles under any motion unless supersampled.
- **Precision.** 32-bit floats give out after a zoom of about 10⁵, and the picture turns to blocks.

The exception is a subject that is the mathematics (a maths tool, a fractal product): a Julia set whose `c` follows `uProgress` along a short arc, at half resolution.

### Seamless tiling

A pattern repeats without a seam when everything it draws has a whole number of periods across the surface.

| Rule | Value and reason |
|---|---|
| Whole cell counts | `round(count * aspect)` cells along U, `count` along V, so the last cell ends where the first begins |
| Per-cell randomness | Hash `mod(cell, cellsAcross)`: the cells either side of the join draw the same number |
| Noise inside | The periodic form ([Tileable noise](#tileable-noise)) with the same period |
| Images inside | `RepeatWrapping` (`MirroredRepeatWrapping` for an image that does not tile), at a whole multiple of the image |
| Check | Offset the UV by 0.5 and look at the middle |

**On a page:** any pattern on a cylinder, a ribbon or a band wider than one texture, and every texture baked for the scene; any kind, no cost beyond the `mod`.

## Colour in a shader

The page's tokens are the shader's only colours (D8). A shader that invents a hue, or blends two tokens through a muddy middle, breaks the palette where the visitor looks longest.

| Rule | Value and reason |
|---|---|
| Tokens as uniforms *(critical)* | Each colour the shader draws is a `THREE.Color` uniform read from the page's tokens, named for its role (`uInk`, `uPaper`, `uAccent`). No colour is typed into the shader |
| Linear inside | `THREE.Color` arrives linear and `SRGBColorSpace` textures are decoded when sampled: all maths is on linear values |
| Mixed in OKLab | Equal steps look equal, and a blue lightening towards white stays blue instead of turning violet |
| Encoded once | The fragment shader ends with the tone-mapping and colour-space chunks ([Three.js](threejs.md#shaders-and-tsl)); nothing in it encodes as well |
| Themes | On a theme change, set the uniforms from the new tokens and draw one frame; the shader itself does not change |

### The page's tokens as linear uniforms

`THREE.Color` parses hex, `rgb()` and `hsl()` and converts to linear, but not `oklch()`, the form many token sets use. Read each token through a 1 × 1 canvas, which resolves any CSS colour to sRGB bytes:

```ts
import * as THREE from "three";

const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;

// Any CSS colour the browser understands, as a linear THREE.Color.
function tokenColor(name: string, target = new THREE.Color()) {
  const css = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = css;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return target.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);   // sRGB in, linear stored
}

declare const material: THREE.ShaderMaterial;
declare function draw(): void;

function applyTokens() {
  tokenColor("--color-ink", material.uniforms.uInk.value);
  tokenColor("--color-paper", material.uniforms.uPaper.value);
  tokenColor("--color-accent", material.uniforms.uAccent.value);
  draw();                                    // one frame with the new colours
}
applyTokens();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTokens);
```

A token outside sRGB (a wide-gamut `oklch()`) is brought into sRGB by the canvas; the shader draws in sRGB, so that is the colour it can show.

**On a page:** every scene, every kind: the first lines of the scene's module, and the reason a theme switch never needs a new shader.

### sRGB and linear

Screens and CSS speak sRGB, a curve that spends more of its 256 levels on darks; light adds and blends in linear values. The uniform, the texture tag and the closing chunk convert without a line of code. Write it by hand only for what nothing else converts: a canvas or video texture sampled raw, a colour read from a data texture, the input to OKLab.

```glsl
// The exact sRGB curve, both ways, per channel.
vec3 srgbToLinear(vec3 c) {
  vec3 low = c / 12.92;
  vec3 high = pow((c + 0.055) / 1.055, vec3(2.4));
  return mix(low, high, step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  vec3 low = c * 12.92;
  vec3 high = 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), c));
}
```

| Rule | Value and reason |
|---|---|
| Never twice *(critical)* | A shader that encodes by hand and then runs the colour-space chunk encodes twice: everything washes out pale. A shader with the chunk writes linear values only |
| Inside a ShaderMaterial | three.js already defines `sRGBTransferEOTF` and `sRGBTransferOETF` (both on `vec4`); use them there instead of a copy |
| Mixing | `mix()` on linear values blends light (the middle of black and white is brighter than CSS's); on sRGB values it matches CSS. Neither looks even; OKLab does |

**On a page:** in a scene that samples a canvas or video texture, and inside the OKLab functions below; any kind.

### OKLab and OKLCh

OKLab is a perceptual colour space: L is lightness, a runs green to red, b blue to yellow, and a straight line between two colours looks like an even blend. OKLCh is its polar form: C is chroma (distance from grey), h the hue angle. Linear sRGB converts with two 3 × 3 matrices and a cube root.

```glsl
// Linear sRGB to OKLab. Each matrix is written row by row and applied as `v * M`.
vec3 linearToOklab(vec3 c) {
  const mat3 toLms = mat3(
    0.4122214708, 0.5363325363, 0.0514459929,
    0.2119034982, 0.6806995451, 0.1073969566,
    0.0883024619, 0.2817188376, 0.6299787005);
  const mat3 toLab = mat3(
    0.2104542553, 0.7936177850, -0.0040720468,
    1.9779984951, -2.4285922050, 0.4505937099,
    0.0259040371, 0.7827717662, -0.8086757660);
  vec3 lms = pow(max(c * toLms, 0.0), vec3(1.0 / 3.0));
  return lms * toLab;
}

vec3 oklabToLinear(vec3 lab) {
  const mat3 toLms = mat3(
    1.0, 0.3963377774, 0.2158037573,
    1.0, -0.1055613458, -0.0638541728,
    1.0, -0.0894841775, -1.2914855480);
  const mat3 toRgb = mat3(
    4.0767416621, -3.3077115913, 0.2309699292,
    -1.2684380046, 2.6097574011, -0.3413193965,
    -0.0041960863, -0.7034186147, 1.7076147010);
  vec3 lms = lab * toLms;
  return (lms * lms * lms) * toRgb;
}

vec3 oklabToOklch(vec3 lab) {
  float chroma = length(lab.yz);
  return vec3(lab.x, chroma, atan(lab.z, lab.y));   // hue in radians
}
vec3 oklchToOklab(vec3 lch) { return vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z)); }

// Two tokens mixed the way the eye expects. Linear in, linear out.
vec3 mixOklab(vec3 a, vec3 b, float t) {
  return oklabToLinear(mix(linearToOklab(a), linearToOklab(b), t));
}

// A hue turned by `shift` radians, lightness and chroma kept: a rotation of (a, b).
vec3 turnHue(vec3 linearColor, float shift) {
  vec3 lab = linearToOklab(linearColor);
  float c = cos(shift), s = sin(shift);
  lab.yz = mat2(c, s, -s, c) * lab.yz;
  return max(oklabToLinear(lab), 0.0);
}
```

| Choice | Value and reason |
|---|---|
| OKLab for two tokens | A straight line: no new hue appears. Two saturated opposite hues meet in a quieter middle, which is honest about what lies between them |
| OKLCh only for near hues | It travels round the hue wheel, so the middle stays vivid, but between distant hues it passes through others (blue to yellow by way of green): an invented hue. Take the shorter way round, and only between tokens within about 60 degrees |
| Out of gamut | A mix in OKLCh, or a raised chroma, can leave sRGB. Clamp the final linear colour at 0 and 1 for a glint; for a large area lower the chroma until it fits |
| Cost | Two matrix products and three cube roots a conversion. Mixing per pixel is cheap; with many stops, convert the tokens once in JavaScript and pass OKLab values |

**On a page:** every blend between two of the page's tokens on every kind: a ground's gradient, a gradient map, a dissolve's glowing edge.

### Gradient maps

A gradient map turns any value from 0 to 1 (a noise, a distance, the lightness of an image) into a colour on a short ramp of tokens, mixed in OKLab. It is how a shader paints a field in the page's palette and nothing else.

```glsl
uniform vec3 uInk;      // linear tokens
uniform vec3 uPaper;
uniform vec3 uAccent;

vec3 linearToOklab(vec3 c) {
  vec3 lms = pow(max(c * mat3(0.4122214708, 0.5363325363, 0.0514459929, 0.2119034982, 0.6806995451, 0.1073969566,
                              0.0883024619, 0.2817188376, 0.6299787005), 0.0), vec3(1.0 / 3.0));
  return lms * mat3(0.2104542553, 0.7936177850, -0.0040720468, 1.9779984951, -2.4285922050, 0.4505937099,
                    0.0259040371, 0.7827717662, -0.8086757660);
}
vec3 oklabToLinear(vec3 lab) {
  vec3 lms = lab * mat3(1.0, 0.3963377774, 0.2158037573, 1.0, -0.1055613458, -0.0638541728,
                        1.0, -0.0894841775, -1.2914855480);
  return (lms * lms * lms) * mat3(4.0767416621, -3.3077115913, 0.2309699292, -1.2684380046, 2.6097574011,
                                  -0.3413193965, -0.0041960863, -0.7034186147, 1.7076147010);
}

// Three stops: dark at 0, the accent at `middle`, light at 1.
vec3 gradientMap(float t, vec3 dark, vec3 mid, vec3 light, float middle) {
  vec3 a = linearToOklab(dark), b = linearToOklab(mid), c = linearToOklab(light);
  vec3 lab = t < middle ? mix(a, b, t / middle) : mix(b, c, (t - middle) / (1.0 - middle));
  return oklabToLinear(lab);
}

void main() {
  float value = texture(uMap, vUv).r;                         // a monochrome ASCII piece, say
  float t = smoothstep(0.05, 0.95, value);
  fragColor = vec4(gradientMap(t, uInk, uAccent, uPaper, 0.4), 1.0);
}
```

| Rule | Value and reason |
|---|---|
| Two or three stops | Ink to paper, with at most the accent between. More stops and the field starts to look like a heat map |
| The accent's share | Give the accent a narrow band (`middle` with a short ramp) so it reads as a highlight, as the accent does in the rest of the page |
| A Devault gradient keeps its colours | It was chosen for the direction's palette (D3); map a monochrome asset (an ASCII piece), a noise or data, never re-tint the gradient |

**On a page:** a monochrome ASCII piece in the page's ink and paper on the quiet scene; a tech kind's data field (density, load, signal) in ink rising to accent; a noise ground on any kind.

### Cosine palettes

A cosine palette makes a colour from one number with four `vec3` settings: `offset + amplitude * cos(2π(frequency * t + phase))`. It is cheap, smooth and cyclic.

```glsl
vec3 cosinePalette(float t, vec3 offset, vec3 amplitude, vec3 frequency, vec3 phase) {
  return offset + amplitude * cos(6.2831853 * (frequency * t + phase));
}
```

Its virtue is the problem: each channel swings on its own, so the curve passes through hues nobody named, usually a rainbow. Fitted through exactly two tokens it reduces to a sine-eased RGB mix, which OKLab does better.

**Not on a page,** except where the brand is the spectrum itself (a gaming kind whose identity is a rainbow, or a colour tool's own subject) and the brief says so; even then fit it to the brand's colours and check every hue it passes.

### HSV, for hue shifts only

HSV's value is not lightness: a yellow and a blue at the same V differ several times in luminance, and its saturation steps are uneven. Never use it to lighten, darken, desaturate or blend. A small hue shift (a glint turning warmer, a few degrees between cells) is the one thing it does acceptably, and `turnHue` above does it in OKLab, keeping lightness exactly, at the same cost.

**On a page:** per-cell hue variation of a few degrees in a cellular or hexagon pattern on a tech kind; done with `turnHue`.

### Luminance

Relative luminance is a weighted sum of linear channels: `Y = 0.2126 R + 0.7152 G + 0.0722 B`. It is what contrast ratios are computed from, and it is only right on linear values (the same sum on sRGB values is luma, a different number).

| Measure | From | Use |
|---|---|---|
| Relative luminance Y | Linear RGB | Contrast (below), threshold where light is meant |
| OKLab L | OKLab | Perceptual steps: halftone dot sizes, dither thresholds, a gradient map's input |
| Luma | sRGB values | Nothing in a shader; it is video's shortcut |

**On a page:** the halftone above (dot size from the image's lightness), a gradient map's input, and the contrast floor below; any kind.

### Banding, and breaking it

The output is 8 bits a channel, so a gradient between two close tokens has few levels to spend: from `#0b1020` to `#1a2240` across 900 px, green has 18, a step every 50 px. Dark, low-contrast gradients band worst. Noise breaks the steps into grain too fine to see.

| Rule | Value and reason |
|---|---|
| Where | After the encoding, last in `main`: noise added before it is stretched by the sRGB curve, most in the darks, where it shows |
| How much | One level peak to peak (±0.5/255) hides most bands; triangular noise (two random numbers summed, ±1/255) also hides the trace of the bands that uniform noise leaves |
| Held still *(critical)* | The dither depends on the pixel, never on `uProgress` or a frame count: a dither that changes each frame shimmers on a picture that is not moving |
| In a buffer | Rendering into a render target, use `HalfFloatType` so the colour is quantised once, at the screen; an 8-bit target bands before any dither can help |
| three.js's chunk | `dithering: true` with the dithering chunks ([Three.js](threejs.md#shaders-and-tsl)) shifts each pixel by up to ±0.5/255, from the sine hash `rand()`. Enough for most grounds |

A hash dither (white noise) and a blue-noise dither, written after the encoding:

```glsl
uniform sampler2D uBlueNoise;   // 64 x 64, NearestFilter, NoColorSpace, no mipmaps

uint mixBits(uint v) {
  v = v * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (v >> 22u) ^ v;
}
vec3 linearToSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

// Triangular noise of +-1 level from two hashes of the pixel.
vec3 hashDither() {
  uvec2 p = uvec2(gl_FragCoord.xy);
  uint h = mixBits(p.x + mixBits(p.y));
  float a = float(h & 65535u) / 65535.0;
  float b = float(h >> 16u) / 65535.0;
  return vec3(a + b - 1.0) / 255.0;
}

// Blue noise has no clumps, so the same amplitude looks finer.
vec3 blueDither() {
  float n = texelFetch(uBlueNoise, ivec2(gl_FragCoord.xy) & 63, 0).r;
  return vec3(n - 0.5) / 255.0;
}

void main() {
  vec3 ground = mix(uColorA, uColorB, vUv.y);                 // linear tokens
  fragColor = vec4(linearToSrgb(ground) + hashDither(), 1.0);  // encoded, then dithered
}
```

A blue-noise texture is made once (by void-and-cluster, a standard method) and shipped as a file of the page, under 5 KB.

**On a page:** every soft gradient or dark ground in the scene, on every kind: three.js's chunk by default, the triangular or blue-noise dither for a dark ground where the chunk still bands.

### Text over a shader at 4.5:1

Words rarely sit on the scene: D6 keeps body text off it. Where a heading or a label does, the shader guarantees the contrast: under the text's box, the colour is drawn towards the paper until its luminance clears the floor that 4.5:1 sets.

The ratio is `(Y_light + 0.05) / (Y_dark + 0.05)`, so under dark text of luminance `Y_text` the ground needs at least `4.5 (Y_text + 0.05) − 0.05`. Y is linear in linear RGB, so mixing towards a lighter token raises it in a straight line and the amount to mix is exact.

```glsl
uniform vec4 uCalm;        // the text's box in UV: min xy, max zw (from its getBoundingClientRect)
uniform float uMinY;       // the lowest luminance allowed under the text
uniform vec3 uPaper;       // the light token the ground is drawn towards

vec3 legibleUnderText(vec3 linearColor, vec2 uv, float feather) {
  vec2 inside = smoothstep(uCalm.xy - feather, uCalm.xy, uv) * (1.0 - smoothstep(uCalm.zw, uCalm.zw + feather, uv));
  float y = dot(linearColor, vec3(0.2126, 0.7152, 0.0722));
  float yPaper = dot(uPaper, vec3(0.2126, 0.7152, 0.0722));
  float k = clamp((uMinY - y) / max(yPaper - y, 1e-4), 0.0, 1.0);   // just enough paper to reach the floor
  return mix(linearColor, uPaper, k * inside.x * inside.y);
}
```

```ts
import * as THREE from "three";

declare const material: THREE.ShaderMaterial;
declare const ink: THREE.Color;               // the text's token, linear (tokenColor above)

const yText = 0.2126 * ink.r + 0.7152 * ink.g + 0.0722 * ink.b;
material.uniforms.uMinY.value = 4.6 * (yText + 0.05) - 0.05;   // 4.6, not 4.5: room for the dither
```

| Rule | Value and reason |
|---|---|
| Tone mapping off *(critical)* | `toneMapped: false` on any material under text: tone mapping bends luminance after the floor is applied, and the guarantee is lost |
| Light text | The mirror: a ceiling of `(Y_text + 0.05) / 4.6 − 0.05`, the ground drawn towards the ink token |
| Feather | About 24 px around the box, in UV, so the calm area has no edge |
| Measured | The still and three frames of the scrub (start, middle, end): read the pixels under the text and take the worst ratio |
| Moving text | Its box is updated in the same `onUpdate` that draws the frame |

**On a page:** a heading over the quiet scene's band or a label on a tech kind's scene, any kind; it makes exact the calm area that [Shaders](scroll-3d.md#shaders) asks text to keep to.

## Sampling images

Most of what a page's scene draws is a picture read by a shader: a Devault gradient or ASCII piece on the quiet scene, the product's own screens on a tech scene. Wiring is in [Three.js](threejs.md#shaders-and-tsl); this section reads a picture so it stays sharp, still and the right colour while its plane moves.

**Conventions for this part.** GLSL blocks are GLSL ES 3.00 fragment code that writes `fragColor`; inside a `ShaderMaterial` the same body writes `gl_FragColor` and ends with the tone-mapping and colour-space chunks, as the TypeScript examples below do. The standard names: `vUv` the plane's UV; `uMap` and `uMapB` the pictures; `uProgress` the scrub's 0 to 1; `uPointer` the pointer in the plane's UV; `uResolution` the drawing buffer in device pixels and `uDpr` the pixel ratio in use, both set on resize, so `gl_FragCoord.xy / uDpr` is in CSS pixels; `uColorA` and `uColorB` two of the page's tokens, linear (the ground and the ink unless a block says otherwise); `uNoise` a noise image stored as data. Where a block reads the picture by `gl_FragCoord`, the plane fills the frame, so the frame's UV and `vUv` agree.

### Filtering and mipmaps

**A texture is always read through a filter.** Magnified, the GPU blends the four nearest texels (`LinearFilter`). Minified, with more texels than pixels, one bilinear read touches four texels and skips the rest; as the plane moves, the texels it lands on change every frame, and fine detail (an ASCII piece's strokes, a screen's hairlines and small type) sparkles and crawls. That is the shimmer. Mipmaps cure it: the GPU keeps a chain of copies, each half the last and averaged down, and reads the copy whose texels are about one pixel wide, judged from how fast the UV changes across each 2 by 2 block of pixels it shades together. `LinearMipmapLinearFilter` blends the two nearest copies so the change never shows as a line.

| Rule | Value and reason |
|---|---|
| Keep the default filters | `minFilter: LinearMipmapLinearFilter`, `magFilter: LinearFilter`, `generateMipmaps: true`. The chain costs a third more GPU memory and removes the shimmer |
| Anisotropy on a tilted plane | `texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())`. A plane seen at an angle is squeezed one way only; plain mipmaps blur it both ways, anisotropic filtering reads along the squeeze. Past 8 the gain is hard to see |
| Size for the frame | The longest side at the frame's largest CSS size times 2: a screen shown at most 900 CSS px wide needs 1800 px. A square 4096 map takes 89 MB of GPU memory with its chain; 1800 takes about 17 MB |
| ASCII and screens near their own size | Past 1.5 times, glyphs and type go soft; below half, the chain greys them out. Keep the camera between the two |
| A video has no chain | `VideoTexture` turns mipmaps off (each new frame would need a new chain): give it a frame near its own size |
| Jumps in the UV pick the wrong level | `fract()`, a flute's edge or a tile seam makes the UV leap between neighbouring pixels; the GPU reads the leap as extreme minification and draws a 1px line of the picture's average colour along every seam. Pass the derivatives yourself (`textureGrad`, below) |

**On a page:** every scene that shows a picture keeps these defaults. The quiet scene's gradient needs nothing more; a tech scene's screens add anisotropy once the plane tilts past about 30 degrees.

### Choosing the level: textureLod and textureGrad

**`textureLod(sampler, uv, level)` reads the level you name:** 0 is the full image and each step halves it; 2.5 blends levels 2 and 3. Use it wherever the GPU cannot judge the level (inside a loop or a branch that differs between neighbouring pixels, where derivatives are undefined and `texture()` may read any level; inside ray marching) and where the level is the effect: a soft copy of the picture from level 4 for one read.

**`textureGrad(sampler, uv, dx, dy)` takes the footprint instead of the level.** Pass the derivatives of the undistorted UV and read at the distorted one; the GPU filters as if the jump were not there.

```glsl
// A picture read through a distortion with seams (flutes, tiles, wrapped UVs).
// The footprint comes from the smooth UV, so no seam falls to the smallest copy.
uniform float uCells;   // seams across the frame

void main() {
  vec2 smoothUv = vUv;
  float local = fract(vUv.x * uCells);                                  // jumps from 1 to 0 at each seam
  vec2 jumped = vec2((floor(vUv.x * uCells) + 1.0 - local) / uCells, vUv.y);  // each cell mirrored
  fragColor = textureGrad(uMap, jumped, dFdx(smoothUv), dFdy(smoothUv));
}
```

| Call | Level from | Use it for |
|---|---|---|
| `texture()` | The GPU, from this UV's derivatives | Every read whose UV is smooth across the pixel block |
| `textureLod()` | You | Loops, branches that differ per pixel, ray marching, a deliberate soft read |
| `textureGrad()` | The derivatives you pass | A UV that jumps: seams, `fract()`, triplanar, refraction |
| `texelFetch()` | No filter at all | Exact texels: tables, matrices, atlas cells (below) |

**On a page:** `textureGrad` goes into every glass, tile and wrap effect below; `textureLod` into the blur, pixelation and glyph effects, where one read at the right level returns a block's average.

### Exact pixels: texelFetch

**`texelFetch(sampler, ivec2 texel, level)` returns one stored texel, unfiltered and unwrapped.** Coordinates are integers from 0 to `textureSize(sampler, level) - 1`; outside that the answer is undefined, so clamp. Ignoring the filter is the point: a lookup strip, a threshold matrix or an atlas cell must come back exactly as stored.

```glsl
// A colour strip (256 x 1, data) read by tone: one stop the page built, never a blend of two.
uniform sampler2D uRamp;

vec3 rampAt(float tone) {
  int last = textureSize(uRamp, 0).x - 1;
  int index = clamp(int(tone * float(last) + 0.5), 0, last);
  return texelFetch(uRamp, ivec2(index, 0), 0).rgb;
}

void main() {
  float luma = dot(texture(uMap, vUv).rgb, vec3(0.2126, 0.7152, 0.0722));
  fragColor = vec4(rampAt(pow(luma, 1.0 / 3.0)), 1.0);   // by OKLab lightness, as the ramp was built
}
```

A strip built on the page is a `DataTexture` with `NoColorSpace`, `NearestFilter` both ways and `generateMipmaps: false`. If it holds colours, write them linear (a `THREE.Color` already is), so nothing decodes them twice.

**On a page:** gradient maps of more than three stops, the blue-noise tile of a dither, a glyph atlas's cells; never the picture itself, which wants its filter.

### Smoother magnification: bicubic from four bilinear reads

**Bilinear filtering is smooth inside a texel and creased at its edges.** Magnified a few times, a soft gradient shows faint diamond creases. A cubic B-spline over the 4 by 4 texels around the point removes them. That is 16 reads, but the weights fall into two pairs per axis, and a bilinear read placed at the right point between a pair's two texels returns that pair's weighted sum: four reads give the 16-texel result.

```glsl
// Cubic B-spline filtering at a whole mip level, from four hardware bilinear reads.
vec4 bspline(sampler2D tex, vec2 uv, int level) {
  vec2 size = vec2(textureSize(tex, level));
  vec2 texel = uv * size - 0.5;
  vec2 base = floor(texel);
  vec2 t = texel - base;
  vec2 t2 = t * t;
  vec2 t3 = t2 * t;
  vec2 w0 = (1.0 - 3.0 * t + 3.0 * t2 - t3) / 6.0;   // the four weights per axis
  vec2 w1 = (4.0 - 6.0 * t2 + 3.0 * t3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * t + 3.0 * t2 - 3.0 * t3) / 6.0;
  vec2 w3 = t3 / 6.0;
  vec2 near = w0 + w1;                                  // each pair's total weight
  vec2 far = w2 + w3;
  vec2 atNear = (base - 0.5 + w1 / near) / size;        // where between its two texels to read
  vec2 atFar = (base + 1.5 + w3 / far) / size;
  float lod = float(level);
  vec4 top = near.x * textureLod(tex, atNear, lod) + far.x * textureLod(tex, vec2(atFar.x, atNear.y), lod);
  vec4 bottom = near.x * textureLod(tex, vec2(atNear.x, atFar.y), lod) + far.x * textureLod(tex, atFar, lod);
  return near.y * top + far.y * bottom;
}

// A focus pull with no extra render target: smooth reads of two neighbouring levels.
void main() {
  float blur = (1.0 - uProgress) * 4.0;               // level 4 out of focus, 0 sharp
  int low = int(floor(blur));
  int top = int(log2(float(max(textureSize(uMap, 0).x, 16)))) - 3;   // levels under 8 texels are too coarse
  vec4 a = bspline(uMap, vUv, min(low, top));
  vec4 b = bspline(uMap, vUv, min(low + 1, top));
  fragColor = mix(a, b, fract(blur));
}
```

The B-spline softens a little: right for gradients and soft reads, wrong for type, which wants a sharper cubic (Catmull-Rom, five reads or more).

**On a page:** a Devault gradient that the camera moves in on, and every soft read from a high level (the focus pull under Blur); not a screen's type at rest.

### Edges: clamping and wrapping

**Every UV outside 0 to 1 is answered by the wrap mode.** `ClampToEdgeWrapping`, the default, repeats the border texels outward, so a push past the edge paints streaks of the border colour. `RepeatWrapping` tiles; `MirroredRepeatWrapping` reflects, which a gradient survives almost unseen and a screen does not.

| Rule | Value and reason |
|---|---|
| A displaced gradient | `MirroredRepeatWrapping` on both axes, or mirror in the shader: a pushed edge shows more gradient, not streaks |
| A displaced screen | Clamp, and fade the effect out over the last 2 to 4% of the frame, or scale the UV in by the largest push so no read leaves the picture |
| Wrapping in the shader | Repeat is `fract(uv)` and jumps: read it with `textureGrad` and the unwrapped UV's derivatives. Mirror is `1.0 - abs(1.0 - mod(uv, 2.0))` and folds without a jump, so a plain read is fine |
| Atlas cells | Keep half a texel inside each cell's border, or the filter pulls in the neighbour's edge |
| Any size | WebGL 2 mips and repeats a texture of any size: no power-of-two padding |

```glsl
vec2 mirrorUv(vec2 uv) { return 1.0 - abs(1.0 - mod(uv, 2.0)); }

// 1 inside the frame, falling to 0 over `soft` at each edge
float frameMask(vec2 uv, float soft) {
  vec2 inside = smoothstep(vec2(0.0), vec2(soft), uv) * smoothstep(vec2(0.0), vec2(soft), 1.0 - uv);
  return inside.x * inside.y;
}

void main() {
  vec2 pushed = vUv + vec2(0.04, 0.0) * uProgress;
  vec3 picture = texture(uMap, mirrorUv(pushed)).rgb;
  fragColor = vec4(mix(uColorA, picture, frameMask(vUv, 0.03)), 1.0);   // edges melt into the ground
}
```

**On a page:** mirror for a quiet scene's gradient under any push; clamp and fade for a product's screens, whose edges hold real interface.

### Fitting a picture: cover and contain

**A picture keeps its aspect; the plane has its own.** UVs run 0 to 1 whatever the plane's shape, so a 16:10 screen on a 4:3 plane stretches unless the UV is scaled. Cover fills the plane and crops, as CSS `object-fit: cover` does; contain shows the whole picture with bars of the ground. Work the scale out in JavaScript on resize, never per pixel, and pass one `vec2`. The plane's aspect is the mesh's width over height (the frame's, for a full-frame plane); the picture's is `texture.image.width / texture.image.height`, or `videoWidth / videoHeight` after `loadedmetadata`.

| Fit | Scale, for plane aspect P and picture aspect I | Outside the picture |
|---|---|---|
| Cover | `(min(P / I, 1), min(I / P, 1))` | Nothing: it is cropped |
| Contain | `(max(P / I, 1), max(I / P, 1))` | UVs past 0 to 1: paint the ground token |

```glsl
uniform vec2 uFit;     // the scale from the table
uniform vec2 uFocus;   // the point that must stay in view under cover; 0.5, 0.5 is the centre

// Cover: the crop window slides toward the focus and never past the picture's edge
vec2 coverUv(vec2 uv) { return (uv - 0.5) * uFit + 0.5 + (uFocus - 0.5) * (1.0 - uFit); }

// Contain: the whole picture, centred; inside() is 0 in the bars
vec2 containUv(vec2 uv) { return (uv - 0.5) * uFit + 0.5; }
float inside(vec2 uv) { return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); }

void main() {
  vec2 uv = containUv(vUv);
  vec3 picture = texture(uMap, clamp(uv, 0.0, 1.0)).rgb;
  fragColor = vec4(mix(uColorA, picture, inside(uv)), 1.0);
}
```

**On a page:** cover for the quiet scene's gradient, its focus on the asset's brightest area; contain for a product screen whose whole interface must show, its bars in the page's ground so they read as the page.

### Premultiplied alpha

**Transparency is stored two ways.** Straight alpha keeps full colour in every texel beside its coverage; premultiplied alpha stores colour already times coverage. Filtering straight alpha blends in whatever colour the exporter left in transparent texels, which rings every cut-out with a dark or light fringe; premultiplied texels blend correctly.

| Rule | Value and reason |
|---|---|
| Cut-outs (a device frame, a mark, a transparent ASCII piece) | `texture.premultiplyAlpha = true` for `TextureLoader`. A bitmap ignores that flag: `ImageBitmapLoader` takes `setOptions({ imageOrientation: "flipY", premultiplyAlpha: "premultiply" })` before loading |
| The material | `premultipliedAlpha: true`: three blends with `ONE, ONE_MINUS_SRC_ALPHA`, so the shader's colour must already be times alpha |
| A transparent canvas over the page | `alpha: true` gives the browser a premultiplied canvas. Straight colour at alpha 0.3 shows over three times too bright: a halo over the still at every soft edge. End the shader with `#include <premultiplied_alpha_fragment>` after the colour-space chunk, with `premultipliedAlpha: true` |
| Opaque pictures | Devault's gradients and a product's screens are opaque; an opaque canvas cleared to the ground token avoids the question |

**On a page:** the quiet scene is opaque and skips this. A tech scene with a device frame or the customer's cut-out mark sets both flags, and so does any canvas that lets the page show through it.

### Video as a picture

**A `VideoTexture` reaches a custom shader undecoded.** three.js uploads video frames without the sRGB decoding still images get, and decodes them inside its built-in materials. A `ShaderMaterial` receives the encoded values and must decode them with `sRGBTransferEOTF()`, which three defines in every `ShaderMaterial`. Skipped, the colour-space chunk encodes them a second time, and the video comes out pale beside the same file in HTML.

**It is the one picture that changes without the scroll.** The texture marks itself updated on each new video frame, but an on-demand scene shows it only when it draws: draw from the video's own frame callback while it plays. A scene made from video is the hero's visual column built from the hero's animated gradient (D3, D6); its playing is the page's one loop (M12), and the loop's pause button stops the drawing with the video.

```ts
import * as THREE from "three";

/** The hero's animated gradient as the scene's material; draws once per video frame while it plays. */
export function videoMaterial(video: HTMLVideoElement, draw: () => void) {
  const map = new THREE.VideoTexture(video);
  map.colorSpace = THREE.SRGBColorSpace; // three's own materials decode from this; ours decodes below

  const material = new THREE.ShaderMaterial({
    uniforms: { uVideo: { value: map }, uFit: { value: new THREE.Vector2(1, 1) } },
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uVideo;
      uniform vec2 uFit;
      varying vec2 vUv;
      void main() {
        vec4 frame = sRGBTransferEOTF(texture(uVideo, (vUv - 0.5) * uFit + 0.5)); // decode by hand
        gl_FragColor = vec4(frame.rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });

  const onFrame = () => {
    draw();
    if (!video.paused) video.requestVideoFrameCallback(onFrame);
  };
  video.addEventListener("play", () => video.requestVideoFrameCallback(onFrame));
  return material;
}
```

| Rule | Value and reason |
|---|---|
| The file | The page's own MP4 (D3 downloads it), `muted`, `playsinline`, `loop`, near the frame's size: there is no mip chain to hide a larger one |
| Off screen and reduced motion | Paused off screen like any loop. Under reduced motion it never plays and the scene's still is the picture |
| The pause button (M12) | Pauses the video; the callback chain ends, the scene keeps its last frame and draws again only for the scroll |

**On a page:** only the hero's visual column made from the hero's animated gradient; every other scene reads still images, since a second moving picture would be a second loop.

### Pictures on 3D shapes: triplanar and biplanar

**A shape without usable UVs can still carry a picture,** projected along the three axes (the position's YZ on faces looking along X, ZX along Y, XY along Z) and blended by how squarely the normal faces each. Use object-space position and normal so the picture stays on the object as it turns; world space slides it like a projector. Flip a projection's horizontal axis on faces looking down the negative axis, or the picture reads mirrored there.

```glsl
// vertex
in vec3 normal;
out vec3 vObjectPosition;
out vec3 vObjectNormal;

void main() {
  vObjectPosition = position;
  vObjectNormal = normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
```

```glsl
in vec3 vObjectPosition;
in vec3 vObjectNormal;
uniform float uScale;   // repeats of the picture per object unit
uniform float uSharp;   // how narrow the blend between projections is: 4 to 8

// Three reads, blended by the normal; each face sees the picture the right way round.
vec3 triplanar(sampler2D tex, vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(uSharp));
  w /= dot(w, vec3(1.0));                         // weights sum to 1
  vec3 face = step(0.0, n) * 2.0 - 1.0;            // +1 or -1 per axis
  vec2 onX = vec2(-p.z * face.x, p.y);
  vec2 onY = vec2(p.x, -p.z * face.y);
  vec2 onZ = vec2(p.x * face.z, p.y);
  return w.x * texture(tex, onX * uScale + 0.5).rgb
       + w.y * texture(tex, onY * uScale + 0.5).rgb
       + w.z * texture(tex, onZ * uScale + 0.5).rgb;
}

float pick(vec3 v, int i) { return i == 0 ? v.x : (i == 1 ? v.y : v.z); }
vec2 across(vec3 v, int axis) { return axis == 0 ? v.zy : (axis == 1 ? v.xz : v.xy); }

// Two reads: the two projections the normal faces most. textureGrad keeps the level steady
// where the choice of projection changes between neighbouring pixels.
vec3 biplanar(sampler2D tex, vec3 p, vec3 n) {
  vec3 a = abs(n);
  int major = (a.x >= a.y && a.x >= a.z) ? 0 : (a.y >= a.z ? 1 : 2);
  int minor = (a.x < a.y && a.x < a.z) ? 0 : (a.y < a.z ? 1 : 2);
  int middle = 3 - major - minor;
  vec3 dx = dFdx(p) * uScale;
  vec3 dy = dFdy(p) * uScale;
  vec3 first = textureGrad(tex, across(p, major) * uScale + 0.5, across(dx, major), across(dy, major)).rgb;
  vec3 second = textureGrad(tex, across(p, middle) * uScale + 0.5, across(dx, middle), across(dy, middle)).rgb;
  // the second weight reaches 0 before it could tie with the smallest axis, so the swap never shows
  vec2 w = clamp((vec2(pick(a, major), pick(a, middle)) - 0.5773) / 0.4227, 0.0, 1.0);
  w = pow(w, vec2(uSharp));
  return (first * w.x + second * w.y) / max(w.x + w.y, 1e-4);
}

void main() {
  vec3 n = normalize(vObjectNormal);   // the two side by side: 0 triplanar, 1 biplanar
  fragColor = vec4(mix(triplanar(uMap, vObjectPosition, n), biplanar(uMap, vObjectPosition, n), uProgress), 1.0);
}
```

| Mapping | Reads | Use |
|---|---|---|
| The plane's own UVs | 1 | A plane, a curved plane, a fold: almost every page scene |
| Triplanar | 3 | A rounded slab or an extruded mark with no clean UVs |
| Biplanar | 2, through `textureGrad` | The same a third cheaper; from a sharpness of about 8 the two look alike |

**On a page:** rarely. The quiet scene puts its gradient on a plane, curved or folded, whose UVs are already right. Triplanar earns its reads on a tech scene whose structure is drawn as solid forms (the customer's extruded mark, the blocks of a pipeline) that wear a picture.

### Breaking visible tiling

**A picture repeated across a large surface gives itself away** within two or three repeats. Devault's gradients and ASCII pieces are compositions, not textures, and are never tiled; scale one to cover. Tiling is for textures that serve a shader: the noise a dissolve reads, a grain tile.

| Method | Reads | What it does |
|---|---|---|
| Scale it up | 1 | One repeat across the frame, so none to see. Try this first |
| Mirror the repeat | 1 | Hides the seams and shows symmetry instead: fine for noise, poor for anything with a shape |
| An offset per tile | 4 | Each tile reads the texture at its own random offset, blended across the borders |
| Two offsets by a slow field | 2 | A slow noise chooses between two offsets of the texture and blends them: the cheapest that works |

```glsl
// Two reads: a slow value-noise field decides which offset each area reads (uNoise set to repeat).
float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 s = smoothstep(0.0, 1.0, f);                 // the same curve as f * f * (3 - 2f)
  return mix(mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), s.x),
             mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + 1.0), s.x), s.y);
}

vec4 untiled(sampler2D tex, vec2 uv) {
  float choice = valueNoise(uv * 0.35) * 6.0;          // which of six offsets, changing slowly
  float slot = floor(choice);
  vec2 offsetA = fract(vec2(0.37, 0.71) * slot);
  vec2 offsetB = fract(vec2(0.37, 0.71) * (slot + 1.0));
  vec2 dx = dFdx(uv);                                   // the offsets jump; the footprint does not
  vec2 dy = dFdy(uv);
  vec4 a = textureGrad(tex, uv + offsetA, dx, dy);
  vec4 b = textureGrad(tex, uv + offsetB, dx, dy);
  return mix(a, b, smoothstep(0.25, 0.75, fract(choice)));
}

void main() { fragColor = untiled(uNoise, vUv * 8.0); }
```

**On a page:** the noise behind a dissolve or a frosted pane, when one tile must cover a wide band; never a Devault asset.

## Image and surface effects

Every effect here is a pure function of the picture, the UV and `uProgress`: the scrub moves it forward and back, and time never enters. Each settles, so at either end of the chapter the picture is clean or calm. Two rules on colour: a ramp between two tokens is mixed in OKLab, where equal steps look equal; light added to a picture (a glow, a sheen, an edge melting into the ground) is mixed in linear light, because that is how light adds.

| Technique | What it draws | Cost | On a page |
|---|---|---|---|
| Displacement | A push by noise or a map, settling | 1 read | Quiet scene: the gradient arriving |
| Ripples | Rings from the centre or pointer | 1 to 2 reads | Tech: a step; a hero's pointer |
| Glass | Fluted, ribbed or frosted glass that clears | 1 to 4 reads | Quiet scene: the first choice |
| Chromatic aberration | Colour fringes at the edges | 3 reads | Seasoning inside a transition |
| Blur | A focus pull | 2 reads to 2 passes | A focus pull; frost over motion |
| Halftone | Dots or lines | 1 to 3 reads | A print that resolves |
| Dithering | Two tokens in a pattern | 1 read | A print that resolves |
| Pixelation, mosaic | Blocks of the average | 1 read | Tech: a screen building up |
| Glyphs | Characters | 2 reads | Tech: screens as text first |
| Duotone, gradient map | Tones in the page's colours | 1 read | Tech: screens before full colour |
| Lens, vignette | A flattening bulge; soft edges | 1 read | A screen arriving; any frame's edge |
| Film grain | Fixed fine grain | No reads | Inside the one effect, 0.08 at most |
| Scanlines, CRT | A restrained display | 1 read | Gaming, terminals |
| Glitch | One scrubbed break | 3 reads | Only where breaking is the story |
| Light sweep | A band of light | No reads | Quiet scene: light passing over |

### Displacement by noise or by a map

**Move where the picture is read, not the picture.** A displacement adds an offset to the UV, from noise (a liquid settling) or from a map image (a designed shape drawn in advance). Give its strength in CSS pixels, so it looks the same in any frame, and let it fall to zero as `uProgress` reaches 1, so the scrub ends on the clean picture.

```glsl
float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 s = smoothstep(0.0, 1.0, f);                 // the same curve as f * f * (3 - 2f)
  return mix(mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), s.x),
             mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + 1.0), s.x), s.y);
}

uniform float uPush;   // the largest push, in CSS px

void main() {
  float settle = 1.0 - uProgress;
  settle *= settle;                                     // most of the movement early, a soft landing
  vec2 field = vec2(valueNoise(vUv * 3.0), valueNoise(vUv * 3.0 + 17.0)) - 0.5;
  vec2 shiftBy = field * 2.0 * uPush * uDpr / uResolution * settle;
  vec2 uv = 1.0 - abs(1.0 - mod(vUv + shiftBy, 2.0));   // mirrored, so the edges never streak
  fragColor = texture(uMap, uv);
}
```

With a map, the field is `texture(uDisplace, vUv).rg - 0.5`: a 512 px image stored as data (`NoColorSpace`), red the push across, green the push up, mid-grey none.

| Rule | Value and reason |
|---|---|
| Strength | 12 to 40 CSS px for a settle; past about 60 the picture reads as torn |
| Noise scale | 2 to 4 features across the frame: finer reads as heat haze, coarser as a slow swell |

**On a page:** the quiet scene's gradient arriving as the chapter opens, a slow swell that lies flat by the second step; on a tech scene, the product's screen pushed by a map of its own structure (its grid, the customer's mark) before it sits still.

### Ripples

**A ripple is a ring of displacement:** each pixel is pushed away from the centre by a sine of its distance from the ring, damped away from it. From the centre, the radius is `uProgress`, so the scrub sends the ring out and back. From the pointer, the centre is `uPointer`; a move sets a strength uniform to 1 and a short tween returns it to 0 (`gsap.to(uniforms.uPointerPush, { value: 0, duration: 0.8, ease: "power2.out", onUpdate: draw })`), the ring spreading as it falls. Nothing loops.

```glsl
uniform float uAspect;        // frame width over height
uniform float uPointerPush;   // 0 at rest, 1 after a pointer move

vec2 ring(vec2 uv, vec2 centre, float radius, float amount) {
  vec2 d = (uv - centre) * vec2(uAspect, 1.0);
  float dist = length(d);
  float k = (dist - radius) * 9.0;
  float wave = sin((dist - radius) * 60.0) * exp(-k * k);   // a few crests, close to the ring
  return d / max(dist, 1e-4) * wave * amount / vec2(uAspect, 1.0);
}

void main() {
  float radius = uProgress * 1.6;                  // past the farthest corner at 1
  vec2 fromCentre = ring(vUv, vec2(0.5), radius, 0.012 * (1.0 - uProgress));
  vec2 fromPointer = ring(vUv, uPointer, mix(0.35, 0.05, uPointerPush), 0.008 * uPointerPush);
  fragColor = texture(uMap, clamp(vUv + fromCentre + fromPointer, 0.0, 1.0));
}
```

**On a page:** from the centre, one ring at a tech scene's chapter step whose copy names the moment (sent, synced, published); from the pointer, the tech hero only, never on touch or under reduced motion, a new ring after 40 CSS px of movement. Never the quiet scene, where rings read as water.

### Glass: fluted, ribbed and frosted

**Glass changes where each pixel reads the picture behind it.** A flute is a half-cylinder of glass whose surface turns from one side to the other across its width, so light bends more toward its edges: the strip behind each flute appears narrowed and flipped, with a dark seam where two flutes meet and a bright line along each crown. Ribbed glass has flat-topped ribs that bend the picture only at their shoulders. Frosted glass scatters each read a little and softens it.

The quiet scene whole: a Devault gradient behind fluted glass that clears as the chapter scrolls.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

// uProgress 0: full glass. 1: the clean picture.
const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uFit;
  uniform float uProgress;
  uniform float uFlutes;
  uniform vec3 uLight;
  varying vec2 vUv;

  vec2 cover(vec2 uv) { return (uv - 0.5) * uFit + 0.5; }

  void main() {
    float glass = 1.0 - smoothstep(0.0, 1.0, uProgress);
    float across = vUv.x * uFlutes;
    float x = fract(across) * 2.0 - 1.0;                    // -1 to 1 over one flute
    float lens = mix(1.0, -0.6, glass);                      // 1: no glass; below 0: the strip flips
    float readX = (floor(across) + 0.5 + 0.5 * x * lens) / uFlutes;
    vec2 smoothUv = cover(vUv);
    vec3 colour = textureGrad(uMap, cover(vec2(readX, vUv.y)), dFdx(smoothUv), dFdy(smoothUv)).rgb;
    float seam = smoothstep(0.7, 1.0, abs(x));               // where two flutes meet
    float k = (x + 0.3) * 5.0;
    float crown = exp(-k * k);                               // light along each flute, off its centre
    colour *= 1.0 - 0.22 * seam * glass;
    colour += uLight * crown * 0.1 * glass;
    gl_FragColor = vec4(colour, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/** Mounts the scene over its still in `host`. Called only where the scene runs (D6). */
export async function mountFlutedGradient(host: HTMLElement, src: string, lightToken: string) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.setAttribute("aria-hidden", "true");

  const map = await new THREE.TextureLoader().loadAsync(src); // a file of the page (D3)
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const uniforms = {
    uMap: { value: map },
    uFit: { value: new THREE.Vector2(1, 1) },
    uProgress: { value: 0 },
    uFlutes: { value: 22 },
    uLight: { value: new THREE.Color(lightToken) }, // linear on the way in
  };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, toneMapped: false });
  const geometry = new THREE.PlaneGeometry(2, 2);
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(geometry, material));
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  let failed = false;
  renderer.debug.onShaderError = () => {
    failed = true;
  };
  const draw = () => {
    if (!failed) renderer.render(scene, camera);
  };

  const fit = (width: number, height: number) => {
    renderer.setSize(width, height, false);
    const frame = width / height;
    const picture = map.image.width / map.image.height;
    uniforms.uFit.value.set(Math.min(frame / picture, 1), Math.min(picture / frame, 1));
    draw();
  };

  await renderer.compileAsync(scene, camera);
  fit(host.clientWidth, host.clientHeight);
  if (failed) {
    renderer.dispose(); // the still stays the picture
    return () => {};
  }
  host.append(renderer.domElement); // CSS fades it in over the still
  const sizes = new ResizeObserver(([entry]) => fit(entry.contentRect.width, entry.contentRect.height));
  sizes.observe(host);

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: host, start: "top 70%", end: "bottom 30%", scrub: 1 },
    onUpdate: draw,
  });
  timeline.to(uniforms.uProgress, { value: 1 });

  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
    sizes.disconnect();
    map.dispose();
    material.dispose();
    geometry.dispose();
    renderer.dispose();
  };
}
```

Ribbed and frosted, as functions of the same `glass` amount:

```glsl
uniform float uRibs;   // ribs down the frame

float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

// Flat-topped horizontal ribs: the picture bends only at each rib's shoulders.
vec2 ribbed(vec2 uv, float glass) {
  float y = fract(uv.y * uRibs) * 2.0 - 1.0;
  float shoulder = sign(y) * smoothstep(0.55, 1.0, abs(y));
  return uv + vec2(0.0, shoulder * glass * 0.45 / uRibs);
}

// Frost: four scattered reads from a softer level; the scatter is fixed per pixel, so nothing crawls.
vec3 frosted(vec2 uv, float glass) {
  vec2 px = floor(gl_FragCoord.xy);
  float radius = 6.0 * uDpr * glass;      // device px of scatter
  float level = 2.5 * glass;              // and a softer level as the frost thickens
  vec3 sum = vec3(0.0);
  for (int tap = 0; tap < 4; tap++) {
    float angle = 6.2831853 * hash21(px + float(tap) * 13.0);
    float reach = radius * sqrt(hash21(px + float(tap) * 29.0 + 7.0));
    sum += textureLod(uMap, uv + vec2(cos(angle), sin(angle)) * reach / uResolution, level).rgb;
  }
  return sum * 0.25;
}

void main() {
  float glass = 1.0 - uProgress;
  fragColor = vec4(frosted(ribbed(vUv, glass), glass), 1.0);
}
```

| Rule | Value and reason |
|---|---|
| Flutes | 14 to 30 across the frame and at least 24 CSS px wide: fewer read as a few lenses, narrower ones beat against the screen's pixels as moiré |
| Light, never neon | The crown is the lightest token at 8 to 12% in linear light; seams darken about 20%. Read through `textureGrad`, or each seam gets a 1px line |
| Frost | 4 reads at most, from level 2 to 3; the scatter keyed to the pixel, never to time, so the frost holds still while the page scrolls |
| Clears as the chapter runs | Full glass when the chapter opens, none by its last step: the asset ends seen as it is |

**On a page:** the quiet scene's first choice for a `service`, a `place` or a `product` without a model: the Devault gradient behind fluted or ribbed glass, clearing as the pinned chapter scrolls; one read a pixel, well inside 60 frames a second at pixel ratio 2. Frost costs four reads; on a tech scene it is the pane that clears to show the product's screen.

### Chromatic aberration, with restraint

**A lens bends red, green and blue by slightly different amounts,** so edges far from the centre split into coloured fringes. Read the picture three times along the line from the centre: red pushed out, blue pulled in, green where it is. Restraint is the technique: 2 CSS px of split at the corners at most, none at the centre, none at rest.

```glsl
uniform float uMaxSplit;   // CSS px at the corners: 2 at most

void main() {
  vec2 fromCentre = vUv - 0.5;
  float peak = sin(3.14159265 * uProgress);          // 0 at both ends of the scrub
  vec2 split = fromCentre * length(fromCentre) * 2.0 * uMaxSplit * uDpr / uResolution * peak;
  float r = texture(uMap, vUv + split).r;
  float g = texture(uMap, vUv).g;
  float b = texture(uMap, vUv - split).b;
  fragColor = vec4(r, g, b, 1.0);
}
```

**On a page:** seasoning inside another effect (a transition between two screens, a lens settling), peaking in its middle and gone at both ends. Never on its own, never on type at rest, never on the quiet scene.

### Blur

**A blur averages each pixel with its neighbours, and its cost grows with the radius.** Which blur depends on whether what is blurred changes.

| Blur | How | Cost a pixel | Use |
|---|---|---|---|
| A blurred copy, made at build | A second file of the asset, blurred offline; the shader mixes sharp and soft by `uProgress` | 2 reads, no target | A still picture's focus pull: the page's default |
| Mip blur | `textureLod` at a level, smoothed by the B-spline read above | 8 reads, no target | A still picture whose soft copy would be a second large file |
| Separable Gaussian | Two passes through one target: across, then down | 5 reads a pass for a 9-tap kernel, 2 passes | Something that changes, seen through glass: the scene drawn into a target |
| Box | Equal weights over a line, two passes | n reads a pass | Cheap and boxy: only under frost or grain, which hide its corners |
| Dual filter (Kawase) | Down to a half, a quarter, an eighth, then back up, 5 to 8 reads a step | Least for a large radius, but a chain of targets | Over the one-target budget: only when the brief asks |

```glsl
// One pass of a separable Gaussian: across with uStep = (r / width, 0), then down with (0, r / height),
// r the spread from the scrub (0 to 2). Nine taps of weight in five reads: each side read lands
// between two texels, and the hardware blend weighs them.
uniform vec2 uStep;
uniform vec2 uHalfTexel;   // the dual filter's: 0.5 / the source's size

vec3 gaussianPass(sampler2D tex, vec2 uv) {
  vec3 sum = texture(tex, uv).rgb * 0.2270270;
  sum += (texture(tex, uv + uStep * 1.3846154).rgb + texture(tex, uv - uStep * 1.3846154).rgb) * 0.3162162;
  sum += (texture(tex, uv + uStep * 3.2307692).rgb + texture(tex, uv - uStep * 3.2307692).rgb) * 0.0702703;
  return sum;
}

// The dual filter's two halves: a step down to half size, and a step back up.
vec3 dualDown(sampler2D tex, vec2 uv) {
  vec2 h = uHalfTexel;
  vec3 sum = texture(tex, uv).rgb * 4.0;
  sum += texture(tex, uv + h).rgb + texture(tex, uv - h).rgb;
  sum += texture(tex, uv + vec2(h.x, -h.y)).rgb + texture(tex, uv + vec2(-h.x, h.y)).rgb;
  return sum / 8.0;
}

vec3 dualUp(sampler2D tex, vec2 uv) {
  vec2 h = uHalfTexel;
  vec3 sum = texture(tex, uv + vec2(2.0 * h.x, 0.0)).rgb + texture(tex, uv - vec2(2.0 * h.x, 0.0)).rgb
           + texture(tex, uv + vec2(0.0, 2.0 * h.y)).rgb + texture(tex, uv - vec2(0.0, 2.0 * h.y)).rgb;
  sum += 2.0 * (texture(tex, uv + h).rgb + texture(tex, uv - h).rgb
              + texture(tex, uv + vec2(h.x, -h.y)).rgb + texture(tex, uv + vec2(-h.x, h.y)).rgb);
  return sum / 12.0;
}

void main() { fragColor = vec4(gaussianPass(uMap, vUv), 1.0); }
```

**On a page:** a still picture's focus pull uses the copy blurred at build (two reads), or the mip blur when a second file is unwelcome. A separable Gaussian only where the scene draws something moving behind frost, at half resolution, in the one extra target the budget allows, its spread from the scrub.

### Halftone

**A halftone prints tone as dots of one ink whose size follows the tone,** on a grid turned to an angle so the eye does not lock onto rows. Work in CSS pixels so a dot keeps its size on every screen; read the tone once per cell, from the level that averages it, so each dot is round; size dots by area (radius as the square root of the ink); soften the edge by one pixel with `fwidth`. By luminance, one ink prints on the ground; by channel, three screens at their own angles each take away one primary, as cyan, magenta and yellow plates do, and the picture keeps its colours.

```glsl
uniform float uCell;          // CSS px from dot to dot: 6 to 12
uniform float uTexelsPerPx;   // the picture's texels per device px of the frame
uniform float uByChannel;     // 0: one ink by luminance; 1: three separations; -1: lines

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// Ink cover (0 to 1) of a dot screen at `angle`; `which` 0 to 2 is a channel, 3 is luminance.
float dotScreen(float angle, int which) {
  vec2 px = gl_FragCoord.xy / uDpr;
  float co = cos(angle);
  float si = sin(angle);
  mat2 turn = mat2(co, si, -si, co);
  vec2 grid = turn * px / uCell;
  vec2 centre = transpose(turn) * ((floor(grid) + 0.5) * uCell);   // the cell's centre, CSS px
  float level = log2(max(uCell * uDpr * uTexelsPerPx, 1.0));
  vec3 tone = textureLod(uMap, centre * uDpr / uResolution, level).rgb;
  float light = which == 0 ? tone.r : (which == 1 ? tone.g : (which == 2 ? tone.b : luminance(tone)));
  float radius = sqrt(1.0 - light) * 0.7071;                       // 0.7071 reaches the cell's corners
  float d = length(fract(grid) - 0.5);
  float aa = max(fwidth(d), 1e-4);
  return 1.0 - smoothstep(radius - aa, radius + aa, d);
}

// Lines instead of dots: one ink, line width by tone.
float lineScreen(float angle, float ink) {
  vec2 px = gl_FragCoord.xy / uDpr;
  float across = dot(px, vec2(-sin(angle), cos(angle))) / uCell;
  float d = abs(fract(across) - 0.5) * 2.0;     // 0 on a line's centre, 1 midway between lines
  float aa = max(fwidth(across) * 2.0, 1e-4);
  return 1.0 - smoothstep(ink - aa, ink + aa, d);
}

void main() {
  vec3 clean = texture(uMap, vUv).rgb;
  vec3 printed = mix(uColorA, uColorB, dotScreen(0.2618, 3));       // one ink at 15 degrees
  vec3 plates = vec3(dotScreen(0.2618, 0), dotScreen(1.3090, 1), dotScreen(0.0, 2));  // 15, 75, 0 degrees
  vec3 separated = uColorA * (1.0 - plates);                         // each plate takes its primary away
  vec3 engraved = mix(uColorA, uColorB, lineScreen(0.7854, 1.0 - luminance(clean)));
  vec3 result = uByChannel > 0.5 ? separated : (uByChannel < -0.5 ? engraved : printed);
  fragColor = vec4(mix(result, clean, smoothstep(0.6, 1.0, uProgress)), 1.0);
}
```

Keep the cell fixed while it resolves and crossfade at the end: a cell that shrinks with the scrub slides every dot across the frame.

**On a page:** the quiet scene's ASCII piece or gradient printed in the page's ground and ink and resolving to the clean asset as the chapter scrolls (D8 names it), or a tech scene's screens printed before they light up. Never a photograph ([Scroll and 3D](scroll-3d.md#shaders)). One read a pixel by luminance, three by channel.

### Ordered and blue-noise dithering to two tokens

**Dithering turns every tone into a pattern of two colours** in the tone's proportion. Ordered dithering compares the tone with a fixed threshold matrix (Bayer): an even crosshatch that reads as print. Blue-noise dithering compares it with a tile of thresholds spread to have no coarse pattern: fine grain. Work in cells of whole CSS pixels, one tone a cell. The eye averages small dots in light, so the proportion comes from linear luminance, placed between the two tokens' own.

```glsl
uniform float uDitherCell;   // CSS px per cell: 1 to 3
uniform float uBlue;         // 0: Bayer; 1: blue noise

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// An 8 x 8 Bayer threshold, 0 to 1, built from the bits of the cell's position.
float bayer8(ivec2 cell) {
  int v = 0;
  for (int bit = 0; bit < 3; bit++) {
    int bx = (cell.x >> bit) & 1;
    int by = (cell.y >> bit) & 1;
    v = v * 4 + 2 * (bx ^ by) + by;
  }
  return (float(v) + 0.5) / 64.0;
}

// A blue-noise threshold from a tile (data, NearestFilter), read texel for texel.
float blueNoise(ivec2 cell) {
  ivec2 size = textureSize(uNoise, 0);
  return texelFetch(uNoise, ivec2(cell.x % size.x, cell.y % size.y), 0).r;
}

void main() {
  ivec2 cell = ivec2(gl_FragCoord.xy / (uDpr * uDitherCell));
  vec2 centre = (vec2(cell) + 0.5) * uDpr * uDitherCell / uResolution;
  vec3 clean = texture(uMap, centre).rgb;
  float ya = luminance(uColorA);
  float yb = luminance(uColorB);
  float share = clamp((luminance(clean) - ya) / (yb - ya), 0.0, 1.0);   // how much of B this tone needs
  float threshold = mix(bayer8(cell), blueNoise(cell), uBlue);
  vec3 dithered = share > threshold ? uColorB : uColorA;
  fragColor = vec4(mix(dithered, texture(uMap, vUv).rgb, smoothstep(0.7, 1.0, uProgress)), 1.0);
}
```

| Rule | Value and reason |
|---|---|
| Cell | 1 to 3 CSS px, whole pixels: crisp at any pixel ratio, never blurred by scaling |
| Matrix | Bayer for a print look; blue noise for a grain look, from a 64 px tile made offline and shipped as a PNG (`NoColorSpace`, `NearestFilter`, no mipmaps) |
| Tokens | Two of the page's tokens at 3:1 contrast or more: closer, and the picture sinks into a flat field |
| Fixed to the frame | Thresholds keyed to `gl_FragCoord`, never to time or progress: the pattern stays put and only the tones move through it |

**On a page:** the quiet scene's ASCII piece or gradient in the page's ground and ink, resolving as the chapter scrolls (the resolve is under Transitions); a tech scene's screens before they light up. One read and some integer arithmetic a pixel: the cheapest effect here.

### Pixelation and mosaic

**Pixelation shows the picture as square blocks, each the average of what it covers.** Read the average in one tap with `textureLod` at the level whose texel spans a block; a sharp read at the centre picks one texel and flickers as blocks change. Anchor the grid at the frame's centre so blocks grow outward, and change their size in whole pixels. A mosaic rounds each block into a tile with the ground between.

```glsl
uniform float uTexelsPerPx;   // the picture's texels per device px of the frame

void main() {
  float block = max(1.0, floor(mix(40.0, 1.0, uProgress)));      // CSS px, whole pixels only
  vec2 size = vec2(block * uDpr) / uResolution;                   // a square block, in UV
  vec2 index = floor((vUv - 0.5) / size);
  vec2 centre = (index + 0.5) * size + 0.5;
  float level = log2(max(block * uDpr * uTexelsPerPx, 1.0));
  vec3 colour = textureLod(uMap, centre, level).rgb;
  // mosaic: a tile with 2 px corners and a 1 px gap, once blocks reach 4 px
  vec2 local = (fract((vUv - 0.5) / size) - 0.5) * block;          // CSS px from the block's centre
  vec2 q = abs(local) - (0.5 * block - 1.0 - 2.0);
  float tile = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 2.0;
  float aa = max(fwidth(tile), 1e-4);
  colour = mix(colour, uColorA, smoothstep(-aa, aa, tile) * step(4.0, block));
  fragColor = vec4(colour, 1.0);
}
```

**On a page:** a tech scene's screen building up from coarse blocks to sharp across the chapter's first step, where loading or rendering is the product's own idea. The quiet scene uses the dither instead, which suits a soft gradient better than blocks do.

### Glyphs from an atlas

**A glyph effect draws each cell as the character whose ink matches the cell's tone.** The characters come from an atlas: one row of glyphs in the page's mono face, drawn once on a 2D canvas at load, sorted from least ink to most and uploaded as a mask. The shader reads each cell's average tone, picks a glyph, and reads its mask at the pixel's place in the cell.

```ts
import * as THREE from "three";

/** One row of glyphs, least ink first, as a mask texture. `cell` is device px a glyph. */
export async function glyphAtlas(glyphs: string, font: string, cell: number) {
  await document.fonts.load(`${cell}px ${font}`);
  const canvas = document.createElement("canvas");
  canvas.width = cell * glyphs.length;
  canvas.height = cell;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) throw new Error("no 2D canvas");
  pen.font = `${Math.round(cell * 0.82)}px ${font}`;
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillStyle = "#fff";
  const inked = [...glyphs].map((glyph) => {
    pen.clearRect(0, 0, cell, cell);
    pen.fillText(glyph, cell / 2, cell / 2);
    const pixels = pen.getImageData(0, 0, cell, cell).data;
    let ink = 0;
    for (let i = 3; i < pixels.length; i += 4) ink += pixels[i];
    return { glyph, ink };
  });
  inked.sort((a, b) => a.ink - b.ink);
  pen.clearRect(0, 0, canvas.width, canvas.height);
  inked.forEach(({ glyph }, i) => pen.fillText(glyph, i * cell + cell / 2, cell / 2));

  const atlas = new THREE.CanvasTexture(canvas);
  atlas.colorSpace = THREE.NoColorSpace; // a mask, not a colour
  atlas.generateMipmaps = false;
  atlas.minFilter = THREE.LinearFilter;
  return atlas;
}
```

```glsl
uniform sampler2D uAtlas;      // the row of glyphs, coverage in alpha
uniform float uGlyphs;         // how many
uniform float uGlyphCell;      // CSS px a character cell: 8 to 14
uniform float uTexelsPerPx;

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  float cellPx = uGlyphCell * uDpr;
  vec2 cell = floor(gl_FragCoord.xy / cellPx);
  vec2 inCell = clamp(fract(gl_FragCoord.xy / cellPx), 0.5 / cellPx, 1.0 - 0.5 / cellPx);  // half a texel in
  vec2 centre = (cell + 0.5) * cellPx / uResolution;
  vec3 tone = textureLod(uMap, centre, log2(max(cellPx * uTexelsPerPx, 1.0))).rgb;
  float lightness = pow(luminance(tone), 1.0 / 3.0);              // OKLab lightness, for a grey
  bool lightGround = luminance(uColorA) > luminance(uColorB);
  float weight = lightGround ? 1.0 - lightness : lightness;        // more ink where the ink should show
  float glyph = min(floor(weight * uGlyphs), uGlyphs - 1.0);
  float ink = texture(uAtlas, vec2((glyph + inCell.x) / uGlyphs, inCell.y)).a;
  vec3 typed = mix(uColorA, uColorB, ink);
  fragColor = vec4(mix(typed, texture(uMap, vUv).rgb, smoothstep(0.65, 1.0, uProgress)), 1.0);
}
```

| Rule | Value and reason |
|---|---|
| The ramp | 8 to 16 glyphs of the page's mono face, a space first (" .:-=+*#%@" is ten), sorted at load because every face inks differently |
| Cell | 8 to 14 CSS px; the atlas drawn at the device pixels of one cell, so a glyph is never scaled |
| Colour | Ground and ink tokens, or the picture's own colour per cell as the ink (`mix(uColorA, tone, ink)`) when the screen's colours carry meaning |
| Not on ASCII | Devault's ASCII piece is already characters: never run it through this |

**On a page:** a developer tool's or a terminal product's screens drawn first as text in the page's mono face, resolving to the real screen; on the quiet scene the ASCII piece itself does this job. Two reads a pixel.

### Duotone and gradient maps

**A duotone maps each pixel's lightness onto a ramp between two tokens;** a gradient map does the same over three or more stops. Mix the ramp in OKLab: in linear light a dark navy and a warm cream pass through a dull grey. Read lightness as OKLab's (the cube root of luminance, exact for a grey) so mid-tones land mid-ramp.

```glsl
uniform vec3 uColorC;    // a third stop for a gradient map, often the accent
uniform float uStops;    // 2 or 3

// Row-major constants, so each product is written vector * matrix.
const mat3 RGB_TO_LMS = mat3(0.4122214708, 0.5363325363, 0.0514459929,
                             0.2119034982, 0.6806995451, 0.1073969566,
                             0.0883024619, 0.2817188376, 0.6299787005);
const mat3 LMS_TO_LAB = mat3(0.2104542553, 0.7936177850, -0.0040720468,
                             1.9779984951, -2.4285922050, 0.4505937099,
                             0.0259040371, 0.7827717662, -0.8086757660);
const mat3 LAB_TO_LMS = mat3(1.0, 0.3963377774, 0.2158037573,
                             1.0, -0.1055613458, -0.0638541728,
                             1.0, -0.0894841775, -1.2914855480);
const mat3 LMS_TO_RGB = mat3(4.0767416621, -3.3077115913, 0.2309699292,
                             -1.2684380046, 2.6097574011, -0.3413193965,
                             -0.0041960863, -0.7034186147, 1.7076147010);

vec3 toOklab(vec3 rgb) { return pow(max(rgb * RGB_TO_LMS, 0.0), vec3(1.0 / 3.0)) * LMS_TO_LAB; }
vec3 fromOklab(vec3 lab) { vec3 lms = lab * LAB_TO_LMS; return (lms * lms * lms) * LMS_TO_RGB; }
vec3 mixOklab(vec3 a, vec3 b, float t) { return fromOklab(mix(toOklab(a), toOklab(b), t)); }

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec3 picture = texture(uMap, vUv).rgb;
  float l = pow(luminance(picture), 1.0 / 3.0);
  vec3 duotone = mixOklab(uColorA, uColorB, l);
  vec3 mapped = l < 0.5 ? mixOklab(uColorA, uColorC, l * 2.0) : mixOklab(uColorC, uColorB, l * 2.0 - 1.0);
  vec3 toned = uStops > 2.5 ? mapped : duotone;
  fragColor = vec4(mix(toned, picture, smoothstep(0.5, 1.0, uProgress)), 1.0);
}
```

For four stops or more, build the ramp once on the page in OKLab as a 256 by 1 strip and read it with `texelFetch` (Exact pixels, above). `toneMapped: false` keeps the ramp's ends at the page's own hex.

**On a page:** a tech scene's screens shown first in the page's colours (ground to ink, the accent in the middle), turning to full colour as the chapter reaches the product; an ASCII piece may take the page's two tones. Never a photograph, and never a Devault gradient, whose own colours are its point.

### Lens distortion and vignette

**A lens bulge reads the middle of the picture nearer its centre,** so the middle swells toward the viewer. Scale the read by `1 + k r²` and divide by the same factor at the corner, so the corners stay put and no read leaves the picture. A vignette lowers the edges: toward the ground token, not black, so the frame melts into the page.

```glsl
uniform float uAspect;

void main() {
  float k = 0.35 * (1.0 - uProgress);                      // a bulge that flattens as the chapter runs
  vec2 shape = vec2(uAspect, 1.0);
  vec2 c = (vUv - 0.5) * shape;
  float corner = dot(shape * 0.5, shape * 0.5);
  vec2 read = c * (1.0 + k * dot(c, c)) / (1.0 + k * corner);
  vec3 colour = texture(uMap, read / shape + 0.5).rgb;
  float fall = smoothstep(0.45, 0.95, length(vUv - 0.5) * 1.4142);   // 0 centre, 1 corners
  fragColor = vec4(mix(colour, uColorA, fall * 0.35), 1.0);
}
```

**On a page:** a product screen arriving as if under a lens, the bulge flat by the chapter's first step, on tech kinds. The vignette, at 35% toward the ground at most, wherever a scene's frame must melt into the page, the quiet scene included.

### Film grain that does not flicker

**Grain is a fixed field of fine noise added to the picture.** It flickers when seeded afresh each frame (by time or a frame count) and swims when tied to a moving plane's UV. Key it to the frame's pixels in CSS units, never to time: the canvas scrolls with the page, so the grain travels with it as one surface, like a print's.

```glsl
float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

uniform float uGrain;   // 0.04 to 0.08

void main() {
  vec3 colour = texture(uMap, vUv).rgb;
  float g = hash21(floor(gl_FragCoord.xy / uDpr)) - 0.5;      // one grain a CSS px, the same every frame
  float l = sqrt(luminance(colour));
  float mids = 4.0 * l * (1.0 - l);                           // strongest in the mid-tones
  colour += g * uGrain * mids * (1.0 - 0.5 * uProgress);
  fragColor = vec4(max(colour, 0.0), 1.0);
}
```

Grain also breaks up banding, so with it on the material's `dithering` may stay off. A plane moving in depth that should own its grain takes a mipmapped grain tile through its UV instead, which fades as it recedes rather than aliasing.

**On a page:** only inside the page's one effect ([Tells](tells.md): one texture family, 0.08 or less, still): the quiet scene's gradient may carry it. Never over a product's screens, whose interface it would dirty.

### Scanlines and a restrained CRT

**A CRT look is three quiet things:** dark lines between rows, a faint stripe of primaries across the columns, a slight curve of the glass. Each stays small and none moves on its own: no rolling bar, no flicker. Set the line period in whole device pixels, or it beats against the screen's grid into moiré.

```glsl
void main() {
  float on = 1.0 - uProgress;                                 // the display look fades as the chapter runs
  vec2 c = vUv - 0.5;
  vec2 uv = 0.5 + c * (1.0 + 0.06 * on * (dot(c, c) - 0.5)); // corners fixed, the middle a touch nearer
  vec3 colour = texture(uMap, uv).rgb;
  float period = max(2.0, floor(3.0 * uDpr + 0.5));          // about 3 CSS px, in whole device px
  float line = 0.5 + 0.5 * cos(6.2831853 * gl_FragCoord.y / period);
  colour *= 1.0 - 0.14 * line * on;
  int column = int(gl_FragCoord.x) % 3;                        // one primary favoured per device column
  vec3 grille = vec3(column == 0, column == 1, column == 2);
  colour *= mix(vec3(1.0), 0.85 + 0.3 * grille, 0.5 * on);
  fragColor = vec4(colour, 1.0);
}
```

**On a page:** `gaming`, and products about displays or terminals, on their own screens: the look of the old display fades as the chapter reaches the product as it is. Never the quiet scene.

### Glitch, honestly and rarely

**A glitch is a break in the picture:** bands shifted sideways, channels pulled apart. Almost everywhere it is a tell ([Tells](tells.md): blinking and random effects). It is honest only where breaking and being put right is the product's own story (a debugging or monitoring tool, a codec, a security product catching tampering): one burst mid-scrub, keyed to progress in coarse steps so it holds still when the scroll does, ending clean.

```glsl
float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

void main() {
  float burst = smoothstep(0.40, 0.46, uProgress) * (1.0 - smoothstep(0.54, 0.60, uProgress));
  float stepIndex = floor(uProgress * 10.0);                    // two patterns inside the burst, no time
  float band = floor(vUv.y * 14.0);
  float moved = step(0.72, hash21(vec2(band, stepIndex)));      // about a quarter of the bands
  float shiftBy = (hash21(vec2(band + 31.0, stepIndex)) - 0.5) * 0.08 * moved * burst;
  vec2 uv = vec2(fract(vUv.x + shiftBy), vUv.y);
  vec2 dx = dFdx(vUv);
  vec2 dy = dFdy(vUv);
  vec2 pull = vec2(0.004 * burst * moved, 0.0);
  vec3 colour = vec3(textureGrad(uMap, uv + pull, dx, dy).r,
                     textureGrad(uMap, uv, dx, dy).g,
                     textureGrad(uMap, uv - pull, dx, dy).b);
  fragColor = vec4(colour, 1.0);
}
```

| Rule | Value and reason |
|---|---|
| Flashing *(critical)* | Never more than three flashes a second at any scroll speed: two patterns in the burst, `scrub: 1` so even a flick takes about a second to pass them, no inverted or white frames, shifts under a tenth of the frame's width |
| Keyed to progress | The pattern comes from the progress step, so a resting scroll holds one still frame; seeded by time it would keep moving, a loop the page may not have |
| Ends clean | The burst sits inside the scrub, and both ends are the untouched picture |

**On a page:** only on `software` or `gaming` where the story is a fault found and fixed, once, at the step the chapter's copy names. Otherwise not on a page.

### Light sweeps and sheen

**A sweep is a soft band of light crossing the picture,** placed by `uProgress`. Add it in linear light, tinted by the page's lightest token and weighted by the picture's own lightness, so it reads as sheen on the surface rather than a stripe over it. On a curved or folded plane a highlight from the normal (as the rim in [Three.js](threejs.md#shaders-and-tsl)) follows the curve better.

```glsl
uniform vec3 uLight;   // the page's lightest token, linear

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec3 colour = texture(uMap, vUv).rgb;
  vec2 direction = normalize(vec2(1.0, 0.55));
  float along = dot(vUv - 0.5, direction);              // about -0.7 to 0.7 across the frame
  float centre = mix(-1.0, 1.0, uProgress);             // from off one side to off the other
  float d = (along - centre) / 0.12;
  float band = exp(-d * d);
  float surface = 0.35 + 0.65 * sqrt(luminance(colour));
  colour += uLight * band * surface * 0.28;
  fragColor = vec4(colour, 1.0);
}
```

**On a page:** the quiet scene's light passing over it (D8): one sweep across the Devault gradient or ASCII piece over the chapter's length, at 20 to 30% of the lightest token at its peak; on a tech scene, across the product's device frame as it settles. It costs no reads beyond the picture's own.

## Transitions between pictures

`uMap` is the picture the scrub starts on, `uMapB` the one it ends on, `uProgress` the way between. The scrub runs both ways at any speed and may rest anywhere, so a transition is a pure function of the two pictures, the UV and progress.

| Rule | Value and reason |
|---|---|
| Exact ends *(critical)* | At 0 the frame is `uMap` alone, at 1 `uMapB` alone. A threshold, a wipe or a front runs past both ends by its own soft width, or a sliver of the other picture stays on screen at rest |
| No time, no memory | Nothing reads a clock, a frame count or the previous frame: backwards is the same film reversed, and a resting scroll is a still |
| Each picture fitted alone | Each has its own cover scale (`uFitA`, `uFitB`), so two screens of different shapes still meet frame to frame |
| One seam for the change | The swap happens along one edge, front or ring that the eye can follow; an even crossfade with no edge reads as a loading fault |
| Fixed noise | A dissolve's field never moves; seeded afresh it would crawl while the scroll rests |

### Dissolve by a noise threshold, with a lit edge

**Each pixel takes a fixed value from a noise field and changes picture when the threshold passes it.** Regions change in organic patches, and a thin band ahead of the threshold carries light, so the old picture burns away along a lit edge. Run the threshold from a little below the field's lowest value to a little above its highest, and both ends are exact.

Two of a product's screens, swapped as the chapter scrolls:

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uMapB;
  uniform vec2 uFitA;
  uniform vec2 uFitB;
  uniform float uAspect;
  uniform float uProgress;
  uniform vec3 uEdge;
  varying vec2 vUv;

  float hash21(vec2 p) {
    uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
    return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
  }

  float valueNoise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    vec2 s = smoothstep(0.0, 1.0, f);                 // the same curve as f * f * (3 - 2f)
    return mix(mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), s.x),
               mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + 1.0), s.x), s.y);
  }

  void main() {
    vec3 a = texture(uMap, (vUv - 0.5) * uFitA + 0.5).rgb;
    vec3 b = texture(uMapB, (vUv - 0.5) * uFitB + 0.5).rgb;
    vec2 p = vUv * vec2(uAspect, 1.0) * 5.0;
    float field = 0.6 * valueNoise(p) + 0.3 * valueNoise(p * 2.03 + 11.0) + 0.1 * valueNoise(p * 4.1 + 23.0);
    float width = 0.07;                                    // the lit band, in field units
    float cut = mix(-width, 1.0 + width, uProgress);       // past both ends, so 0 and 1 are exact
    float aa = max(fwidth(field), 1e-4);
    float kept = smoothstep(cut - aa, cut + aa, field);    // 1 where the old screen remains
    float glow = (1.0 - smoothstep(cut, cut + width, field)) * kept;
    gl_FragColor = vec4(mix(b, a, kept) + uEdge * glow * 1.4, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/** The dissolve's material and its scrubbed timeline; `draw` renders the page's scene once. */
export function screenDissolve(
  from: THREE.Texture<HTMLImageElement>,
  to: THREE.Texture<HTMLImageElement>,
  edgeToken: string,
  trigger: HTMLElement,
  draw: () => void,
) {
  for (const map of [from, to]) map.colorSpace = THREE.SRGBColorSpace;
  const uniforms = {
    uMap: { value: from },
    uMapB: { value: to },
    uFitA: { value: new THREE.Vector2(1, 1) },
    uFitB: { value: new THREE.Vector2(1, 1) },
    uAspect: { value: 1 },
    uProgress: { value: 0 },
    uEdge: { value: new THREE.Color(edgeToken) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader,
  });

  /** Call from the scene's ResizeObserver with the plane's width over height. */
  const fit = (frame: number) => {
    uniforms.uAspect.value = frame;
    const pairs: [THREE.Texture<HTMLImageElement>, THREE.Vector2][] = [
      [from, uniforms.uFitA.value],
      [to, uniforms.uFitB.value],
    ];
    for (const [map, scale] of pairs) {
      const picture = map.image.width / map.image.height;
      scale.set(Math.min(frame / picture, 1), Math.min(picture / frame, 1));
    }
  };

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger, start: "top 60%", end: "bottom 40%", scrub: 1 },
    onUpdate: draw,
  });
  timeline.to(uniforms.uProgress, { value: 1 });

  return { material, fit, timeline };
}
```

| Rule | Value and reason |
|---|---|
| The field | 3 octaves of value noise at 4 to 6 features across, or a 256 px noise image read once; scaled by the aspect so patches stay round |
| The band | 0.05 to 0.1 of the field: thinner flickers at the threshold, wider looks like fog |
| The light | The accent token, up to 1.4 times in linear light, on the old picture's side so the new arrives clean; gone at both ends |
| Antialiasing | The cut smoothed by `fwidth(field)`: a hard `step` crawls as the scroll creeps |

**On a page:** a tech scene's two screens of the product (before and after, one step of its flow and the next), swapped at a chapter step. Two reads and three noise samples a pixel.

### Wipes and shaped masks

**A wipe is a mask growing across the frame;** wipes differ in the field it grows through: a line along a direction, a circle from a point, a shape from its distance field. Give the edge's softness in CSS pixels: 1 to 2 px reads as a cut, a tenth of the frame as a fade along an edge.

```glsl
uniform vec2 uFitA;
uniform vec2 uFitB;
uniform float uAspect;
uniform vec2 uDirection;    // unit vector the linear wipe travels along
uniform vec2 uOrigin;       // where the radial wipe opens, in UV
uniform sampler2D uShape;   // the mark's distance field: 0.5 on its outline, lower inside (data)
uniform int uKind;          // 0 linear, 1 radial, 2 window, 3 the mark

// Each returns 1 where the new picture shows.
float linearWipe(vec2 uv, float soft) {
  float reach = 0.5 * (abs(uDirection.x) + abs(uDirection.y));
  float along = dot(uv - 0.5, uDirection) / reach * 0.5 + 0.5;   // 0 where it starts, 1 where it ends
  float front = mix(-soft, 1.0 + soft, uProgress);
  return 1.0 - smoothstep(front - soft, front + soft, along);
}

float radialWipe(vec2 uv, float soft) {
  vec2 shape = vec2(uAspect, 1.0);
  float d = length((uv - uOrigin) * shape);
  float farthest = length(max(uOrigin, 1.0 - uOrigin) * shape);
  float front = mix(-soft, farthest + soft, uProgress);
  return 1.0 - smoothstep(front - soft, front + soft, d);
}

float roundedBox(vec2 p, vec2 extent, float radius) {
  vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

// A window opening from the centre: the finished box scaled by progress keeps a true distance.
float windowWipe(vec2 uv, float soft) {
  float t = max(uProgress, 1e-4);
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
  vec2 extent = vec2(uAspect, 1.0) * 0.5 + 2.0 * soft + 0.08;    // a little past the frame
  float d = t * roundedBox(p / t, extent, 0.08);
  return 1.0 - smoothstep(-soft, soft, d);
}

// The customer's mark: its distance field thresholded, opening from its core to past its outline.
float markWipe(vec2 uv) {
  float d = texture(uShape, uv).r;
  float level = mix(-0.02, 1.02, uProgress);
  float aa = max(fwidth(d), 1e-4);
  return 1.0 - smoothstep(level - aa, level + aa, d);
}

void main() {
  vec3 a = texture(uMap, (vUv - 0.5) * uFitA + 0.5).rgb;
  vec3 b = texture(uMapB, (vUv - 0.5) * uFitB + 0.5).rgb;
  float soft = 1.5 * uDpr / uResolution.y;                        // 1.5 CSS px, in frame heights
  float shown = uKind == 0 ? linearWipe(vUv, soft)
              : uKind == 1 ? radialWipe(vUv, soft)
              : uKind == 2 ? windowWipe(vUv, soft)
              : markWipe(vUv);
  fragColor = vec4(mix(a, b, shown), 1.0);
}
```

| Mask | The field it grows through | Reads |
|---|---|---|
| Linear | Position along a direction | 2 |
| Radial | Distance from a point, corrected for the aspect | 2 |
| Window | A rounded box's distance, the box grown by scaling | 2 |
| The mark | The mark's distance field, made at build from its SVG (256 to 512 px, `NoColorSpace`, linear filtering) | 3 |

**On a page:** a linear or window wipe for a tech scene's step from one screen to the next (the window when the product opens a file or a panel); a radial from the control the step's copy names; the customer's own mark once, at the chapter's close, never a stock star or heart.

### A liquid morph between two pictures

**One smooth flow field pushes both pictures, in opposite directions:** the old flows out along it, the new flows in against it, and they cross in the middle. The push is zero at both ends and strongest halfway (`sin(π · progress)`), and the same field bends the blend front, so the change spreads like liquid.

```glsl
uniform vec2 uFitA;
uniform vec2 uFitB;
uniform float uAspect;

float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  vec2 s = smoothstep(0.0, 1.0, f);                 // the same curve as f * f * (3 - 2f)
  return mix(mix(hash21(cell), hash21(cell + vec2(1.0, 0.0)), s.x),
             mix(hash21(cell + vec2(0.0, 1.0)), hash21(cell + 1.0), s.x), s.y);
}

vec2 mirrorUv(vec2 uv) { return 1.0 - abs(1.0 - mod(uv, 2.0)); }

void main() {
  float p = uProgress;
  float middle = sin(3.14159265 * p);                             // 0 at both ends
  vec2 at = vUv * vec2(uAspect, 1.0) * 2.5;
  vec2 flow = vec2(valueNoise(at), valueNoise(at + 41.0)) - 0.5;  // a smooth push for each area
  vec2 uvA = (vUv + flow * 0.22 * middle * p - 0.5) * uFitA + 0.5;          // flows out
  vec2 uvB = (vUv - flow * 0.22 * middle * (1.0 - p) - 0.5) * uFitB + 0.5;  // flows in from the other side
  vec3 a = texture(uMap, mirrorUv(uvA)).rgb;
  vec3 b = texture(uMapB, mirrorUv(uvB)).rgb;
  float blend = smoothstep(0.2, 0.8, p + flow.x * 0.6 * middle);  // a bent front
  fragColor = vec4(mix(a, b, blend), 1.0);
}
```

For a morph that follows the pictures' own shapes, take the flow from each picture's lightness: the difference of two reads a few pixels apart gives a slope, and bright areas lead the change.

**On a page:** a tech scene's change between two states of one screen (a draft becoming a finished design, raw rows becoming a chart), where transformation is the product's idea. Two reads and two noise samples a pixel. Not between unrelated screens, where the melt reads as a fault.

### A pixel-sort reveal

**True pixel sorting orders each run of pixels by brightness,** a sort that needs passes and targets beyond the budget. The look comes in one pass: a front runs down each column, a little ahead of or behind its neighbours; above it the new picture shows, and for a short span below it the front's colour is dragged down through the old picture's bright parts, fading into them as a sorted run does.

```glsl
uniform vec2 uFitA;
uniform vec2 uFitB;

float hash21(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  float column = floor(gl_FragCoord.x / (2.0 * uDpr));            // columns 2 CSS px wide
  float lead = hash21(vec2(column, 5.0)) * 0.25 - 0.125;           // each column ahead or behind
  float span = 0.25;
  float front = mix(-0.45, 1.2, uProgress) + lead;                  // clear of both ends, lead included
  float depth = 1.0 - vUv.y;                                       // 0 at the top
  vec3 a = texture(uMap, (vUv - 0.5) * uFitA + 0.5).rgb;
  vec3 b = texture(uMapB, (vUv - 0.5) * uFitB + 0.5).rgb;
  vec2 frontUv = vec2(vUv.x, 1.0 - clamp(front, 0.0, 1.0));
  vec3 atFront = texture(uMapB, (frontUv - 0.5) * uFitB + 0.5).rgb;
  float into = (depth - front) / span;                             // 0 at the front, 1 at the span's end
  float dragged = step(0.0, into) * step(into, 1.0) * step(0.2, luminance(a));
  vec3 colour = depth < front ? b : a;
  fragColor = vec4(mix(colour, atFront, dragged * (1.0 - into)), 1.0);
}
```

**On a page:** `gaming`, or a product about images or data streams, once, at a chapter step; it reads as a machine at work, so never for a calm product. Three reads a pixel.

### A halftone or dither that resolves

**The picture starts as two tones and earns the rest back.** At 0 it is a two-colour dither in the page's ground and ink; as `uProgress` rises, more levels between the tokens are allowed (mixed in OKLab), and the last stretch crossfades to the clean picture. Levels rise in whole steps, so the picture changes in visible stages, each a still at its scroll position.

```glsl
uniform float uDitherCell;   // CSS px per cell: 1 to 3

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float bayer8(ivec2 cell) {
  int v = 0;
  for (int bit = 0; bit < 3; bit++) {
    int bx = (cell.x >> bit) & 1;
    int by = (cell.y >> bit) & 1;
    v = v * 4 + 2 * (bx ^ by) + by;
  }
  return (float(v) + 0.5) / 64.0;
}

const mat3 RGB_TO_LMS = mat3(0.4122214708, 0.5363325363, 0.0514459929,
                             0.2119034982, 0.6806995451, 0.1073969566,
                             0.0883024619, 0.2817188376, 0.6299787005);
const mat3 LMS_TO_LAB = mat3(0.2104542553, 0.7936177850, -0.0040720468,
                             1.9779984951, -2.4285922050, 0.4505937099,
                             0.0259040371, 0.7827717662, -0.8086757660);
const mat3 LAB_TO_LMS = mat3(1.0, 0.3963377774, 0.2158037573,
                             1.0, -0.1055613458, -0.0638541728,
                             1.0, -0.0894841775, -1.2914855480);
const mat3 LMS_TO_RGB = mat3(4.0767416621, -3.3077115913, 0.2309699292,
                             -1.2684380046, 2.6097574011, -0.3413193965,
                             -0.0041960863, -0.7034186147, 1.7076147010);

vec3 mixOklab(vec3 a, vec3 b, float t) {
  vec3 la = pow(max(a * RGB_TO_LMS, 0.0), vec3(1.0 / 3.0)) * LMS_TO_LAB;
  vec3 lb = pow(max(b * RGB_TO_LMS, 0.0), vec3(1.0 / 3.0)) * LMS_TO_LAB;
  vec3 lms = mix(la, lb, t) * LAB_TO_LMS;
  return (lms * lms * lms) * LMS_TO_RGB;
}

void main() {
  ivec2 cell = ivec2(gl_FragCoord.xy / (uDpr * uDitherCell));
  vec2 centre = (vec2(cell) + 0.5) * uDpr * uDitherCell / uResolution;
  float ya = luminance(uColorA);
  float yb = luminance(uColorB);
  float share = clamp((luminance(texture(uMap, centre).rgb) - ya) / (yb - ya), 0.0, 1.0);
  float steps = floor(mix(1.0, 7.0, smoothstep(0.0, 0.75, uProgress)));   // 1: two tones; 7: eight
  float level = floor(share * steps + bayer8(cell)) / steps;              // ordered, between neighbours
  vec3 toned = mixOklab(uColorA, uColorB, level);
  fragColor = vec4(mix(toned, texture(uMap, vUv).rgb, smoothstep(0.75, 1.0, uProgress)), 1.0);
}
```

A halftone resolves the same way: the dot screen from Halftone at a fixed cell, crossfaded to the clean picture over the last quarter of the scrub.

**On a page:** the quiet scene's resolve (D8): the Devault gradient or ASCII piece arriving as a print in the page's two tones and ending as itself, so the asset is seen as it is by the chapter's last step; on a tech scene, the product's screen resolving the same way. One read and integer arithmetic a pixel.

### How each reads under the scrub

| Transition | Scrubbed backwards | A fast flick | Resting mid-way | Cost a pixel |
|---|---|---|---|---|
| Noise dissolve | The burn runs back, the edge lit the same way | Passes in about a second under `scrub: 1` | A still with a lit seam: a good resting frame | 2 reads, 3 noise |
| Wipes and masks | The exact reverse | Fine at any speed | A clean split frame | 2 to 3 reads |
| Liquid morph | Flows back | Strongest halfway, so a flick shows little of it | A melted frame: place it between two of the chapter's steps so a reader resting on a step sees a whole picture | 2 reads, 2 noise |
| Pixel-sort reveal | The front climbs back up | Fine | Streaks held still | 3 reads |
| Dither or halftone resolve | Levels fall back to two tones | Seven small stages over the chapter, never a flash | One stage of the print | 1 read, integer arithmetic |

## Three dimensions by ray marching

A ray-marched solid has no triangles. The fragment shader holds a function, `map(p)`, that answers one question for any point: how far away is the nearest surface (negative inside it). Each pixel sends a ray out from the camera and walks it forward by that answer until the answer is almost nothing. It draws well what meshes draw badly: parts that melt into one another, edges rounded to any radius, a cut that opens a housing, a form that rebuilds itself as the scroll runs. It costs a loop in every pixel, so on a page it lives inside the scene's frame, never across the page, and these rules hold it to the budget.

| Rule | Value and reason |
|---|---|
| Where | The page's one scene (D6) on a tech kind, as a box around the shape or a quad behind the scene's meshes. Never a full-page canvas, never under text |
| Resolution *(critical)* | Half: half the frame's CSS width and height, a quarter of a sample per CSS pixel; two-thirds where the eye follows an edge ([Cost and performance](#cost-and-performance)). A lit, rounded field looks the same upscaled, and a ratio of 2 costs sixteen times as much |
| Loops *(critical)* | 64 march steps, 16 shadow steps, 5 occlusion samples, 5 noise octaves: each a constant cap that the loop leaves early. A quality setting that raises the caps does not belong on a page |
| Motion | `uProgress` from the chapter's scrubbed timeline, and `uPointer` on a tech hero; the timeline's `onUpdate` draws the frame. No `uTime` |
| Colour | Token uniforms (linear `THREE.Color`), mixed in OKLab; the material ends with the tone-mapping and colour-space chunks ([Three.js](threejs.md#shaders-and-tsl)) |
| Failure | The still, captured from this shader at its telling frame, sits under the canvas and stays the picture when the shader or the context fails ([Failure and fallback](#failure-and-fallback)) |

**Count the cost in calls to `map`.** A pixel that misses pays for its march, up to 64 calls. A pixel that hits pays its march, 4 for the normal, up to 16 for a shadow and 5 for occlusion: up to 89. The module's test frame, 1512 by 800, marched at half resolution is 756 by 400, 0.30 million pixels, so a shape filling it costs at worst about 27 million evaluations of `map` a frame, 1.6 billion a second at 60 frames. Hence `map` stays a handful of shapes and one or two blends, the bound keeps empty pixels out of the loop, and the frame is measured on an integrated GPU before it ships ([Cost and performance](#cost-and-performance)).

### Sphere tracing

The distance `map` returns is a promise: nothing solid lies nearer than that, in any direction. The ray can advance by exactly that much without entering anything. Far from the shape the steps are long; close to it they shrink, and the loop stops once a step is smaller than the pixel can show.

- **The hit threshold grows with distance.** A pixel at distance t covers a patch about `t × pixelAngle` wide, where `pixelAngle = 2 × tan(fov / 2) / bufferHeight`. A fixed threshold demands precision a distant pixel cannot display and spends its steps getting it; `pixelAngle × t`, with a small floor, stops each ray as soon as its own pixel could not tell the difference.
- **A step cap, and what reaching it means.** A ray still going at step 64 is either skimming an edge (its last distance tiny) or lost in a crevice. Count the first as a hit and the second as a miss; the share of steps used, returned with the hit, darkens such edges a little and hides the seam between the two.
- **Over-relaxation** steps by `omega × d`, omega 1.2 to 1.5, and crosses open space in fewer steps. It is safe while each new sphere of free space still overlaps the previous one. When `|d| + lastD` falls short of the stride just taken, the stride overshot: return to where a plain step would have landed and carry on with omega 1. It saves a fifth to a third of the steps where there is open space, and nothing on one shape seen close.
- **Under-relaxation** is its opposite. A field that is no longer an honest distance (twisted, displaced: see Deformations) steps by d times 0.5 to 0.8, or by `d / L` once its bound L is known.
- **Bounding volumes skip empty space.** Before the loop, intersect the ray with a sphere or box that holds the whole shape (Analytic intersections, below). A miss skips the march entirely, which is most of the frame for a shape in the middle of it; a hit starts the march at the entry and ends it at the exit. Inside `map`, an expensive part waits behind its own bound: while p is further from the part's bounding sphere than the nearest distance found so far, the part cannot be the nearest, so it is skipped.

```glsl
uniform float uPixelAngle;            // 2.0 * tan(fov / 2.0) / drawing-buffer height

float dSphere(vec3 p, float radius) { return length(p) - radius; }

float map(vec3 p) {                   // the page's shapes go here
  return dSphere(p, 1.0);
}

// Where a ray enters and leaves a sphere at the origin; y < 0 when it misses.
vec2 throughBound(vec3 ro, vec3 rd, float radius) {
  float along = dot(ro, rd);
  float disc = along * along - dot(ro, ro) + radius * radius;
  if (disc < 0.0) return vec2(-1.0);
  float root = sqrt(disc);
  return vec2(-along - root, -along + root);
}

// x: distance to the hit, or -1.0 for a miss; y: the share of the 64 steps it used.
vec2 march(vec3 ro, vec3 rd) {
  vec2 span = throughBound(ro, rd, 1.5);     // the whole shape fits inside radius 1.5
  if (span.y < 0.0) return vec2(-1.0, 0.0);  // this pixel never marches
  float t = max(span.x, 0.0);
  float omega = 1.3;
  float lastD = 0.0;
  float stride = 0.0;
  float d = 1e3;
  float eps = 1e-4;
  for (int i = 0; i < 64; i++) {
    d = map(ro + rd * t);
    if (omega > 1.0 && abs(d) + lastD < stride) {
      t += lastD - stride;                   // overshot: back to the plain step's landing
      omega = 1.0;
      continue;
    }
    eps = max(uPixelAngle * t, 1e-4);
    if (abs(d) < eps) return vec2(t, float(i) / 64.0);
    lastD = abs(d);
    stride = d * omega;
    t += stride;
    if (t > span.y) return vec2(-1.0, 1.0);
  }
  return vec2(d < 4.0 * eps ? t : -1.0, 1.0); // out of steps: a near miss counts as an edge
}
```

| Setting | Start at | Why |
|---|---|---|
| Steps | 64, expecting 20 to 40 | One shape seen whole is hit in about 30; the cap is for the edges |
| Threshold | `pixelAngle × t`, floor 0.0001 | The pixel's own footprint; finer buys nothing visible |
| Far limit | The bound's exit | Past it there is nothing to find |
| Omega | 1.3 | Above 1.6 it fails often enough to lose what it gains |

**On a page:** a tech kind's scene (`software`, `gaming`, `hardware`), in a box proxy or on a quad behind the meshes, its shapes moved by `uProgress`. Up to 64 `map` calls a pixel, and the bound takes every pixel outside the silhouette off the bill.

### A library of distance functions

Each function takes p in the shape's own frame, centred on the origin. Move a shape by subtracting its centre from p; turn it by applying the inverse rotation to p; scale it by dividing p by s and multiplying the answer by s. An exact function returns the true distance everywhere. A bound never returns more than the true distance, which marching tolerates at the price of a few extra steps and slightly softer shadows.

```glsl
float dSphere(vec3 p, float radius) {
  return length(p) - radius;
}

float dBox(vec3 p, vec3 halfSize) {
  vec3 over = abs(p) - halfSize;                 // how far past each pair of faces
  float outside = length(max(over, 0.0));
  float inside = min(max(over.x, max(over.y, over.z)), 0.0);
  return outside + inside;
}

float dRoundBox(vec3 p, vec3 halfSize, float radius) {
  return dBox(p, halfSize - radius) - radius;    // a smaller box, grown by the radius
}

float dTorus(vec3 p, float ring, float tube) {   // lying in the xz plane
  return length(vec2(length(p.xz) - ring, p.y)) - tube;
}

float dCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 fromA = p - a;
  vec3 axis = b - a;
  float along = clamp(dot(fromA, axis) / dot(axis, axis), 0.0, 1.0);
  return length(fromA - axis * along) - radius;
}

float dCylinder(vec3 p, float radius, float halfHeight) {   // upright, flat ends
  vec2 over = vec2(length(p.xz) - radius, abs(p.y) - halfHeight);
  return length(max(over, 0.0)) + min(max(over.x, over.y), 0.0);
}

// Upright cone with flat ends: radius rLow at y = -halfHeight, rHigh at y = +halfHeight.
float dCone(vec3 p, float halfHeight, float rLow, float rHigh) {
  vec2 prof = vec2(length(p.xz), p.y);                       // into the profile's half-plane
  float capRadius = prof.y < 0.0 ? rLow : rHigh;
  vec2 toCap = vec2(prof.x - min(prof.x, capRadius), abs(prof.y) - halfHeight);
  vec2 corner = vec2(rLow, -halfHeight);
  vec2 slope = vec2(rHigh - rLow, 2.0 * halfHeight);
  vec2 toSide = prof - corner - slope * clamp(dot(prof - corner, slope) / dot(slope, slope), 0.0, 1.0);
  bool within = toSide.x < 0.0 && toCap.y < 0.0;           // inside the side and between the caps
  float dist = sqrt(min(dot(toCap, toCap), dot(toSide, toSide)));
  return within ? -dist : dist;
}

float dPlane(vec3 p, vec3 normal, float offset) {           // normal of unit length
  return dot(p, normal) + offset;
}

float dOctahedron(vec3 p, float size) {                     // a bound, exact along its face normals
  return (abs(p.x) + abs(p.y) + abs(p.z) - size) * 0.57735027;
}
```

| Shape | Parameters | Exact | Relative cost |
|---|---|---|---|
| Sphere | Radius | Yes | 1: one length |
| Box, rounded box | Half size; corner radius | Yes | 2 |
| Torus | Ring and tube radii | Yes | 2: two lengths |
| Capsule | Two ends, radius | Yes | 2: a projection onto the segment |
| Cylinder | Radius, half height | Yes | 2 |
| Capped cone | Half height, two radii | Yes | 4: two candidates and a root |
| Plane | Unit normal, offset | Yes | Under 1: one dot product |
| Octahedron | Size | A bound | Under 1 |

**On a page:** the product's structure drawn as distance shapes on a tech kind: a device's housing as a rounded box with its ports cut by cylinders, a pipeline's stages as capsules end to end, a platform's layers as thin rounded slabs that part as the chapter scrolls. Each shape adds its cost to every step of every pixel, so three to six of them is a page's range.

### Joining shapes: booleans and smooth blends

`min` joins two fields, `max` keeps only what lies inside both, and `max(a, -b)` carves b out of a. A smooth blend replaces the crease where two shapes meet with a fillet whose width k is in scene units. The version below (the same polynomial as in [Smooth unions](#smooth-unions), in 3D) also returns how much of a point belongs to the first shape, which is the weight for blending their materials.

```glsl
float unite(float first, float second) { return min(first, second); }
float overlap(float first, float second) { return max(first, second); }   // intersection
float carve(float body, float cutter) { return max(body, -cutter); }      // body, cutter removed

// Smooth union: x the distance, y the share of a (1 deep in a, 0 deep in b, 0.5 at the seam).
vec2 blendJoin(float a, float b, float k) {
  float shareA = clamp((b - a) / (2.0 * k) + 0.5, 0.0, 1.0);
  return vec2(mix(b, a, shareA) - k * shareA * (1.0 - shareA), shareA);
}

float blendOverlap(float a, float b, float k) { return -blendJoin(-a, -b, k).x; }
float blendCarve(float a, float b, float k) { return -blendJoin(-a, b, k).x; }
```

- **The fillet swells by k / 4** at the seam, outward for a join, so a blend of k = 0.3 needs 0.075 more room inside the bound.
- **Materials blend once, at the hit.** March with a `map` that returns distance alone; at the hit, call the version that returns the shares and mix the token colours by them in OKLab. Carrying colour through 64 steps pays for mixes nobody sees.
- **After a boolean the field is a bound.** A join of exact shapes stays exact outside them; an overlap or a carve, and any smooth blend near its seam, underestimates. Marching copes, so nothing needs correcting.

**On a page:** the blend is often the scrubbed idea itself. A timeline tweens k, or the gap between parts, through `uProgress`, so separate pieces of a tech product join as the chapter scrolls (three tools becoming one, a part seating in its housing), and a carve opens a cutaway onto what is inside. An operator costs a few instructions; the shapes it joins are the cost.

### Repetition and folds

Repetition folds space so that every cell holds the same small piece of it: one copy drawn, many seen, at the price of one. The 2D forms are in [Repeating shapes](#repeating-shapes); in 3D they gain a third axis and nothing else.

```glsl
// Infinite: a copy centred in every cell.
vec3 repeatAll(vec3 p, vec3 cell) { return p - cell * round(p / cell); }

// Limited: copies only in the cells from -count to +count on each axis.
vec3 repeatSome(vec3 p, vec3 cell, vec3 count) {
  return p - cell * clamp(round(p / cell), -count, count);
}

// Mirrored: each cell is its neighbour's reflection, so a copy meets itself at the walls.
vec3 repeatMirrored(vec3 p, vec3 cell) {
  vec3 index = round(p / cell);
  return (p - cell * index) * (1.0 - 2.0 * mod(index, 2.0));
}

// Around the y axis: n copies, by folding the angle into one sector.
vec3 repeatAround(vec3 p, float n) {
  float sector = 6.2831853 / n;
  float angle = atan(p.z, p.x);
  angle -= sector * round(angle / sector);
  return vec3(length(p.xz) * vec2(cos(angle), sin(angle)), p.y).xzy;
}

// A fold: mirror across the plane through the origin with this unit normal. Draw one side, see both.
vec3 foldAcross(vec3 p, vec3 normal) { return p - 2.0 * min(dot(p, normal), 0.0) * normal; }
```

`abs(p)` is the simplest fold of all: one octant drawn, eight seen.

- **A copy must fit its cell** *(critical)*. A cell's field knows only its own copy. A shape wider than half the cell, or pushed off centre by a per-cell offset, is sliced by the cell wall and the march steps into its neighbour, which shows as missing slivers. Keep a margin, or also evaluate the neighbouring cell on the side the point is nearer and take the minimum: two `map` calls instead of one.
- **Each copy's variety comes from its cell's index.** A hash of `round(p / cell)` picks a height, a share of the accent or a delay against `uProgress`, within the margin.
- **Limited repetition suits a page.** An infinite field runs to the horizon and is clipped there by the far limit; a limited one draws the count the content names (twelve integrations, four regions) and nothing more.
- **No strobing.** Copies sliding past the camera under scroll flash when more than about three high-contrast cells a second cross one point; keep the scrubbed travel to a few cells per screen of scroll.

**On a page:** a data or infrastructure product's grid of nodes (limited, a cell lit for each real item the brief names), a part's symmetry (folds), a connector's or a turbine's radial copies (around an axis), all moved by `uProgress` on a tech kind. A fold costs one or two instructions; repetition costs the one copy, and a second when neighbours are checked.

### Deformations and the bound

A deformation moves p before the shape reads it. The surface lands where intended, but the field stops being a distance: where the deformation stretches space, a step of d can cross the surface. Divide d by the deformation's Lipschitz bound L (the most the field can change over one unit of distance), or under-relax when L is unknown ([Keeping distances honest](#keeping-distances-honest) has the 2D case) *(critical)*: an uncorrected stretch shows as holes and torn edges that flicker as `uProgress` moves.

```glsl
mat2 turn(float angle) { vec2 cs = vec2(cos(angle), sin(angle)); return mat2(cs.x, cs.y, -cs.y, cs.x); }

float dBox(vec3 p, vec3 halfSize) {
  vec3 over = abs(p) - halfSize;
  return length(max(over, 0.0)) + min(max(over.x, max(over.y, over.z)), 0.0);
}

// Twist about y: each height turned by rate * y radians.
vec3 twistY(vec3 p, float rate) { p.xz = turn(rate * p.y) * p.xz; return p; }

// Bend in the xy plane: the further along x, the more it turns.
vec3 bendX(vec3 p, float rate) { p.xy = turn(rate * p.x) * p.xy; return p; }

// A bar twisted by rate, its distance divided by how far the twist stretches space.
float twistedBar(vec3 p, float rate) {
  vec3 halfSize = vec3(0.35, 1.2, 0.35);
  float reach = length(halfSize.xz);            // the furthest the bar gets from the axis
  return dBox(twistY(p, rate), halfSize) / sqrt(1.0 + rate * rate * reach * reach);
}

// Displacement: ripples on a sphere; the ripple's steepest slope joins the bound.
float rippledSphere(vec3 p, float amplitude, float frequency) {
  float ripple = amplitude * sin(frequency * p.x) * sin(frequency * p.y) * sin(frequency * p.z);
  return (length(p) - 1.0 + ripple) / (1.0 + amplitude * frequency * 1.732);
}
```

| Deformation | Bound L | Note |
|---|---|---|
| Move, turn | 1 | Exact |
| Uniform scale by s | 1, once the result is multiplied by s | `dShape(p / s) * s` |
| Uneven scale | Largest scale over smallest | Multiply by the smallest scale instead; the result is a bound |
| Twist or bend, rate k, reach r | √(1 + k²r²) | A half turn over a bar 2.4 units tall is k ≈ 1.3 |
| Displacement, amplitude A, frequency f | 1 + √3·A·f for a product of three sines; for noise, A times its steepest slope | Keep A·f under 0.5 |

**On a page:** the deformation is often the motion itself: a bar of the product's mark twisting half a turn across the chapter, a panel bending away as the next arrives, ripples settling flat as the section centres, each tweened by `uProgress` on a tech kind. The correction shortens every step, so a field with L = 2 needs up to twice the steps for the same shape; with the cap at 64, keep L under 1.5.

### Normals

The normal at the hit is the direction in which the field rises fastest, estimated by sampling `map` around the point. The offset h follows the pixel, about half of `pixelAngle × t`: much smaller and float precision speckles the light; much larger and edges round off, which far away acts as a free blur against aliasing.

```glsl
uniform int uZero;                    // always 0, set from JavaScript; the compiler cannot know that

float map(vec3 p) { return length(p) - 1.0; }

// Central differences: six samples, the most accurate of the cheap estimates.
vec3 normalSix(vec3 p, float h) {
  vec3 dx = vec3(h, 0.0, 0.0);
  vec3 dy = vec3(0.0, h, 0.0);
  vec3 dz = vec3(0.0, 0.0, h);
  vec3 rise = vec3(map(p + dx) - map(p - dx), map(p + dy) - map(p - dy), map(p + dz) - map(p - dz));
  return normalize(rise);
}

// Tetrahedron: four samples at the corners of a tetrahedron, as good in practice.
// Counted from uZero the loop stays a loop, so map is compiled into it once, not four times.
vec3 normalFour(vec3 p, float h) {
  const vec3 corner[4] = vec3[4] (vec3(1, -1, -1), vec3(-1, -1, 1), vec3(-1, 1, -1), vec3(1, 1, 1));
  vec3 sum = vec3(0.0);
  for (int i = uZero; i < 4; i++) sum += corner[i] * map(p + corner[i] * h);
  return normalize(sum);
}
```

| Method | `map` calls | Use |
|---|---|---|
| Forward differences | 3, reusing the hit's own distance | The cheapest; shifts the shading by half an offset |
| Central differences | 6 | Where a sharp reflection shows every error |
| Tetrahedron | 4 | The default |

**On a page:** the tetrahedron in its loop, once for each hit pixel of a tech kind's scene: four calls against a march of 20 to 64, and the loop keeps the Windows shader compiler from pasting `map` in four times (the source-size rule in [Scroll and 3D](scroll-3d.md#shaders)).

### Exact where it is cheaper: analytic intersections

Some surfaces have a closed-form hit: solve for t once instead of stepping. A sphere, a plane and a box take a few instructions each, which makes them the bound before a march, the floor that catches a shadow and the box a proxy starts from.

```glsl
// Nearest hit on a sphere at centre c, or -1.0.
float hitSphere(vec3 ro, vec3 rd, vec3 c, float radius) {
  vec3 rel = ro - c;
  float along = dot(rel, rd);
  float disc = along * along - dot(rel, rel) + radius * radius;
  if (disc < 0.0) return -1.0;
  float tIn = -along - sqrt(disc);
  float tOut = -along + sqrt(disc);
  return tIn > 0.0 ? tIn : (tOut > 0.0 ? tOut : -1.0);  // from inside, the far wall
}

// The plane dot(p, normal) + offset = 0; -1.0 when parallel or behind.
float hitPlane(vec3 ro, vec3 rd, vec3 normal, float offset) {
  float facing = dot(rd, normal);
  if (abs(facing) < 1e-5) return -1.0;
  float t = -(dot(ro, normal) + offset) / facing;
  return t > 0.0 ? t : -1.0;
}

// A box at the origin, by slabs: entry and exit distances (a miss when x > y or y < 0)
// and the face normal at the entry. A ray exactly parallel to a face divides by zero:
// GPUs give infinity and the test holds, unless the ray also starts on that face's plane.
vec2 hitBox(vec3 ro, vec3 rd, vec3 halfSize, out vec3 faceNormal) {
  vec3 inv = 1.0 / rd;
  vec3 lo = (-halfSize - ro) * inv;
  vec3 hi = (halfSize - ro) * inv;
  vec3 enter3 = min(lo, hi);
  vec3 leave3 = max(lo, hi);
  float enter = max(max(enter3.x, enter3.y), enter3.z);
  float leave = min(min(leave3.x, leave3.y), leave3.z);
  faceNormal = -sign(rd) * step(enter3.yzx, enter3) * step(enter3.zxy, enter3);
  return vec2(enter, leave);
}
```

A rounded box or a capsule has a closed form too, a quartic and a pair of quadratics with their special cases, long enough that box-then-march is shorter code at a similar cost: the slab test finds where the ray enters and leaves the bounding box, and 8 to 16 steps inside that span reach the rounded surface.

| Shape | Cost | Use |
|---|---|---|
| Sphere | A dot product and a root | The bound before a march; a sphere that needs no blend |
| Plane | A dot product and a division | The floor, and the shadow it catches |
| Box | Six products folded to two | The bound of a long shape; the entry of a box proxy |
| Rounded box, capsule | Closed forms exist, long | Their box by slabs, then 8 to 16 march steps inside |

**On a page:** always the bound in front of a march (it takes every pixel outside the silhouette off the bill), and the floor plane under a tech kind's shape that catches its shadow. A scene made only of spheres, planes and boxes needs no march at all, and can run at full resolution.

### Inside a three.js scene

The march runs in the fragment shader of a mesh in the page's one scene, so the scene's camera, its GSAP timeline and its other meshes all apply. Two kinds of mesh can carry it.

| Carrier | How | Suits | Cost |
|---|---|---|---|
| Box proxy | A `BoxGeometry` just larger than the shape; each fragment rebuilds its ray in the box's own space and marches from where the ray enters the box | One object among the scene's meshes, moved and turned by GSAP like any other, culled when off screen | Only the box's pixels march |
| Full-frame quad | A 2 by 2 plane written straight to clip space, culling off; each fragment rebuilds its ray in world space | A field that fills the frame behind the meshes | Every pixel of the frame marches |

**The ray comes from the camera's matrices.** A quad that is the whole picture may aim its own camera ([A camera ray](#a-camera-ray)); beside meshes, the ray must come from three's camera so the two agree. three gives a `ShaderMaterial`'s fragment stage only `viewMatrix` and `cameraPosition`, so the material carries the rest as uniforms, refreshed in the mesh's `onBeforeRender` (called once a draw, after the world matrices are current): projection times view times model, and its inverse. The fragment turns `gl_FragCoord` into a point on the near plane and one on the far plane, and the ray runs between them. On a quad, leave the model matrix out and the ray is in world space.

**Depth, only when meshes cross the shape.** The box writes the depth of its own faces, which is wrong wherever the surface lies deeper inside. Writing `gl_FragDepth` from the hit, projected by the same matrix, lets another mesh pass through the shape correctly. It has a price: once a shader writes depth, the GPU can no longer throw away hidden fragments before running it, so every covered pixel marches even behind something nearer, and some GPUs lose their coarse depth test for the rest of the draw. On a small box the price is small; on a full-frame quad it is the whole frame. Leave those two lines out when nothing enters the box, and leave `logarithmicDepthBuffer` and `reversedDepthBuffer` off on a page that writes depth, since both change the formula.

The worked example draws a `software` product's three stages as rounded blocks that join into one as its chapter scrolls.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stagesFragment = /* glsl */ `
  uniform float uProgress;              // 0: three stages apart; 1: joined into one
  uniform vec3 uColorA;                 // token: the stages' body (linear)
  uniform vec3 uColorB;                 // token: the accent the middle stage carries
  uniform vec3 uGround;                 // token: the page's ground
  uniform vec2 uResolution;             // drawing-buffer size, in pixels
  uniform float uPixelAngle;
  uniform mat4 uLocalToClip;            // projection * view * model
  uniform mat4 uClipToLocal;            // its inverse
  uniform vec3 uKey;                    // light directions, already in the box's space
  uniform vec3 uRim;
  uniform int uZero;                    // always 0

  vec3 toLab(vec3 c) {
    vec3 lms = mat3(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;
    return mat3(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087)
      * pow(max(lms, 0.0), vec3(1.0 / 3.0));
  }
  vec3 fromLab(vec3 lab) {
    vec3 lms = mat3(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * lab;
    return mat3(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076)
      * (lms * lms * lms);
  }

  float dRoundBox(vec3 p, vec3 halfSize, float radius) {
    vec3 over = abs(p) - halfSize + radius;
    return length(max(over, 0.0)) + min(max(over.x, max(over.y, over.z)), 0.0) - radius;
  }

  vec2 blendJoin(float a, float b, float k) {
    float shareA = clamp((b - a) / (2.0 * k) + 0.5, 0.0, 1.0);
    return vec2(mix(b, a, shareA) - k * shareA * (1.0 - shareA), shareA);
  }

  // x: distance; y: how much of this point belongs to the middle stage.
  vec2 stages(vec3 p) {
    float gap = mix(0.95, 0.58, uProgress);         // the outer stages close in
    float k = mix(0.02, 0.3, uProgress);            // and the joins widen
    vec3 size = vec3(0.28, 0.4, 0.4);
    vec2 two = blendJoin(dRoundBox(p, size, 0.08), dRoundBox(p + vec3(gap, 0.0, 0.0), size, 0.08), k);
    vec2 whole = blendJoin(two.x, dRoundBox(p - vec3(gap, 0.0, 0.0), size, 0.08), k);
    return vec2(whole.x, two.y * whole.y);
  }

  vec3 normalAt(vec3 p, float h) {
    const vec3 corner[4] = vec3[4] (vec3(1, -1, -1), vec3(-1, -1, 1), vec3(-1, 1, -1), vec3(1, 1, 1));
    vec3 sum = vec3(0.0);
    for (int i = uZero; i < 4; i++) sum += corner[i] * stages(p + corner[i] * h).x;
    return normalize(sum);
  }

  void main() {
    // This pixel's ray, from its points on the near and far planes, in the box's space.
    vec2 ndc = gl_FragCoord.xy / uResolution * 2.0 - 1.0;
    vec4 nearPoint = uClipToLocal * vec4(ndc, -1.0, 1.0);
    vec4 farPoint = uClipToLocal * vec4(ndc, 1.0, 1.0);
    vec3 ro = nearPoint.xyz / nearPoint.w;
    vec3 rd = normalize(farPoint.xyz / farPoint.w - ro);

    // The analytic bound is the box itself, by slabs: BoxGeometry(2.8, 1, 1) has these half sizes.
    vec3 inv = 1.0 / rd;
    vec3 lo = (vec3(-1.4, -0.5, -0.5) - ro) * inv;
    vec3 hi = (vec3(1.4, 0.5, 0.5) - ro) * inv;
    vec3 enter3 = min(lo, hi);
    vec3 leave3 = max(lo, hi);
    float t = max(max(max(enter3.x, enter3.y), enter3.z), 0.0);
    float leave = min(min(leave3.x, leave3.y), leave3.z);

    bool hit = false;
    for (int n = 0; n < 64; n++) {
      float d = stages(ro + rd * t).x;
      if (d < uPixelAngle * t) { hit = true; break; }
      t += d;
      if (t > leave) break;
    }
    if (!hit) discard;

    vec3 p = ro + rd * t;
    vec3 n = normalAt(p, 0.5 * uPixelAngle * t + 1e-4);
    vec3 v = -rd;
    float middle = smoothstep(0.5, 1.0, stages(p).y);
    vec3 base = fromLab(mix(toLab(uColorA), toLab(uColorB), middle));   // tokens mixed in OKLab

    float key = max(dot(n, uKey), 0.0);
    float gloss = pow(max(dot(n, normalize(uKey + v)), 0.0), 48.0) * 0.5;
    float edge = pow(1.0 - max(dot(n, v), 0.0), 3.0) * max(dot(n, uRim), 0.0);
    vec3 ambient = mix(uGround, mix(uGround, base, 0.5), 0.5 + 0.5 * n.y);
    gl_FragColor = vec4(base * key + gloss + uColorB * edge * 0.5 + ambient, 1.0);

    vec4 clip = uLocalToClip * vec4(p, 1.0);        // only while other meshes pass through the box
    gl_FragDepth = 0.5 + 0.5 * clip.z / clip.w;

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

const KEY = new THREE.Vector3(-0.55, 0.62, 0.56).normalize();   // studio key: above, left, in front
const RIM = new THREE.Vector3(0.25, 0.42, -0.87).normalize();   // behind and above

/** The product's three stages as rounded blocks that join into one as the chapter scrolls. */
export function stagesJoining(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  chapter: HTMLElement,
  tokens: { body: string; accent: string; ground: string },
) {
  const uniforms = {
    uProgress: { value: 0 },
    uColorA: { value: new THREE.Color(tokens.body) },        // hex or rgb(); stored linear
    uColorB: { value: new THREE.Color(tokens.accent) },
    uGround: { value: new THREE.Color(tokens.ground) },
    uResolution: { value: new THREE.Vector2() },
    uPixelAngle: { value: 0.001 },
    uLocalToClip: { value: new THREE.Matrix4() },
    uClipToLocal: { value: new THREE.Matrix4() },
    uKey: { value: new THREE.Vector3() },
    uRim: { value: new THREE.Vector3() },
    uZero: { value: 0 },
  };
  const proxy = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 1, 1),                         // just larger than the joined shape
    new THREE.ShaderMaterial({ uniforms, fragmentShader: stagesFragment }), // three's default vertex shader
  );
  const toLocal = new THREE.Matrix4();
  proxy.onBeforeRender = (_renderer, _scene, viewer) => {
    uniforms.uLocalToClip.value
      .multiplyMatrices(viewer.projectionMatrix, viewer.matrixWorldInverse)
      .multiply(proxy.matrixWorld);
    uniforms.uClipToLocal.value.copy(uniforms.uLocalToClip.value).invert();
    toLocal.copy(proxy.matrixWorld).invert();
    uniforms.uKey.value.copy(KEY).transformDirection(toLocal);  // the lights stay put as the box turns
    uniforms.uRim.value.copy(RIM).transformDirection(toLocal);
  };
  scene.add(proxy);

  const resize = () => {
    renderer.getDrawingBufferSize(uniforms.uResolution.value);
    const height = uniforms.uResolution.value.y;
    uniforms.uPixelAngle.value = (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) / height;
  };
  resize();

  const draw = () => renderer.render(scene, camera);
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: chapter, start: "top top", end: "bottom bottom", scrub: 1 },
    onUpdate: draw,
  });
  timeline
    .to(uniforms.uProgress, { value: 1, ease: "none" }, 0)
    .to(proxy.rotation, { x: 0.18, y: -0.5, ease: "none" }, 0);

  return {
    draw,
    resize,                                   // after renderer.setSize, from the ResizeObserver
    dispose() {
      timeline.scrollTrigger?.kill();
      timeline.kill();
      scene.remove(proxy);
      proxy.geometry.dispose();
      proxy.material.dispose();
    },
  };
}
```

Built inside the page's `gsap.matchMedia()` block, like every scene ([Three.js](threejs.md#the-pages-scene)); the OKLab pair is the one in [OKLab and OKLCh](#oklab-and-oklch), and [The product's layers, ray-marched](#the-products-layers-ray-marched) is a complete page piece on a quad. The camera stays outside the box: front faces vanish once it enters, so a scene whose camera flies into the shape sets `side: THREE.BackSide`, and the ray (rebuilt from the pixel, not the face) still starts at the near plane.

On a quad the material is the same apart from three things: a vertex shader that writes clip space directly, matrices of projection times view alone (no model), and culling off. Its bound is then a box or sphere around the field in world space.

```ts
import * as THREE from "three";

/** A field filling the frame behind the meshes: the fragment shader rebuilds its ray in world space. */
export function fieldQuad(
  fragmentShader: string,
  uniforms: { uLocalToClip: { value: THREE.Matrix4 }; uClipToLocal: { value: THREE.Matrix4 } } & Record<string, { value: unknown }>,
) {
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      fragmentShader,
      vertexShader: /* glsl */ `void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      depthWrite: false,                      // true, with gl_FragDepth, only if meshes cross the field
    }),
  );
  quad.frustumCulled = false;                 // its corners are already in clip space
  quad.renderOrder = -1;                      // drawn first, behind the meshes
  quad.onBeforeRender = (_renderer, _scene, viewer) => {
    uniforms.uLocalToClip.value.multiplyMatrices(viewer.projectionMatrix, viewer.matrixWorldInverse);
    uniforms.uClipToLocal.value.copy(uniforms.uLocalToClip.value).invert();
  };
  return quad;
}
```

**On a page:** the box proxy is the default carrier on a tech kind: the shape is an object of the scene, posed by the same timeline that tweens `uProgress` and drawn only from `onUpdate`. The quad is for a field behind the scene, such as a ground of repeated parts. Writing depth costs no instructions, only the lost early rejection; leave it out when nothing crosses the shape.

### Half resolution

Half resolution is the module's own measure: half the frame's CSS width and height, a quarter of a sample per CSS pixel whatever the screen's ratio ([Cost and performance](#cost-and-performance)). A march reaches it one of two ways.

- **The canvas at half,** when the marched shape is the whole scene: `renderer.setPixelRatio(0.5)` and CSS stretches the canvas to its frame. The upscale softens the silhouette over about two CSS pixels, which a lit, rounded form hides; an edge the eye follows takes two-thirds (a ratio of 0.67). `uResolution` and `uPixelAngle` come from the smaller drawing buffer, so the march's threshold follows.
- **The one extra target,** when crisp meshes share the frame: `scaledEffect` in [Cost and performance](#cost-and-performance) at a scale of 0.5, with two changes for a march. `uPixelAngle` is worked out from the target's height, as `uResolution` is from its size. And the result goes behind the scene's meshes, not over them: put its presenting quad in the scene itself with `renderOrder = -1`, `depthTest: false` and culling off, so one render of the scene lays it down first.
- **Colour survives the trip.** Drawn into a target, the march's own two chunks leave its colour linear (three tone-maps only what reaches the canvas), and the presenting quad, ending with the same two chunks, encodes it once.
- **Edges against the meshes stay soft,** since the target carries no depth: keep the field behind or beside the meshes, never threaded through them.

**On a page:** every march on a tech kind runs at half resolution, by the canvas ratio when the field is the scene and by the one target when crisp meshes share the frame. Either cuts the march's bill to a sixteenth of the full ratio's on a 2x screen; the target adds one full-frame pass of a single texture read.

## Light on a distance field

A field hands lighting everything it needs: the hit point, the normal from four samples, and the field itself, which can be asked how open the space around the point is. Every function below takes unit vectors in one space (the box's or the world's): `n` the normal, `l` towards the light, `v` towards the camera.

| Technique | What it draws | Cost | On a page |
|---|---|---|---|
| Lambert, wrap, half-Lambert | The form | One dot product | Every scene: the base of the rig |
| Blinn-Phong | A highlight | About 10 instructions | Plastic, paint, coated metal |
| Cook-Torrance | A physical material | About 40 instructions a light | Hardware whose finish is the subject |
| Toon bands, rim | A drawn look; the silhouette | A few instructions | Toon on drawn directions; rim on every dark page |
| Soft shadow | Contact and depth | Up to 16 `map` calls | The key light only |
| Occlusion | Creases and contact | 5 `map` calls | Ambient and fill only |
| Hemisphere | Fill from above and below | One mix | Every rig |
| Distance and height fog | The edge of the world | One or two exponentials | Every quad whose rays reach the far limit |

### Diffuse: Lambert, wrap and half-Lambert

```glsl
// Lambert: brightness by the cosine between normal and light; black past the terminator.
float lambert(vec3 n, vec3 l) { return max(dot(n, l), 0.0); }

// Wrap: light reaches past the terminator by `wrap` (0 to 1), the look of a soft material.
float wrapDiffuse(vec3 n, vec3 l, float wrap) { return max((dot(n, l) + wrap) / (1.0 + wrap), 0.0); }

// Half-Lambert: the cosine remapped to 0..1 and squared; the dark side keeps its modelling.
float halfLambert(vec3 n, vec3 l) { float h = 0.5 + 0.5 * dot(n, l); return h * h; }
```

**On a page:** Lambert for the key light of every rig; half-Lambert on a dark page, where the shadow side would sink into the ground and take the silhouette with it; wrap for a quiet, soft form (a fold of the page's gradient given thickness). One dot product each, nothing marched.

### Blinn-Phong

```glsl
// Blinn-Phong: the half vector against the normal. Gloss 16 is broad, 256 a pinpoint;
// the factor keeps the highlight's energy roughly constant as it narrows.
float blinnPhong(vec3 n, vec3 l, vec3 v, float gloss) {
  vec3 h = normalize(l + v);
  return pow(max(dot(n, h), 0.0), gloss) * (gloss + 8.0) / 25.132741;
}
```

**On a page:** the cheapest highlight that reads as a material (plastic, paint, a coated part) on a tech kind's shape, where the form rather than the finish is the point; about ten instructions, on the key light only.

### Cook-Torrance, compact

GGX gives the share of microfacets that face the half vector; Schlick's Fresnel lifts reflectance towards white at grazing angles; Smith's term removes the light the facets hide from each other. The base colour is a token, already linear in its `THREE.Color` uniform.

```glsl
const float PI = 3.14159265;

float ggx(float nh, float rough) {                 // rough 0.05 (polished) to 1 (chalk)
  float a2 = rough * rough * rough * rough;        // alpha is rough squared
  float den = 1.0 + nh * nh * (a2 - 1.0);
  return a2 / (PI * den * den);
}

// Smith, height-correlated, with the 1 / (4 nl nv) of the BRDF already folded in.
float smithVisibility(float nl, float nv, float rough) {
  float a2 = rough * rough * rough * rough;
  float viewSide = nl * sqrt(a2 + nv * nv * (1.0 - a2));
  float lightSide = nv * sqrt(a2 + nl * nl * (1.0 - a2));
  float both = max(viewSide + lightSide, 1e-5);
  return 0.5 / both;
}

// Schlick: from f0 head-on to white at a grazing angle, by the fifth power.
vec3 schlick(float cosine, vec3 f0) {
  float m = 1.0 - cosine;
  return mix(f0, vec3(1.0), m * m * m * m * m);
}

// One light. base: a token colour; metal 0 or 1; radiance: the light's colour times its strength.
vec3 cookTorrance(vec3 n, vec3 l, vec3 v, vec3 base, float metal, float rough, vec3 radiance) {
  vec3 h = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-4);
  float nh = max(dot(n, h), 0.0);
  float vh = max(dot(v, h), 0.0);
  vec3 f0 = mix(vec3(0.04), base, metal);         // 4% for anything that is not metal
  vec3 fresnel = schlick(vh, f0);
  vec3 specular = fresnel * ggx(nh, rough) * smithVisibility(nl, nv, rough);
  vec3 diffuse = (1.0 - fresnel) * (1.0 - metal) * base / PI;
  return (diffuse + specular) * radiance * nl;
}
```

- **Strength.** With the diffuse divided by π, a light of radiance π gives a white surface its full brightness; start the key near 3.
- **A metal needs something to reflect.** It returns no diffuse light, so under one lamp it is black apart from the highlight. Give it the hemisphere term along the reflected ray (below), tinted by its base.

**On a page:** `hardware` whose finish is the subject (anodised aluminium, matte polymer, brushed steel), on the key light only, with the other lights through cheaper terms; about 40 instructions a light for each hit pixel.

### Toon bands and rim light

```glsl
// Toon: the diffuse term cut into flat bands, each step softened over a pixel so it does not crawl.
float toonBands(float diffuse, float bands) {
  float x = diffuse * bands;
  float soft = fwidth(x);
  return (floor(x) + smoothstep(1.0 - soft, 1.0, fract(x))) / bands;
}

// Rim: light along the silhouette, where the surface turns away from the camera; 3 is a thin line.
float rimLight(vec3 n, vec3 v, float tightness) {
  return pow(1.0 - max(dot(n, v), 0.0), tightness);
}
```

**On a page:** toon on a direction that is drawn rather than photographed (a `gaming` kind's key art in depth, a product shown as a diagram), three bands, the darkest the page's ground lifted a step. Rim on every dark page, in the accent token at a quarter strength or less, since the silhouette is what parts the shape from the ground. A few instructions each.

### Shadows by marching

A shadow ray leaves the hit towards the light and asks the field whether anything is in the way. Starting a little off the surface (0.02 units, or along the normal) keeps the surface from shadowing itself. The soft version remembers the nearest miss, measured against the distance travelled: a ray that grazes an edge after a long run is in the penumbra.

```glsl
float map(vec3 p) {                               // a sphere resting on a floor
  return min(length(p - vec3(0, 1, 0)) - 1.0, p.y);
}

// Hard: anything between the point and the light? Up to 16 map calls.
float hardShadow(vec3 p, vec3 l, float reach) {
  float travelled = 0.02;
  for (int s = 0; s < 16; s++) {
    float d = map(p + l * travelled);
    if (d < 0.001) return 0.0;
    travelled += d;
    if (travelled > reach) break;
  }
  return 1.0;
}

// Soft: hardness 4 is a wide penumbra, 32 nearly hard. Up to 16 map calls.
float softShadow(vec3 p, vec3 l, float reach, float hardness) {
  float travelled = 0.02;
  float lit = 1.0;
  for (int s = 0; s < 16; s++) {
    float d = map(p + l * travelled);
    lit = min(lit, hardness * d / travelled);
    if (lit < 0.001) break;
    travelled += clamp(d, 0.03, 0.3);              // never stall, never leap a thin part
    if (travelled > reach) break;
  }
  lit = clamp(lit, 0.0, 1.0);
  return lit * lit * (3.0 - 2.0 * lit);           // a smooth ramp through the penumbra
}
```

- **Reach.** Sixteen steps cover about the shape's own size, so set `reach` to it (1 to 3 units); casters further off need more steps than the budget has.
- **One light casts.** The key light's shadow is the cue; fill and rim stay unshadowed.
- **A floor's shadow can be cheaper.** When only a floor plane catches shadow, march shadow rays from floor pixels only, and give the shape's own surface its occlusion instead.

**On a page:** a soft key-light shadow onto the floor plane is what seats a tech kind's shape in its scene, and on a dark page it is often the only sign of a ground. Up to 16 `map` calls for each lit hit pixel.

### Ambient occlusion by a few samples

Step a short way up the normal a few times. In open space the field grows as fast as the step; near a crease it grows slower, and the shortfall says how enclosed the point is.

```glsl
float map(vec3 p) { return min(length(p - vec3(0, 1, 0)) - 1.0, p.y); }

// Five samples up the normal, the nearest weighted most; 1 open, 0 enclosed.
float occlusion(vec3 p, vec3 n) {
  float hidden = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 5; i++) {
    float reachOut = 0.025 * float(i * i);        // 0.025 to 0.625: denser near the surface
    hidden += weight * max(reachOut - map(p + n * reachOut), 0.0);
    weight *= 0.7;
  }
  return clamp(1.0 - 2.0 * hidden, 0.0, 1.0);
}
```

**On a page:** five `map` calls a hit pixel that darken the creases where blended parts meet, which is where a smooth join reads as one material. Multiply it into the ambient and fill terms of a tech kind's scene, never into the key light, whose shadow already does that job.

### Sky and hemisphere light

```glsl
// Hemisphere: one colour from above, another from below, by how far the normal faces up.
vec3 hemisphere(vec3 n, vec3 above, vec3 below) {
  return mix(below, above, 0.5 + 0.5 * n.y);
}
```

For a metal, the same call with the reflected view direction, `reflect(-v, n)`, stands in for an environment.

**On a page:** the fill of every rig, from two tokens: `below` the page's ground, `above` the ground lifted towards the accent in OKLab (worked out once on the page and passed in), so the underside settles into the page instead of going black. One mix, nothing marched.

### Fog by distance and by height

Fog is light added by the medium, so it blends in linear light; its colour is the page's ground.

```glsl
// Distance: the further the hit, the more of the ground's colour.
vec3 distanceFog(vec3 colour, vec3 ground, float t, float density) {
  return mix(ground, colour, exp(-density * t));
}

// Height: density falls off with height (density at y = 0, falloff per unit),
// integrated along the ray in closed form.
vec3 heightFog(vec3 colour, vec3 ground, vec3 ro, vec3 rd, float t, float density, float falloff) {
  float climb = falloff * rd.y;
  float path = abs(climb) > 1e-4 ? (1.0 - exp(-climb * t)) / climb : t;
  float thickness = density * exp(-falloff * ro.y) * path;
  return mix(colour, ground, 1.0 - exp(-thickness));
}
```

- **The frame has no edge** *(critical)*. Every quad whose rays reach the far limit fades to the page's ground, and that ground must equal the CSS ground exactly, or the canvas shows as a box. No tone mapper leaves it alone (three's neutral one subtracts up to 0.04 from each channel, the others more), so a quad that draws ground and shape together sets `toneMapped: false`, rolls the shape's own highlights off with a short curve such as `c / (1.0 + c)` before the fog, and keeps the colour-space chunk.
- **A box proxy needs none of it:** its misses are discarded and the page shows through.

**On a page:** distance fog on every quad that reaches the far limit (a tech kind's ground of repeated parts), height fog pooled around a hardware model's base on its floor. One or two exponentials a pixel.

### A studio rig on a dark page

What a page wants from a marched shape is a product photographed in a dark studio: one key light that models the form and casts the only shadow, a dim fill so the dark side keeps its shape, a rim that draws the silhouette against the ground, and an ambient that settles the underside into the page.

| Light | From the shape | Strength | Colour | Why |
|---|---|---|---|---|
| Key | Above, to the left, in front (about 40° up and 35° aside) | 1, the reference | White, or the page's paper token | Models the form; the one light with a shadow |
| Fill | Low, from the other side, in front | 0.15 to 0.25 of the key | The base colour, as half-Lambert | Keeps the dark side readable without flattening it |
| Rim | Behind and above | 0.5 to 1, held to the silhouette | The accent token | Parts the shape from a dark ground |
| Ambient | A hemisphere | Times occlusion | `below` the ground, `above` the ground lifted towards the base | Lets the underside sink into the page, never to black |

```glsl
// The rig, for a hit already given its key-light shadow and its occlusion. Directions are in
// the space the normal is in. base, ground, accent: linear token colours. Returns linear colour.
vec3 studioRig(vec3 n, vec3 v, vec3 base, vec3 ground, vec3 accent, float keyShadow, float ao) {
  const vec3 keyDir = vec3(-0.55, 0.62, 0.56);          // unit length, as are the two below
  const vec3 fillDir = vec3(0.75, -0.15, 0.64);
  const vec3 rimDir = vec3(0.25, 0.42, -0.87);
  float key = max(dot(n, keyDir), 0.0) * keyShadow;
  float gloss = pow(max(dot(n, normalize(keyDir + v)), 0.0), 64.0) * keyShadow;
  float fill = 0.5 + 0.5 * dot(n, fillDir);
  float edge = pow(1.0 - max(dot(n, v), 0.0), 3.0) * max(dot(n, rimDir), 0.0);
  vec3 lifted = mix(ground, base, 0.5);
  return base * key                                    // key: white, strength 1
       + gloss * 0.25                                  // its highlight, as on a dielectric
       + base * fill * fill * 0.18                     // fill: about a fifth of the key
       + accent * edge * 0.6                           // rim in the accent
       + mix(ground, lifted, 0.5 + 0.5 * n.y) * ao;    // ambient: the ground below, lifted above
}
```

- **Neutral key, coloured edge.** The key is white or the paper token, so the base reads as its token; the accent goes on the rim, never into the key.
- **No black.** The ambient's lower colour is the ground itself, so the darkest the shape goes is the page.
- **The floor is not lit by the rig** *(critical)*. It is the ground colour times `mix(0.45, 1.0, keyShadow * ao)`: where lit it is the page itself, and only the contact shadow shows. Put through the rig, the rim term catches the whole far floor at grazing angles and draws a bright band along the horizon, the canvas's edge made visible.
- **The material is chosen by the nearest part, never by height.** The hit threshold grows with distance, so a far floor hit can sit a few hundredths above y = 0, and a test such as `p.y < 0.01` hands it the shape's material in a ragged line. Compare the parts' own distances at the hit.
- **Exposure by the token.** Set the key's strength so the lit face of the base lands near the token's own value after tone mapping, checked against a swatch of the token on the page.
- **On a light page the rig turns over:** the shadow becomes the main cue, the rim adds little, and the ambient's lower colour sits a step darker than the ground so the shape settles without a halo.

**On a page:** the default light for every marched shape on a dark tech page: about 60 instructions, plus its shadow (16 `map` calls) and occlusion (5) for each hit pixel. The lights stay fixed in the scene while GSAP turns the shape; in a box's space, pass their directions through the inverse model matrix, as the stages example does.

## Atmosphere, water, terrain and other worlds

These draw whole worlds, and most were made for a piece the viewer watches full screen. A page is scrolled past, has one scene with a job (D6), and must not reach for a generic set piece ([Tells](tells.md)). That is why most of the verdicts below say rarely, before cost is even counted.

| Technique | What it draws | Cost | On a page |
|---|---|---|---|
| Sky by height and sun | A clear sky from noon to dusk | About 60 instructions, no march | Rarely: a subject that lives outdoors |
| Fog and clouds by marching | Light through a medium | 32 steps, two density reads each | Rarely: a band of mist at a model's base |
| Gerstner waves | An open sea | A displaced mesh, cheap | Rarely: as a still, or when the brief asks for time |
| Caustics | Light focused by water | Four sines, no march | The quiet scene's light passing over its asset |
| Height-field terrain | Land | 64 steps of one height read | Rarely: only the real place, and as a mesh first |
| Voxel grids | Cubes on a grid | Up to 64 cell steps | Rarely: instancing draws the same for less |
| 3D fractals | Folded, self-similar forms | 8 to 12 folds per `map` call | Almost never |
| Path tracing | Light bouncing everywhere | Many samples over many frames | Never |

### A sky by height and sun angle

The full method marches the view ray through the atmosphere and, at every step, a second ray to the sun: 16 to 32 steps times 4 to 8. A page never needs that: in an atmosphere taken as flat, with density falling off exponentially with height, single scattering has a closed form, and three facts give it its colours. Air scatters blue about five times as strongly as red (Rayleigh scattering goes with the inverse fourth power of wavelength). The longer the path through air, the more is scattered, so the horizon is paler and a low sun arrives reddened, though less so for the air high up, which keeps the sky overhead blue at dusk. Haze (Mie scattering) is grey and throws light forward, a glow around the sun.

```glsl
// Air crossed looking at elevation y (the ray's height component): 1 straight up, about 40 flat.
float airMass(float y) { return 1.0 / (max(y, 0.0) + 0.025); }

// Haze's forward glow (Henyey-Greenstein); lean 0.76 for clear air, nearer 0.9 in haze.
float forwardGlow(float cosAngle, float lean) {
  float lean2 = lean * lean;
  return (1.0 - lean2) / (12.566371 * pow(1.0 + lean2 - 2.0 * lean * cosAngle, 1.5));
}

// (1 - exp(-x)) / x, which tends to 1 as x tends to 0.
vec3 fadeRatio(vec3 x) {
  vec3 safe = mix(x, vec3(1e-4), step(abs(x), vec3(1e-4)));
  return (1.0 - exp(-safe)) / safe;
}

// rd: view direction; sunDir: towards the sun; strength about 18. Returns linear radiance.
// Single scattering in a flat atmosphere whose density falls off exponentially, in closed form.
vec3 clearSky(vec3 rd, vec3 sunDir, float strength) {
  const vec3 air = vec3(0.05, 0.11, 0.27);          // Rayleigh depth straight up, red to blue
  const float haze = 0.025;                         // Mie depth: grey, thrown forward
  const vec3 ozone = vec3(0.012, 0.03, 0.002);      // high up; takes red and green, not blue
  vec3 depth = air + haze;
  float viewAir = airMass(rd.y);
  float sunAir = airMass(sunDir.y);
  // Every part of the view scatters sunlight that was dimmed on its way in and is dimmed again on
  // its way out; air high up saw a whiter sun, which keeps the sky overhead blue at dusk.
  vec3 path = viewAir * exp(-depth * viewAir) * fadeRatio(depth * (sunAir - viewAir));
  vec3 sunlight = exp(-ozone * sunAir);
  float cosAngle = dot(rd, sunDir);
  float rayleighPhase = 0.0597 * (1.0 + cosAngle * cosAngle);
  return strength * sunlight * path * (air * rayleighPhase + haze * forwardGlow(cosAngle, 0.76));
}
```

- **Tokens over physics.** A physical sky brings blues and oranges that are not the page's. Keep the model's brightness and warmth, and map them through the page's palette: brightness picks a place along a ramp of the ground, the accent and the paper, mixed in OKLab.
- **The sun's height is `uProgress`:** noon at the top of the chapter, dusk at its end.

**On a page:** rarely, and only where the subject lives under the sky (a `place` outdoors, solar `hardware`, a travel `service`), as the backdrop on the scene's quad at half resolution, mapped through the tokens; never a sunset for decoration. About 60 instructions a pixel and no march.

### Fog and clouds by marching

A volume march walks fixed steps through a medium instead of leaping to a surface. Each step reads the density, lets through `exp(-density × step)` of the light behind (Beer-Lambert), and adds what the medium itself returns, lit according to one short read towards the light. Working front to back, it stops once almost nothing gets through. The density below is three octaves of value noise on an integer hash ([Hashes](#hashes)); [Noise](#noise) has the other kinds.

```glsl
uniform vec3 uSunDir;

float hash3(vec3 p) {
  uvec3 q = uvec3(ivec3(floor(p)) + 32768);
  uint h = q.x * 73856093u ^ q.y * 19349663u ^ q.z * 83492791u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  return float(h & 0xffffu) / 65535.0;
}

float valueNoise(vec3 p) {
  vec3 cell = floor(p);
  vec3 w = smoothstep(0.0, 1.0, fract(p));
  float lowZ = mix(mix(hash3(cell), hash3(cell + vec3(1, 0, 0)), w.x),
                   mix(hash3(cell + vec3(0, 1, 0)), hash3(cell + vec3(1, 1, 0)), w.x), w.y);
  float highZ = mix(mix(hash3(cell + vec3(0, 0, 1)), hash3(cell + vec3(1, 0, 1)), w.x),
                    mix(hash3(cell + vec3(0, 1, 1)), hash3(cell + vec3(1, 1, 1)), w.x), w.y);
  return mix(lowZ, highZ, w.z);
}

float mist(vec3 p) {
  vec3 q = p * 1.8 + vec3(uProgress * 1.5, 0.0, 0.0);       // drifts with the scroll, not a clock
  float n = 0.5 * valueNoise(q) + 0.25 * valueNoise(q * 2.03) + 0.125 * valueNoise(q * 4.01);
  float nearFloor = smoothstep(0.6, 0.0, p.y);              // thickest at the floor
  return max(n + nearFloor - 0.75, 0.0) * 4.0;
}

// Light through a slab of mist from y = 0 to y = 0.6: rgb premultiplied, a its coverage.
vec4 mistSlab(vec3 ro, vec3 rd, vec3 lit, vec3 shade, float jitter) {
  float a = (0.0 - ro.y) / rd.y;
  float b = (0.6 - ro.y) / rd.y;
  float enter = max(min(a, b), 0.0);
  float leave = max(a, b);
  if (leave <= enter) return vec4(0.0);
  float stride = (leave - enter) / 32.0;
  float t = enter + stride * jitter;                       // a per-pixel offset hides the slices
  vec3 gathered = vec3(0.0);
  float through = 1.0;
  for (int s = 0; s < 32; s++) {
    vec3 p = ro + rd * t;
    float rho = mist(p);
    if (rho > 0.0) {
      float sunward = exp(-mist(p + uSunDir * 0.2) * 0.4); // one short read towards the sun
      float kept = exp(-rho * stride);
      gathered += through * (1.0 - kept) * mix(shade, lit, sunward);
      through *= kept;
      if (through < 0.03) break;
    }
    t += stride;
  }
  return vec4(gathered, 1.0 - through);
}
```

- **Cost.** 32 steps × 2 reads × 3 octaves is 192 noise evaluations of 8 hashes each: per pixel, the heaviest code in this part. A 32³ `THREE.Data3DTexture` of noise made once on the CPU ([A noise texture instead of maths](#a-noise-texture-instead-of-maths)) turns each octave into one texture read and cuts the cost about tenfold, and at half resolution that is what keeps it inside the frame.
- **Clouds** are the same loop with 5 octaves at most, a density shaped by height, and the forward glow of the sky above on the sun's side.

**On a page:** rarely: a band of mist around a `hardware` model's base in its pinned chapter, drifting with `uProgress`, or the depth of a quiet scene's ASCII piece seen through haze; never a fog ground under content ([Scroll and 3D](scroll-3d.md#shaders)). 32 steps of two reads at half resolution, from a noise volume rather than computed noise.

### Gerstner waves and caustics

Gerstner waves move each point of a plane round a circle rather than only up and down, so crests sharpen and troughs widen like a real swell. It is vertex work on a mesh (a `PlaneGeometry` turned flat with `rotateX(-Math.PI / 2)`); nothing is marched.

```glsl
// vertex
uniform float uProgress;
out vec3 vNormal;

// One wave: direction, wavelength, steepness (the waves' steepnesses summed stay under 1).
vec3 swell(vec2 xz, vec2 dir, float wavelength, float steepness, inout vec3 dx, inout vec3 dz) {
  float k = 6.2831853 / wavelength;
  float speed = sqrt(9.8 / k);                       // deep-water speed for that length
  float phase = k * (dot(dir, xz) - speed * uProgress * 6.0);   // six seconds of swell per chapter
  float a = steepness / k;
  float s = sin(phase);
  float c = cos(phase);
  dx += vec3(-dir.x * dir.x * steepness * s, dir.x * steepness * c, -dir.x * dir.y * steepness * s);
  dz += vec3(-dir.x * dir.y * steepness * s, dir.y * steepness * c, -dir.y * dir.y * steepness * s);
  return vec3(dir.x * a * c, a * s, dir.y * a * c);
}

void main() {
  vec3 dx = vec3(1.0, 0.0, 0.0);                     // the surface's slope along x
  vec3 dz = vec3(0.0, 0.0, 1.0);                     // and along z
  vec3 p = position;
  p += swell(position.xz, normalize(vec2(1.0, 0.3)), 2.4, 0.28, dx, dz);
  p += swell(position.xz, normalize(vec2(-0.4, 1.0)), 1.3, 0.22, dx, dz);
  p += swell(position.xz, normalize(vec2(0.7, -0.6)), 0.7, 0.16, dx, dz);
  p += swell(position.xz, normalize(vec2(-0.9, -0.2)), 0.35, 0.10, dx, dz);
  vNormal = normalize(cross(dz, dx));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
```

**Not on a page, as moving water:** water that moves only while the reader scrolls stops dead when they stop, which reads as broken. As a still it is a photograph's job; only when the brief asks for time does it move, and then it is the page's one loop (M12) with its pause control. A plane of 256 × 256 segments (131,072 triangles) is cheap.

Caustics are the bright net on a pool floor: the rippled surface acts as a field of lenses, and light gathers wherever it bulges like one. Its curvature, worked out from the same sines that shape the surface, says how strongly.

```glsl
// Light on a floor under a rippled surface: brightest where the surface bulges like a lens.
float caustic(vec2 x, float phase, float depth) {
  float curvature = 0.0;                                // the surface's Laplacian
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 k = vec2(cos(fi * 2.4 + 0.3), sin(fi * 2.4 + 0.3)) * (5.0 + 3.0 * fi);
    float amplitude = 0.012 / (1.0 + fi);
    curvature -= amplitude * dot(k, k) * sin(dot(k, x) + phase * (1.0 + 0.4 * fi));
  }
  float spread = abs(1.0 + depth * curvature);          // 0 where the light comes to a focus (depth 2 to 4)
  return 1.0 / max(spread, 0.12);                       // 1 where flat; bright lines along the focus
}
```

**On a page:** the quiet scene's "light passing over" its asset (D8) for a `place` or `service` by water (a pool, a spa, a coastal hotel): the pattern multiplied at low strength onto the Devault gradient the scene is made from, `depth` 2 to 4 (below 1.5 the lines break into spots), its `phase` from `uProgress`, so the light shifts as the section scrolls and holds when it stops, which suits light as it does not suit water. Four sines and no march: cheap enough for full resolution.

### Terrain by marching a height field

A height field is not a distance field: the gap between a point and the ground straight below overstates its distance to a slope beside it. March with steps of about half the gap, and refine the crossing by halving.

```glsl
uniform sampler2D uHeight;          // the real area's elevation, 0..1 over the square -1..1 (NoColorSpace)
uniform float uRelief;              // the height of 1.0, in scene units

float groundAt(vec2 xz) { return textureLod(uHeight, xz * 0.5 + 0.5, 0.0).r * uRelief; }

// Distance to the ground along the ray, or -1.0. Up to 64 steps of one texture read each.
float marchGround(vec3 ro, vec3 rd, float reach) {
  float t = 0.0;
  float lastT = 0.0;
  for (int n = 0; n < 64; n++) {
    vec3 p = ro + rd * t;
    float gap = p.y - groundAt(p.xz);
    if (gap < 0.0) {                                  // crossed: halve the last step four times
      float lo = lastT;
      float hi = t;
      for (int j = 0; j < 4; j++) {
        float mid = 0.5 * (lo + hi);
        vec3 q = ro + rd * mid;
        if (q.y - groundAt(q.xz) < 0.0) hi = mid; else lo = mid;
      }
      return hi;
    }
    if (gap < 0.002 * t) return t;
    lastT = t;
    t += max(0.45 * gap, 0.01);
    if (t > reach) break;
  }
  return -1.0;
}
```

- **`textureLod`, never `texture`, inside the loop:** pixels leave the loop at different steps, which leaves the derivatives that choose a mipmap undefined.
- **Noise terrain is a place that does not exist.** A page about a place shows that place.

**On a page:** rarely, and only for a `place` whose land is the subject (a vineyard, a ski area, a national park), from its real elevation (a height image of the area made from public elevation data), never from noise. Even then a `PlaneGeometry` of 256 × 256 displaced by the same image in its vertex shader is exact, lit by three and costs nothing per pixel; march only when the camera skims so low that the mesh shows its facets. 64 steps of one read, plus four for the refinement.

### Voxel grids

A voxel scene is a grid of filled and empty cells. The ray walks it cell by cell, always into the neighbour whose wall it reaches first, and stops at the first filled one; the wall it crossed gives the normal.

```glsl
uniform sampler2D uColumns;         // one texel per column of a 16 × 16 grid: its height, 0..1

bool filled(ivec3 cell) {
  if (any(lessThan(cell, ivec3(0))) || any(greaterThan(cell, ivec3(15)))) return false;
  float height = texelFetch(uColumns, cell.xz, 0).r * 16.0 * uProgress;   // columns rise with the scroll
  return float(cell.y) < height;
}

// Walks the cells along the ray from ro (inside the grid's box, or at its entry); w = 1 on a hit.
vec4 walkCells(vec3 ro, vec3 rd, out vec3 faceNormal) {
  ivec3 cell = ivec3(floor(ro));
  vec3 dirSign = sign(rd);
  vec3 perCell = abs(1.0 / rd);                       // ray length that crosses one cell, per axis
  vec3 nextWall = (dirSign * (vec3(cell) - ro) + dirSign * 0.5 + 0.5) * perCell;
  faceNormal = vec3(0.0);
  for (int visited = 0; visited < 64; visited++) {
    if (filled(cell)) return vec4(vec3(cell), 1.0);
    vec3 pick = step(nextWall, nextWall.yzx) * step(nextWall, nextWall.zxy);   // the nearest wall's axis
    nextWall += pick * perCell;
    cell += ivec3(pick * dirSign);
    faceNormal = -pick * dirSign;
  }
  return vec4(0.0);
}
```

**On a page:** rarely. The same data as an `InstancedMesh` of boxes has exact edges, three's lights and shadows, and costs nothing per pixel. A voxel walk earns its place only for a volume too dense to instance (well past 100,000 filled cells: a scan, a simulation's grid) on a tech kind; then its 64 cell steps of one texel each cost less than 64 sphere-tracing steps.

### 3D fractals

Folding space again and again builds forms with detail at every scale; the distance estimate tracks how far the folds have stretched space.

```glsl
// A folded-box fractal: eight rounds of folds, so each map call costs about eight primitives.
float dFoldedBox(vec3 p) {
  vec3 z = p;
  float stretch = 1.0;
  for (int fold = 0; fold < 8; fold++) {
    z = clamp(z, -1.0, 1.0) * 2.0 - z;               // box fold: reflect what passes the faces
    float f = 1.0 / clamp(dot(z, z), 0.25, 1.0);      // sphere fold: invert inside the unit sphere
    z *= f;
    stretch *= f;
    z = z * 2.0 + p;
    stretch = stretch * 2.0 + 1.0;
  }
  return length(z) / stretch;
}
```

**Not on a page,** almost always. A fractal is the shape of nothing the customer makes and reads as a demo reel, the generic depth the scene's rules forbid; each `map` call costs 8 to 12 folds, so a 64-step march costs about ten times a primitive field's. The exception is a brief about the mathematics itself.

### Path tracing and global illumination

Path tracing follows each pixel's light back through many bounces in random directions and averages many such paths; global illumination (colour bleeding from one surface onto the next, soft skylight everywhere) comes out of it.

**Not on a page:** cost, noise and time, all three. One path a pixel a frame is grainy, and a clean picture needs hundreds averaged. Averaging needs a second target holding the running sum and a loop drawing frame after frame, both against the scene's rules. And every step of the scroll changes the picture, which restarts the average, so a scrubbed scene never clears. When the look is wanted, bake it: render the lighting offline into the model's textures or the scene's still, and fake the bounce live with what this part already has, a hemisphere term in the floor's colour times occlusion.

## Several passes

A second pass needs a render target: a texture that the scene, or a shader covering the frame, draws into in place of the canvas, and that a later shader reads. A page has one such target at most unless the brief asks for more (D8), and three jobs earn it:

- **Baking once.** A field too dear to work out for every pixel of every frame (five octaves of noise, a soft glow round the product's outline) is drawn into a target when the scene is sized. Every frame after that reads it with one fetch, and the timeline moves where it is read.
- **Half resolution.** A ray march, or any heavy field, renders into a target with a quarter of the canvas's pixels; the scene's material stretches it with linear filtering.
- **A picture to bend.** The product's screens are drawn into a target that a glass, ripple or dissolve shader then reads at shifted coordinates.

Everything else in this section (ping-pong, trails, GPU computation) needs two targets and a history, and waits for a brief that asks.

### Render targets

```ts
import * as THREE from "three";

/** The page's one extra target, in device pixels. Null when the GPU cannot render to half float: keep the still. */
export function extraTarget(renderer: THREE.WebGLRenderer, cssWidth: number, cssHeight: number, scale = 0.5) {
  const halfFloat = renderer.extensions.has("EXT_color_buffer_half_float") || renderer.extensions.has("EXT_color_buffer_float");
  if (!halfFloat) return null;
  const ratio = renderer.getPixelRatio();
  return new THREE.WebGLRenderTarget(
    Math.max(1, Math.round(cssWidth * ratio * scale)),
    Math.max(1, Math.round(cssHeight * ratio * scale)),
    { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter },
  );
}

// drawing into it, then back to the canvas:
// renderer.setRenderTarget(target); renderer.render(scene, camera); renderer.setRenderTarget(null);
```

| Rule | Value and reason |
|---|---|
| Type | `UnsignedByteType` (4 bytes a pixel) only for a 0 to 1 picture with no dark gradient. `HalfFloatType` (8 bytes) for anything signed, brighter than 1, or built up over frames. `FloatType` (16 bytes) only for positions in world units: half float keeps 11 significant bits, so near 100 it moves in steps of 0.0625 |
| Check first *(critical)* | Rendering into half float needs `EXT_color_buffer_half_float` or `EXT_color_buffer_float`; into float, `EXT_color_buffer_float`. Three asks for both when the renderer starts, so `renderer.extensions.has(name)` answers. A target the GPU cannot render to stays empty, and three raises no error |
| Filtering | Half-float textures filter linearly in every WebGL 2 browser. A `FloatType` texture with `LinearFilter` also needs `OES_texture_float_linear`, which many phones lack; without it three warns and the sampler returns black |
| Data stays nearest | A state or a record read by `texelFetch` takes `NearestFilter`, so a later `texture()` call never blends two cells into a value neither held |
| Depth | `depthBuffer: false` on a target only full-screen passes write: it saves 4 bytes a pixel. A target the scene renders into keeps one. To read depth later, attach `depthTexture: new THREE.DepthTexture(w, h)`; a shader with `#include <packing>` turns a sample into view-space distance with `perspectiveDepthToViewZ(depth, near, far)` |
| Linear inside | While a target is bound, three's colour chunks leave values linear ([Three.js](threejs.md#shaders-and-tsl)); only what draws to the canvas encodes |
| Size | Device pixels: CSS size times the pixel ratio, times 0.5 for half resolution. `setSize()` reallocates, so it runs from the `ResizeObserver`, never in a draw |
| Mipmaps | `generateMipmaps: true` with `minFilter: THREE.LinearMipmapLinearFilter` lets a later shader read a blurred copy through `textureLod`. A third more memory, and a mip build after every render into it |

**On a page:** one half-float target at half resolution, made when the scene is sized; a 0 to 1 picture may use 8 bits.

### A full-screen pass

`FullScreenQuad` (from `three/addons/postprocessing/Pass.js`) draws one triangle larger than the frame with its own orthographic camera: hand it a material and call `render(renderer)`. A single triangle has no diagonal seam, where two triangles would shade the pixel blocks along it twice. Its UVs run from 0 to 1 across the visible frame and its positions are already in clip space, so the vertex shader can skip the matrices.

Baking a field once, at half resolution, when the scene is sized:

```ts
import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

const fieldMaterial = new THREE.ShaderMaterial({
  uniforms: { uScale: { value: 3 } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform float uScale;
    varying vec2 vUv;

    float lattice(vec2 corner) {                    // an integer hash of one lattice corner
      uvec2 q = uvec2(ivec2(corner) + 32768);
      uint h = q.x * 1664525u ^ q.y * 22695477u;
      h ^= h >> 15; h *= 2246822519u; h ^= h >> 13;
      return float(h & 0xffffu) / 65535.0;
    }
    float smoothValue(vec2 p) {
      vec2 base = floor(p);
      vec2 w = fract(p);
      w = w * w * (3.0 - 2.0 * w);
      float bottom = mix(lattice(base), lattice(base + vec2(1.0, 0.0)), w.x);
      float top = mix(lattice(base + vec2(0.0, 1.0)), lattice(base + vec2(1.0)), w.x);
      return mix(bottom, top, w.y);
    }
    void main() {
      vec2 p = vUv * uScale;
      float total = 0.0;
      float weight = 0.5;
      for (int octave = 0; octave < 5; octave++) {  // five octaves, the house ceiling
        total += weight * smoothValue(p);
        p = p * 2.03 + 11.0;
        weight *= 0.5;
      }
      gl_FragColor = vec4(total, 0.0, 0.0, 1.0);
    }`,
});

const field = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
const bakeQuad = new FullScreenQuad(fieldMaterial);

/** From the ResizeObserver: the scene's material then reads field.texture, never the noise itself. */
export function bakeField(renderer: THREE.WebGLRenderer, cssWidth: number, cssHeight: number) {
  const ratio = renderer.getPixelRatio() * 0.5;     // half resolution: the field is soft anyway
  field.setSize(Math.round(cssWidth * ratio), Math.round(cssHeight * ratio));
  renderer.setRenderTarget(field);
  bakeQuad.render(renderer);
  renderer.setRenderTarget(null);
}
```

**On a page:** the quiet scene's fold or the tech scene's data field, baked on resize; the scrubbed timeline only shifts the coordinates the material reads it at, so each frame costs one fetch a pixel.

### Ping-pong

A shader cannot read the texture it is writing *(critical)*: WebGL refuses the draw as a feedback loop and the target keeps what it held. State that carries from one frame to the next lives in two targets: read one, write the other, swap.

```ts
import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

export class PingPong {
  read: THREE.WebGLRenderTarget;
  write: THREE.WebGLRenderTarget;
  private readonly quad = new FullScreenQuad();

  constructor(width: number, height: number) {
    this.read = new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, depthBuffer: false });
    this.write = this.read.clone();
  }

  /** One step: the material reads the last state through `input` and writes the next. */
  step(renderer: THREE.WebGLRenderer, material: THREE.ShaderMaterial, input = "uPrev") {
    material.uniforms[input].value = this.read.texture;
    this.quad.material = material;
    renderer.setRenderTarget(this.write);
    this.quad.render(renderer);
    renderer.setRenderTarget(null);
    [this.read, this.write] = [this.write, this.read];
  }

  dispose() {
    this.read.dispose();
    this.write.dispose();
    this.quad.dispose();
  }
}
```

**On a page:** only under a feedback trail or a simulation, both below; a page that needs neither has no ping-pong.

### Feedback trails that decay

Each frame keeps a fraction of the last frame and stamps something new on top. The stamp here is the pointer: the result is a wake that the scene's material reads to bend the product's screen or brighten its surface.

```ts
import * as THREE from "three";

export const pointerWake = new THREE.ShaderMaterial({
  uniforms: {
    uPrev: { value: null },
    uPointer: { value: new THREE.Vector2(-1, -1) }, // 0 to 1 over the canvas; off it until the pointer arrives
    uKeep: { value: 0.9 },                          // set each drawn frame from the half-life
    uAspect: { value: 1 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D uPrev;
    uniform vec2 uPointer;
    uniform float uKeep;
    uniform float uAspect;
    varying vec2 vUv;
    void main() {
      vec2 gap = (vUv - uPointer) * vec2(uAspect, 1.0);
      float stamp = exp(-dot(gap, gap) * 900.0);    // a soft spot about a twentieth of the height across
      float kept = texture(uPrev, vUv).r * uKeep;
      gl_FragColor = vec4(max(kept, stamp), 0.0, 0.0, 1.0);
    }`,
});

// each drawn frame: pointerWake.uniforms.uKeep.value = 0.5 ** (dt / 0.15); wake.step(renderer, pointerWake);
```

| Rule | Value and reason |
|---|---|
| Decay per second | `keep = 0.5 ** (dt / halfLife)`. A fixed 0.95 a frame fades twice as fast on a 120 Hz screen as on a 60 Hz one |
| Half float *(critical)* | In 8 bits a small value times 0.95 rounds back to itself (below about ten levels in 256), so the trail never clears and leaves a permanent smear |
| A settle, then nothing | Draw while the pointer moves and for about eight half-lives after (1.2 s at 0.15 s), then stop drawing |
| History | The picture depends on how often frames were drawn, so scrubbing back never undoes it |

**On a page:** a tech hero's pointer wake on the product's own surface, at 1024 and wider with a fine pointer, none on touch or under reduced motion. **Not on a page** as a scroll effect: two scrubs at different speeds leave two different pictures (SHD-04).

### GPUComputationRenderer

`GPUComputationRenderer` (from `three/addons/misc/GPUComputationRenderer.js`) packages ping-pong for data. Each variable is a pair of targets of one size, a texel per cell; `compute()` runs one step of every variable, each shader reading the step before. Its targets default to `FloatType` with nearest filtering.

| Call | What it does |
|---|---|
| `new GPUComputationRenderer(w, h, renderer)` | A grid of w by h cells, each one RGBA texel |
| `setDataType(THREE.HalfFloatType)` | Half float: renders and filters on far more GPUs, at half the memory. Before `init()` |
| `createTexture()` | A float `DataTexture` of the grid's size, to fill with the start state |
| `addVariable(name, fragmentShader, start)` | A pair of targets for one quantity. The returned variable's `material.uniforms` takes your uniforms; its `minFilter` and `magFilter` are set before `init()` |
| `setVariableDependencies(v, [a, b])` | Prepends `uniform sampler2D a;` and the rest to v's shader and fills them each step. A shader that relies on it does not compile alone; passing the textures as your own uniforms keeps it whole |
| `init()` *(critical)* | Builds the targets and returns an error string or `null`. On a string, keep the still |
| `compute()` | One step of every variable |
| `getCurrentRenderTarget(v).texture` | The latest state, for the scene's material |
| `dispose()` | Targets, materials and start textures |

**Driving it on demand.** A grid stepped every frame is a loop, which D8 allows only for a simulation the brief asks for. When it does ask for growth (a network spreading over the customer's regions, a pattern forming on the product's surface), run every step once at load and keep a record: a channel holding the step at which each cell changed. The scene's material compares that record with `uProgress`, so the growth plays forwards and backwards with the scroll, nothing loops, and the GPU computes nothing after load.

```ts
import * as THREE from "three";
import { GPUComputationRenderer } from "three/addons/misc/GPUComputationRenderer.js";

const STEPS = 600;                          // half float holds whole numbers exactly up to 2,048

const SPREAD = /* glsl */ `
  uniform sampler2D uState;                 // r: reached or not; g: the step it was reached at
  uniform sampler2D uMask;                  // where the front may go: white is open
  uniform float uStep;

  float draw(uvec2 cell, uint salt) {       // an integer hash, the same on every GPU
    uint h = (cell.x * 73856093u) ^ (cell.y * 19349663u) ^ (salt * 83492791u);
    h ^= h >> 16; h *= 2246822519u; h ^= h >> 13; h *= 3266489917u; h ^= h >> 16;
    return float(h) / 4294967295.0;
  }
  float reached(ivec2 cell, ivec2 size) {
    return texelFetch(uState, clamp(cell, ivec2(0), size - 1), 0).r;
  }
  void main() {
    ivec2 size = textureSize(uState, 0);
    ivec2 cell = ivec2(gl_FragCoord.xy);
    vec4 here = texelFetch(uState, cell, 0);
    float near = reached(cell + ivec2(1, 0), size) + reached(cell - ivec2(1, 0), size)
               + reached(cell + ivec2(0, 1), size) + reached(cell - ivec2(0, 1), size);
    float open = texture(uMask, (vec2(cell) + 0.5) / vec2(size)).r;
    bool spreads = here.r < 0.5 && near > 0.0 && draw(uvec2(cell), uint(uStep)) < open * (0.2 + 0.2 * near);
    gl_FragColor = spreads ? vec4(1.0, uStep, 0.0, 1.0) : here;
  }`;

/** Grows the front from its seeds (0 to 1 coordinates) at load; resolves to the record the scene reads and its clean-up. */
export async function growRecord(renderer: THREE.WebGLRenderer, mask: THREE.Texture, seeds: Array<[number, number]>) {
  const width = 256;
  const height = 144;
  const gpu = new GPUComputationRenderer(width, height, renderer);
  gpu.setDataType(THREE.HalfFloatType);

  const start = gpu.createTexture();
  const cells = start.image.data as Float32Array;
  for (let i = 0; i < width * height; i += 1) cells[i * 4 + 1] = 2048;  // "never": the largest exact value
  for (const [u, v] of seeds) {
    const i = Math.round(v * (height - 1)) * width + Math.round(u * (width - 1));
    cells[i * 4] = 1;
    cells[i * 4 + 1] = 0;
  }

  const front = gpu.addVariable("front", SPREAD, start);
  Object.assign(front.material.uniforms, { uState: { value: null }, uMask: { value: mask }, uStep: { value: 0 } });
  front.minFilter = THREE.LinearFilter;     // smooth when the scene samples it; the steps read exact texels
  front.magFilter = THREE.LinearFilter;
  const problem = gpu.init();
  if (problem) throw new Error(problem);    // the caller keeps the still

  for (let step = 1; step <= STEPS; step += 1) {
    front.material.uniforms.uState.value = gpu.getCurrentRenderTarget(front).texture;
    front.material.uniforms.uStep.value = step;
    gpu.compute();
    if (step % 40 === 0) await new Promise(requestAnimationFrame); // 40 steps a frame, while the still shows
  }
  gpu.getAlternateRenderTarget(front).dispose(); // never stepped again: one target stays
  return { record: gpu.getCurrentRenderTarget(front).texture, dispose: () => gpu.dispose() };
}
```

The scene's material reveals what the front reached by the scroll's step:

```ts
import * as THREE from "three";

export const revealByRecord = new THREE.ShaderMaterial({
  uniforms: { uMap: { value: null }, uRecord: { value: null }, uProgress: { value: 0 }, uSteps: { value: 600 } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D uMap;               // the product's screen, or the D3 asset
    uniform sampler2D uRecord;
    uniform float uProgress;
    uniform float uSteps;
    varying vec2 vUv;
    void main() {
      float arrived = texture(uRecord, vUv).g;
      float shown = smoothstep(0.0, 8.0, uProgress * uSteps - arrived);  // an 8-step soft edge
      vec4 picture = texture(uMap, vUv);
      gl_FragColor = vec4(picture.rgb, picture.a * shown);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  transparent: true,
});
```

| Rule | Value and reason |
|---|---|
| Slices | 40 steps an animation frame at load, while the still covers the canvas: all 600 at once would hold the GPU for one long frame and the page's scroll would stall with it |
| Other ways on demand | A pointer move or a scroll update may request a few steps, run inside the same draw and capped (four a frame, say); the result is still history, so it does not scrub back |
| Whole shaders | The state reaches the shader as a uniform you set before each `compute()`, not through `setVariableDependencies`, so the shader above compiles on its own and stays readable |
| A record's range | Half float counts whole steps exactly to 2,048; past that use `FloatType` where `EXT_color_buffer_float` allows |

**On a page:** only when the brief asks for growth (D8 counts it with the simulations), on a tech kind, in the pinned chapter; baked as above it adds no loop, scrubs both ways, and leaves one 256 by 144 half-float target (0.3 MB) after load.

### Reading results back

`renderer.readRenderTargetPixels(target, x, y, w, h, buffer)` copies texels into a typed array. It is synchronous: the CPU waits until the GPU has finished everything queued before it, which on a scrolling page is a dropped frame, longer where the browser translates to Direct3D. `readRenderTargetPixelsAsync` (same arguments, returning a promise) does not block, and answers a frame or more late. A half-float target comes back as 16-bit halves in a `Uint16Array`; `THREE.DataUtils.fromHalfFloat` converts each.

**Not on a page,** in a draw: what the CPU needs from a stateless effect it can compute from the same formula (where a particle lands, to place an HTML label beside it), and what it needs from a simulation it should not need. A one-off read at start is fine: render a known value into a 1 by 1 target and read it back, where a driver's extension list is not trusted.

### What each target costs

At 1512 by 800 CSS pixels and pixel ratio 2 a full-size target holds 3024 by 1600, 4.84 million pixels.

| Target | Bytes a pixel | Size |
|---|---|---|
| `UnsignedByteType` colour | 4 | 19 MB |
| `HalfFloatType` colour | 8 | 39 MB |
| `FloatType` colour | 16 | 77 MB |
| A depth buffer (24 bits, padded) | 4 | 19 MB |
| Half float at half resolution (the page's usual one) | 8 on a quarter of the pixels | 10 MB |
| A half-float ping-pong pair | 16 | 77 MB |
| Half float with depth and `samples: 4` | 4 × (8 + 4) multisampled, plus the 8 it resolves into | 271 MB |
| The composer's own two targets (half float with depth) | 2 × 12 | 116 MB |

The canvas limit of about 1.5 megapixels ([Performance](performance.md#canvas-webgl-and-shader-cost)) cuts all of these to about a third: a half-float target at that cap is 12 MB. A laptop's integrated graphics shares about 2 GB with everything else on the machine.

**On a page:** count every target, the composer's and the passes' included, against the scene's 100 MB of GPU memory ([Three.js](threejs.md#performance)); the usual page spends 10 MB on its one extra.

## Particles

On a page a particle is a piece of the subject: a row of the brief's data, one of the customer's real places, a pixel of the product's screen or of D3's ASCII piece. A swarm with nothing behind it is the particle galaxy the scene rules forbid (THR-01).

### Stateless particles

Each particle's position is a function of its index, a few random numbers fixed per particle at load, and `uProgress`. Nothing is kept between frames, so the scroll can play the picture forwards and backwards and every frame is exact. This is the page's default.

The pattern: a start (scattered, or the previous shape), an end read from a shape texture, a window of the progress for each particle so they leave in turn, a bent path between the two, and a size that grows as each one settles.

```ts
import * as THREE from "three";
import { gsap } from "gsap";

/** Points that fly from a scatter into `shape` (one texel each) as the chapter scrolls. */
export function gatheringPoints(shape: THREE.DataTexture, count: number, ink: THREE.Color) {
  const scatter = new Float32Array(count * 3);
  for (let i = 0; i < scatter.length; i += 1) scatter[i] = (Math.random() - 0.5) * 6;
  const seeds = new Float32Array(count * 4).map(() => Math.random());

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(scatter, 3)); // where each starts
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uShape: { value: shape },
      uProgress: { value: 0 },
      uSize: { value: 0.012 },          // the dot's diameter in scene units
      uBufferHeight: { value: 1 },      // renderer.domElement.height, set on resize
      uInk: { value: ink },
    },
    vertexShader: /* glsl */ `
      uniform sampler2D uShape;         // xyz: where each point ends; w: its weight in the data
      uniform float uProgress;
      uniform float uSize;
      uniform float uBufferHeight;
      attribute vec4 aSeed;
      void main() {
        int side = textureSize(uShape, 0).x;
        vec4 goal = texelFetch(uShape, ivec2(gl_VertexID % side, gl_VertexID / side), 0);
        float t = clamp((uProgress - aSeed.x * 0.4) / 0.6, 0.0, 1.0);   // each point's own window
        t = t * t * (3.0 - 2.0 * t);
        vec3 bend = mix(position, goal.xyz, 0.5) + vec3(0.0, 0.0, aSeed.y - 0.5);
        vec3 p = mix(mix(position, bend, t), mix(bend, goal.xyz, t), t);   // a curved path, not a straight one
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        float diameter = uSize * (0.5 + goal.w) * (0.4 + 0.6 * t);
        gl_PointSize = max(diameter * projectionMatrix[1][1] * uBufferHeight * 0.5 / -view.z, 1.5);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uInk;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float coverage = 1.0 - smoothstep(0.5 - fwidth(r), 0.5, r);   // a round dot, one pixel of soft edge
        if (coverage <= 0.0) discard;
        gl_FragColor = vec4(uInk, coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    alphaToCoverage: true,              // smooth edges in any order, with antialias: true on the renderer
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;         // the shader moves them away from `position`
  return points;
}

/** One timeline, scrubbed by the pinned chapter, drawing on every update. */
export const gatherOnScroll = (chapter: Element, uProgress: { value: number }, draw: () => void) =>
  gsap.timeline({ scrollTrigger: { trigger: chapter, start: "top top", end: "+=200%", scrub: 1 }, onUpdate: draw })
    .fromTo(uProgress, { value: 0 }, { value: 1, ease: "none" });
```

**On a page:** the pinned chapter of a tech kind, `uProgress` 0 to 1 across its three screens; one draw call, one float texture a shape, and nothing per frame but the draw.

### Shapes from data

The shape texture holds one point a texel: x, y, z and a weight. It is filled once at load, from a picture or from a path.

```ts
import * as THREE from "three";

/** `count` points from a picture, each pixel kept as often as it is inked. Read once, at load. */
export async function pointsFromPicture(url: string, count: number, darkInk = true) {
  const bitmap = await createImageBitmap(await (await fetch(url)).blob());
  const w = 256;
  const h = Math.round((w * bitmap.height) / bitmap.width);
  const context = new OffscreenCanvas(w, h).getContext("2d");
  if (!context) throw new Error("no 2D canvas");
  context.drawImage(bitmap, 0, 0, w, h);
  const { data } = context.getImageData(0, 0, w, h);

  const out = new Float32Array(count * 4);
  let placed = 0;
  for (let tries = 0; placed < count && tries < count * 200; tries += 1) {
    const x = Math.floor(Math.random() * w);
    const y = Math.floor(Math.random() * h);
    const k = (y * w + x) * 4;
    const light = (0.2126 * data[k] + 0.7152 * data[k + 1] + 0.0722 * data[k + 2]) / 255;
    const ink = (darkInk ? 1 - light : light) * (data[k + 3] / 255);
    if (Math.random() >= ink) continue;
    out.set([(x / w - 0.5) * 2, ((0.5 - y / h) * 2 * h) / w, 0, ink], placed * 4);
    placed += 1;
  }
  for (let i = placed; i < count && placed > 0; i += 1) out.copyWithin(i * 4, (i % placed) * 4, (i % placed) * 4 + 4);
  return out;
}

/** Points spaced evenly along one SVG path: the product's diagram, a route between real places. */
export function pointsFromPath(d: string, count: number, unitsPerPixel = 1 / 400) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  svg.style.position = "absolute";
  svg.style.visibility = "hidden";
  svg.append(path);
  document.body.append(svg);                 // measured while attached, then removed
  const length = path.getTotalLength();
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i += 1) {
    const at = path.getPointAtLength((length * i) / count);
    out.set([at.x * unitsPerPixel, -at.y * unitsPerPixel, 0, 1], i * 4);
  }
  svg.remove();
  return out;
}

/** Into a square float texture the vertex shader reads by index. */
export function shapeTexture(points: Float32Array) {
  const count = points.length / 4;
  const side = Math.ceil(Math.sqrt(count));
  const texels = new Float32Array(side * side * 4);
  texels.set(points);
  const texture = new THREE.DataTexture(texels, side, side, THREE.RGBAFormat, THREE.FloatType);
  texture.needsUpdate = true;                // nearest filtering is the DataTexture default
  return texture;
}
```

| Rule | Value and reason |
|---|---|
| Read once *(critical)* | `getImageData` and `getPointAtLength` run at load, never in a draw: a pixel read inside the frame stalls the GPU |
| Index, not attribute | The vertex shader finds its texel from `gl_VertexID` (`gl_InstanceID` on instances) and `textureSize`; no index attribute is needed |
| Float, nearest | Positions need `FloatType`; `texelFetch` never filters, so the float-filtering extension does not matter here |
| Two shapes | A second texture and a second window of the progress. Sort both point lists the same way (by angle round the centre, or along x) so each particle travels a short way and the crowd does not cross itself in the middle |
| The fourth channel | The data's weight (a row's value, a pixel's ink) for size or tone |
| Whose shape | The subject's own: the product's screen, its diagram, its data, its customers' real places, or D3's ASCII piece. Never another company's mark |

**On a page:** on a tech kind, the product's screenshot breaks into its pixels and gathers as the chart of its own numbers across the pinned chapter; on the quiet scene, the ASCII piece's ink settles into place as its band arrives. 65,536 points cost a 1 MB texture.

### Points or instanced quads

| | `THREE.Points` | Instanced quads |
|---|---|---|
| Vertices a particle | 1 | 4 (a `PlaneGeometry` drawn as instances) |
| Size | One number, capped by the GPU: `gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)` reports the cap | Any |
| At the frame's edge | A point is dropped whole once its centre leaves the view, so a large one blinks out at the edge | Clipped like any triangle |
| Shape | A square facing the screen, rounded in the fragment shader | Rotated, stretched along its motion, any aspect |
| Use | Many small dots, under about 16 device pixels | Fewer, larger or shaped ones, and any that cross the edge |

A quad that keeps facing the camera, its centre and size per instance:

```glsl
// vertex
in vec3 aCentre;                // per instance: an InstancedBufferAttribute
in float aSize;                 // per instance, in scene units
out vec2 vCorner;

void main() {
  vec4 view = modelViewMatrix * vec4(aCentre, 1.0);
  view.xy += position.xy * aSize;   // corners spread in view space, so the quad always faces the camera
  vCorner = uv - 0.5;
  gl_Position = projectionMatrix * view;
}
```

**On a page:** points for the data and pixel fields; quads when each particle is a tile of the product's screen (a few hundred flying into their places) or a glyph of the ASCII piece large enough to read.

### Size and round sprites

| Rule | Value and reason |
|---|---|
| Size in scene units | `gl_PointSize = size * projectionMatrix[1][1] * bufferHeight * 0.5 / -view.z` makes `size` a true diameter at any field of view. `PointsMaterial` with `sizeAttenuation` also divides by distance but leaves the field of view out, so its size matches scene units only at 90 degrees |
| Device pixels | `bufferHeight` is the drawing buffer's height, `renderer.domElement.height`, which already includes the ratio; set it on resize |
| A floor | Under about 1.5 device pixels a dot sparkles as it crosses pixel centres: hold the size there and lower its alpha instead |
| Round | `length(gl_PointCoord - 0.5)` against 0.5, with an edge one pixel wide from `fwidth` |
| Hard or soft | Hard dots with `alphaToCoverage` need no sorting; soft glows need blending (below) |

**On a page:** sizes in scene units, so the dots keep their place in the picture as the camera moves with the chapter; hard round dots on any ground.

### Stateful particles

Particles that steer, flock or ride a fluid keep position and velocity as two `GPUComputationRenderer` variables, one texel a particle (a 256 by 256 pair holds 65,536), and the points' vertex shader fetches its own texel. Each step is two passes over the particle textures and then the draw; the picture is the sum of every step, so it needs a loop and cannot be scrubbed.

**Not on a page** unless the brief asks; then as [Simulation](#simulation) says.

### Sorting and blending

| Blending | Order | Ground | Use |
|---|---|---|---|
| Hard dots with `alphaToCoverage: true`, depth written | Any: the depth test decides | Any | The page default; needs `antialias: true` on the renderer |
| `THREE.AdditiveBlending`, `depthWrite: false` | Any | Dark only: light added to white stays white, so the dots vanish on a light page | A glow on a dark tech hero |
| Normal alpha, `transparent: true`, `depthWrite: false` | Back to front for exact colour; three sorts objects by distance, never the points inside one | Any | Small, faint dots of one colour, where order errors do not show |
| Normal alpha with depth written | Wrong: a near sprite drawn first hides those behind it through its own transparent rim | None | Never |

**On a page:** hard dots with `alphaToCoverage` on a light page; additive glow only on a tech kind's dark scene.

### Counts that hold 60 frames a second

| Particles | On a laptop's integrated GPU | Why |
|---|---|---|
| Stateless points, 2 to 6 device pixels | Up to about 100,000 | Little vertex work; together they cover less than the canvas |
| Instanced quads | Up to about 20,000 | Four vertices each, and more area |
| Stateful, in `GPUComputationRenderer` | 16,384 (128 by 128) to 65,536 (256 by 256) | Two compute passes a step, then the draw |
| Soft sprites of 40 device pixels and up | About 3,000 | Their area alone fills a 1512 by 800 canvas at ratio 2 once |

The sum of every sprite's area in device pixels stays under about twice the canvas's pixels (10 million at 1512 by 800 and ratio 2). These are starting points; the frame time decides ([Cost and performance](#cost-and-performance)).

**On a page:** a few thousand to 65,536 stateless points, the count set by the data (one a row, one a place) or by the picture's detail, never raised for density's sake.

## Simulation

A simulation computes each frame from the frame before: velocity carries dye, two chemicals react, cells are born. Its input is time and its picture is its whole history, so it needs a loop, and it cannot run backwards with the scroll. D8 holds every one to five conditions: the brief asks for it; a tech kind; measured at 60 frames a second on integrated graphics; paused off screen, with a visible pause control; the still under reduced motion. Before writing the loop, ask whether the run can be baked and scrubbed ([GPUComputationRenderer](#gpucomputationrenderer)): growth can, flow cannot.

| Technique | What it draws | Cost a step | On a page |
|---|---|---|---|
| Stable fluids | Dye pushed round by a velocity field the pointer stirs | About 25 small passes (20 of them pressure) on a 128 by 72 grid, one dye pass at 512 by 288 | Only when asked: a tech hero the pointer stirs, settling within 2 s |
| Reaction-diffusion | Spots, stripes or coral from two chemicals | One pass of 9 fetches; 8 to 16 steps a frame live; thousands to grow a pattern | When asked: baked and scrubbed; live only on a tech kind |
| Cellular automata | Cells born and dying by a rule over their neighbours | One pass of 9 fetches | When asked: baked growth, or 8 to 12 steps a second |
| Springs and cloth | A sheet or net that hangs, folds and recoils | Two passes plus 4 to 10 constraint passes | Not on a page |
| N-body | Bodies pulled by every other body | N squared: 4,096 bodies make 16.8 million pairs a step | Not on a page |

### A compact stable-fluids solver

Velocity lives in a small half-float grid, dye (colour) in a larger one. A step advects the velocity by itself, adds the pointer's push, measures how much the field spreads or gathers at each cell (divergence), solves for the pressure that cancels it by repeated averaging (Jacobi iterations), and subtracts that pressure's slope (projection) so the flow keeps its volume and curls instead of piling up. Then the dye rides the corrected velocity. Advection traces each cell back along the velocity and samples where its contents came from (semi-Lagrangian): it smooths at any time step rather than blowing up.

Every pass as a function; each pass's shader is a `main` that calls one and writes its result:

```glsl
// Velocity is in grid cells a second; uv runs 0 to 1 over the grid.
vec4 advect(sampler2D quantity, sampler2D velocity, vec2 uv, float dt, float keep) {
  vec2 cell = 1.0 / vec2(textureSize(velocity, 0));
  vec2 cameFrom = uv - dt * texture(velocity, uv).xy * cell;
  return texture(quantity, cameFrom) * keep;      // keep under 1 lets the motion die away
}

float sampleX(sampler2D field, ivec2 c) {         // borders act as walls: fetches clamp to the grid
  return texelFetch(field, clamp(c, ivec2(0), textureSize(field, 0) - 1), 0).x;
}
float sampleY(sampler2D field, ivec2 c) {
  return texelFetch(field, clamp(c, ivec2(0), textureSize(field, 0) - 1), 0).y;
}

float divergence(sampler2D velocity, ivec2 c) {
  return 0.5 * (sampleX(velocity, c + ivec2(1, 0)) - sampleX(velocity, c - ivec2(1, 0))
              + sampleY(velocity, c + ivec2(0, 1)) - sampleY(velocity, c - ivec2(0, 1)));
}

float relaxPressure(sampler2D pressure, sampler2D spread, ivec2 c) {   // one Jacobi iteration
  float around = sampleX(pressure, c + ivec2(1, 0)) + sampleX(pressure, c - ivec2(1, 0))
               + sampleX(pressure, c + ivec2(0, 1)) + sampleX(pressure, c - ivec2(0, 1));
  return 0.25 * (around - texelFetch(spread, c, 0).x);
}

vec2 project(sampler2D velocity, sampler2D pressure, ivec2 c) {
  vec2 slope = 0.5 * vec2(sampleX(pressure, c + ivec2(1, 0)) - sampleX(pressure, c - ivec2(1, 0)),
                          sampleX(pressure, c + ivec2(0, 1)) - sampleX(pressure, c - ivec2(0, 1)));
  return texelFetch(velocity, c, 0).xy - slope;
}

vec2 push(vec2 velocity, vec2 uv, vec2 pointer, vec2 force, float radius, float aspect) {
  vec2 gap = (uv - pointer) * vec2(aspect, 1.0);
  return velocity + force * exp(-dot(gap, gap) / radius);
}
```

The order each frame: velocity = `push(advect(velocity, velocity, …))`; spread = `divergence(velocity)`; pressure = `relaxPressure` twenty times through a ping-pong; velocity = `project(velocity, pressure)`; dye = `advect(dye, velocity, …)` plus the pointer's colour; then the scene's material draws the dye into the product's surface, ending in the two colour chunks.

| Rule | Value and reason |
|---|---|
| Two grids | Velocity and pressure at about 128 cells on the long side, dye at 512: the flow's shape is coarse and its colour carries the detail. Cost follows cells times passes |
| Half float *(critical)* | Velocity is signed and pressure unbounded: an 8-bit target clamps both to 0 to 1, and the fluid can only drift one way |
| Iterations | 20 Jacobi passes. Fewer and dye bunches into knots under the pointer; more cost time with no change to see |
| Warm start | Begin each frame's pressure from the last frame's, scaled by about 0.8: it converges in fewer passes |
| Time step | `dt` from the frame's `Timer`, clamped to 1/30 s: a long gap after a hidden tab would fling the dye across the frame |
| Settle | `keep = 0.5 ** (dt / 0.4)` on velocity; the loop stops 2 s after the last push, when a thirtieth of the motion is left |

**On a page:** only when the brief asks, on a tech kind's dark hero the pointer stirs, the dye in the tokens' colours and reading the product's surface; under 2 ms a frame measured, the loop only while the pointer is in play and for 2 s after.

### Reaction-diffusion

Two chemicals share the grid: A is fed in everywhere, B eats A and dies away (the Gray-Scott model). Each step diffuses both by a Laplacian, a weighted difference between a cell and its eight neighbours, and then lets them react. Two numbers pick the pattern: feed 0.0545 with kill 0.062 grows coral; feed 0.0367 with kill 0.0649 grows spots that divide. It is slow: a grid of 256 needs a few thousand steps to fill, hence 8 to 16 steps a drawn frame when live. The step below also records when B first arrives at each cell, so the growth can be baked and scrubbed like the front above:

```ts
export const GROW_PATTERN = /* glsl */ `
  uniform sampler2D uState;   // r: A, g: B, b: the step B first passed 0.25 (4,096 until then)
  uniform float uFeed;        // 0.0545 coral, 0.0367 spots
  uniform float uKill;        // 0.062 coral, 0.0649 spots
  uniform float uStep;

  vec2 chemicals(ivec2 c, ivec2 size) {
    return texelFetch(uState, (c + size) % size, 0).rg;   // the grid wraps at its edges
  }
  void main() {
    ivec2 size = textureSize(uState, 0);
    ivec2 c = ivec2(gl_FragCoord.xy);
    vec4 here = texelFetch(uState, c, 0);
    vec2 sides = chemicals(c + ivec2(1, 0), size) + chemicals(c - ivec2(1, 0), size)
               + chemicals(c + ivec2(0, 1), size) + chemicals(c - ivec2(0, 1), size);
    vec2 corners = chemicals(c + ivec2(1, 1), size) + chemicals(c - ivec2(1, 1), size)
                 + chemicals(c + ivec2(1, -1), size) + chemicals(c - ivec2(1, -1), size);
    vec2 laplacian = 0.2 * sides + 0.05 * corners - here.rg;
    float a = here.r;
    float b = here.g;
    float eaten = a * b * b;
    a += laplacian.x - eaten + uFeed * (1.0 - a);
    b += 0.5 * laplacian.y + eaten - (uKill + uFeed) * b;
    float arrived = (here.b > 4000.0 && b > 0.25) ? uStep : here.b;
    gl_FragColor = vec4(clamp(a, 0.0, 1.0), clamp(b, 0.0, 1.0), arrived, 1.0);
  }`;
```

The start: A at 1 and B at 0 everywhere, B at 1 in a few seeds (the product's own points of interest), the record at 4,096. Making `uFeed` a texture lookup lets the pattern follow a picture: it grows where the D3 asset is light and starves where it is dark.

**On a page:** when the brief asks, and the pattern is the subject's idea (a biology or materials product): baked in slices at load (a few hundred milliseconds of GPU time spread over about a second while the still shows), then revealed by `uProgress` against the record; live only on a tech kind with the loop rules below. Past 2,048 steps the record counts in twos in half float, which a soft edge hides.

### Cellular automata

A grid of cells, each alive or not, updated by a rule over its eight neighbours (in Life a cell is born with three and survives with two or three). The cheapest simulation of all: nine `texelFetch` reads a cell, and 0 or 1 fits an 8-bit target. Its look is discrete and busy, and at 60 steps a second whole regions can blink faster than three times a second.

**On a page:** when the brief asks, as a baked record like the front in [GPUComputationRenderer](#gpucomputationrenderer), which is an automaton; live only stepped 8 to 12 times a second with a low contrast between living and dead cells, so no region flashes.

### Springs and cloth

Masses on a grid, their positions in one texture and their previous positions in another (Verlet integration: next = 2 × now − before + acceleration × dt²), followed by several relaxation passes that move each pair of neighbours back towards its rest distance. A stiff sheet needs more passes, and anything it drapes over needs collision.

**Not on a page:** the quiet scene's fold is a vertex shader bending the plane by `uProgress`, a function with no state, which scrubs both ways; a sheet that hangs and recoils is a demo.

### N-body

Each body adds up the pull of every other, so the work grows with the square of the count. A grid or a tree cuts it down, and neither fits a page's budget.

**Not on a page:** a graph of the brief's real nodes is laid out once on the CPU (a force layout run to rest at build time, or in a worker at load), its positions saved, and the stateless particles above gather to them.

### Running one when the brief asks

```ts
import * as THREE from "three";

/** Steps only on screen, never under reduced motion, and stops on its pause button (aria-pressed). */
export function simulationLoop(
  renderer: THREE.WebGLRenderer,
  host: HTMLElement,
  pause: HTMLButtonElement,
  step: (dt: number) => void,
) {
  const timer = new THREE.Timer();
  timer.connect(document);                       // a hidden tab reads as no time passing
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let onScreen = false;
  let paused = false;

  const frame = (now: number) => {
    timer.update(now);
    step(Math.min(timer.getDelta(), 1 / 30));    // a long gap becomes one short step
  };
  const sync = () => {
    renderer.setAnimationLoop(onScreen && !paused && !reduce.matches ? frame : null);
    pause.setAttribute("aria-pressed", String(paused));
  };
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  seen.observe(host);
  pause.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  reduce.addEventListener("change", sync);

  return () => {
    seen.disconnect();
    reduce.removeEventListener("change", sync);
    renderer.setAnimationLoop(null);
    timer.dispose();
  };
}
```

- **The still under reduced motion.** The scene's mount already keeps it off the page under reduced motion ([Three.js](threejs.md#the-pages-scene)); the listener here covers the setting changing while the page is open.
- **The pause control is always there** for a simulation that moves past five seconds (M12): beside the canvas, visible, labelled, with `aria-pressed`.
- **Measured.** Frame time with the loop running, at 1512 by 800 on integrated graphics, in the report.

**On a page:** the one loop a brief-asked simulation gets, mounted only behind the scene's media query, with its pause button beside the canvas.

## Post-processing passes

The chain itself (`RenderPass` first, `OutputPass` last, glow by threshold, the heavy passes and their cheaper stand-ins) is in [Three.js](threejs.md#post-processing). This section is the pass written for the page and the price of every pass at the page's size.

**An effect on one object belongs in its material, not in a pass.** A material shades only the pixels its object covers and needs no target; a pass shades the whole frame and needs the composer's two targets: 116 MB at 1512 by 800 and ratio 2, more than the scene's whole memory budget, and 36 MB at the canvas cap of about 1.5 megapixels. A pass is right only for what must reach everything in the frame: a grade, a lens, edge smoothing.

### A pass written for the page

`ShaderPass` (from `three/addons/postprocessing/ShaderPass.js`) feeds the previous pass's picture to the uniform `tDiffuse`. Hand it a `ShaderMaterial` you made, not a plain `{ uniforms, vertexShader, fragmentShader }` object: a plain object's uniforms are cloned, so a token colour or the timeline's uniform you hold a reference to stops reaching the pass.

The grade below maps the frame's light onto three of the page's tokens, mixed in OKLab ([Colour in a shader](#colour-in-a-shader)), darkens the corners a little, and is pushed in by the scroll. A grain in display values follows `OutputPass`.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const frameVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

/** The frame's light mapped onto three tokens; uAmount comes from the scroll. Linear light, before OutputPass. */
export const gradeToTokens = new THREE.ShaderMaterial({
  uniforms: {
    tDiffuse: { value: null },
    uShadow: { value: new THREE.Color("#0d1424") },  // the page's tokens, converted to linear by THREE.Color
    uMiddle: { value: new THREE.Color("#3a5bd9") },
    uLight: { value: new THREE.Color("#f4f1ea") },
    uAmount: { value: 0 },
    uCorners: { value: 0.2 },
  },
  vertexShader: frameVertex,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec3 uShadow;
    uniform vec3 uMiddle;
    uniform vec3 uLight;
    uniform float uAmount;
    uniform float uCorners;
    varying vec2 vUv;

    vec3 toOklab(vec3 c) {
      vec3 lms = mat3(0.4122214708, 0.2119034982, 0.0883024619,
                      0.5363325363, 0.6806995451, 0.2817188376,
                      0.0514459929, 0.1073969566, 0.6299787005) * c;
      lms = pow(max(lms, vec3(0.0)), vec3(1.0 / 3.0));
      return mat3(0.2104542553, 1.9779984951, 0.0259040371,
                  0.7936177850, -2.4285922050, 0.7827717662,
                  -0.0040720468, 0.4505937099, -0.8086757660) * lms;
    }
    vec3 fromOklab(vec3 lab) {
      vec3 lms = mat3(1.0, 1.0, 1.0,
                      0.3963377774, -0.1055613458, -0.0894841775,
                      0.2158037573, -0.0638541728, -1.2914855480) * lab;
      lms = lms * lms * lms;
      return mat3(4.0767416621, -1.2684380046, -0.0041960863,
                  -3.3077115913, 2.6097574011, -0.7034186147,
                  0.2309699292, -0.3413193965, 1.7076147010) * lms;
    }

    void main() {
      vec4 frame = texture(tDiffuse, vUv);
      float light = dot(frame.rgb, vec3(0.2126, 0.7152, 0.0722));
      float t = pow(clamp(light, 0.0, 1.0), 1.0 / 2.2);    // even steps to the eye, not to the meter
      vec3 lab = t < 0.5
        ? mix(toOklab(uShadow), toOklab(uMiddle), t * 2.0)
        : mix(toOklab(uMiddle), toOklab(uLight), t * 2.0 - 1.0);
      vec3 graded = mix(frame.rgb, max(fromOklab(lab), 0.0), uAmount);
      vec2 fromCentre = vUv - 0.5;
      graded *= 1.0 - uCorners * smoothstep(0.1, 0.5, dot(fromCentre, fromCentre));
      gl_FragColor = vec4(graded, frame.a);
    }`,
});

/** A fixed grain in display values, after OutputPass: it never moves, so it never flickers, and it breaks banding. */
export const paperGrain = new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: null }, uStrength: { value: 0.03 } },
  vertexShader: frameVertex,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    varying vec2 vUv;
    float speck(uvec2 p) {
      uint h = p.x * 0x8da6b343u ^ p.y * 0xd8163841u;
      h ^= h >> 16; h *= 0x7feb352du; h ^= h >> 15; h *= 0x846ca68bu; h ^= h >> 16;
      return float(h) / 4294967295.0;
    }
    void main() {
      vec4 frame = texture(tDiffuse, vUv);
      gl_FragColor = vec4(frame.rgb + (speck(uvec2(gl_FragCoord.xy)) - 0.5) * uStrength, frame.a);
    }`,
});

export function pageComposer(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, chapter: Element) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new ShaderPass(gradeToTokens));   // linear light
  composer.addPass(new OutputPass());                 // tone mapping and sRGB, once
  composer.addPass(new ShaderPass(paperGrain));       // display values, like FXAA
  gsap.timeline({
    scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: 1 },
    onUpdate: () => composer.render(),
  }).fromTo(gradeToTokens.uniforms.uAmount, { value: 0 }, { value: 0.8, ease: "none" });
  return composer;
}
```

| Rule | Value and reason |
|---|---|
| Order *(critical)* | `RenderPass`; then what works in linear light (a grade, bloom, `SMAAPass`); then `OutputPass`; then only what is meant for display values (`FXAAPass`, grain). The last enabled pass draws to the canvas by itself |
| No chunks in a pass | A pass's fragment shader omits the tone-mapping and colour-space chunks. Between passes they do nothing (a target is bound); in a pass that draws to the canvas after `OutputPass` they encode a second time and lighten every mid-tone |
| Live uniforms | A `ShaderMaterial` handed to `ShaderPass` keeps its uniforms; a plain shader object's are cloned |
| Another input name | `tDiffuse` is the default; a material that reads another name passes it as `ShaderPass`'s second argument |
| Grade, not repaint | `uAmount` under 1 where the product's real screens are in the frame: at 1 everything becomes three colours and the screens lose their own |
| Vignette | Inside the grade, as above, never a pass of its own; with no grade, a CSS radial gradient over the canvas costs nothing |
| Grain | Fixed to the screen (hashed from `gl_FragCoord`), 2 to 4% in display values. A grain that changes each drawn frame shimmers whenever the page scrolls |

**On a page:** a composer only when the look must reach the whole frame; then the grade to the tokens is usually its one custom pass, scrubbed with the chapter. On a phone, none.

### Bloom, with restraint

`UnrealBloomPass(resolution, strength, radius, threshold)` (from `three/addons/postprocessing/UnrealBloomPass.js`) blurs what is brighter than the threshold and adds it back. With the threshold at 1, only values the half-float buffers carry above 1 glow, so the parts meant to glow are pushed there ([Three.js](threejs.md#post-processing)).

- **Dark grounds only.** On a light page a glow lightens what is already light and reads as haze.
- **The product's own light:** a status lamp, the light a screen gives off, a signal passing through the pipeline's stages. Never text drawn in the scene, never the whole frame.
- **Strength 0.2 to 0.6,** tweened by the chapter's timeline so the glow arrives with the section that names it.
- **Its cost:** 13 draws (a bright pass and five blur levels from half resolution down, then a blend at full size), about two frames' worth of shading and 35 MB of half-float targets at 1512 by 800 and ratio 2.

**On a page:** a tech kind's dark scene, one bloom, measured, none on a phone.

### Tone mapping and brand colours

| Mapping | What it does to colour | On a page |
|---|---|---|
| None (`THREE.NoToneMapping`, or `toneMapped: false` on the material) | Linear values reach the screen as they are, only encoded: a token in is the token on screen | Every unlit shader that draws tokens or D3's assets: the default |
| `THREE.NeutralToneMapping` | Nearly no change below a knee; highlights roll off towards white. Built so a product's base colour survives | A lit product or tech scene where a brand colour must read as itself |
| `THREE.AgXToneMapping` | Soft highlights that pale towards white; saturated colours come out duller | A bright, contrasty lit scene; check the brand colour against the CSS |
| `THREE.ACESFilmicToneMapping` | Film contrast; bright saturated colours shift hue (a blue drifts towards violet, a red towards orange) | A cinematic dark hero where the exact brand colour does not matter |

- **Inside a composer `toneMapped: false` exempts nothing:** the scene renders linear into the composer's targets and `OutputPass` maps the whole frame. A page with token-exact grounds and a composer uses `NeutralToneMapping` or none.
- **Check by eye and by number:** a plane of the brand colour, unlit, beside the same colour in CSS; read both pixels from a screenshot.
- **`renderer.toneMappingExposure`** scales the light before the curve; 1 unless a lit scene is measured too dark or too bright.

**On a page:** none for the quiet scene and every unlit token shader; `NeutralToneMapping` for a lit product or tech scene; ACES or AgX only where the brief accepts the brand colour moving.

### Depth of field and motion blur

**Depth of field** with `BokehPass` draws the scene's depth again and blurs the frame by it: a second render and a wide blur everywhere. A scene of flat planes (the product's screens at different depths) gets the same look without a pass: each plane reads its own texture from a smaller mip level the further it is from the focus, and the timeline moves the focus.

```glsl
in float vDepth;              // the vertex shader writes -(modelViewMatrix * vec4(position, 1.0)).z
uniform float uFocus;         // the view-space distance in focus, tweened by the chapter

void main() {
  float blur = clamp(abs(vDepth - uFocus) * 1.5, 0.0, 3.0);   // mip levels; 3 is an eighth of the size
  fragColor = textureLod(uMap, vUv, blur);
  // in the ShaderMaterial: gl_FragColor, then the tone-mapping and colour-space chunks
}
```

The texture needs mipmaps (the default for a loaded image); past level 3 the blocks show.

**On a page:** the pinned chapter's planes on a tech kind, the focus pulled from one screen to the next as each band arrives, at no cost beyond the fetch. `BokehPass` itself: rarely, measured.

**Motion blur** needs a velocity buffer (how far each pixel moved since the last frame, which means drawing the scene again with last frame's matrices) and a blur along it. Scroll-driven motion is slow and the eye follows it, so the blur only reads as softness.

**Not on a page.**

### Anti-aliasing: passes or samples

| Method | How | Cost at 1512 by 800, ratio 2 | Use |
|---|---|---|---|
| `antialias: true` on the renderer | Multisampling of geometry edges on the canvas | Small, no pass | The default without a composer |
| `renderer.setEffects([…])` with `outputBufferType: THREE.HalfFloatType` | One multisampled scene buffer, then plain buffers for the passes ([Three.js](threejs.md#post-processing)) | One multisampled target, not two | The lighter way to keep `antialias` under one or two passes |
| `samples: 4` on the composer's target | Multisampling inside the chain; the composer clones the target, so both carry samples | About 540 MB at this size | Never at ratio 2; at 1.5 measured |
| `SMAAPass` | Finds edges, weighs them, blends: three draws, before `OutputPass` | About 2 to 3 ms and 77 MB of targets | Sharp edges in a composer, texture detail kept |
| `FXAAPass` | One pass after `OutputPass` that softens every contrast step | About 1 ms | Not over the product's screens: it blurs the text in them |
| Inside the shader | `fwidth` edges on what the shader draws ([Writing GLSL ES 3.00](#writing-glsl-es-300)) | None | Always: no pass smooths aliasing inside a texture or a noise |

**On a page:** `antialias: true` and no pass; with a composer, `SMAAPass`, or `setEffects` to keep the samples.

### The cost of each pass at 1512 by 800, pixel ratio 2

Each full-frame pass shades 4.84 million pixels. One that reads a half-float texel and writes one moves about 77 MB; a laptop's integrated graphics moves around 60 GB a second, shared with the processor, so a pass costs about 1 ms before its arithmetic. The scene's whole budget is about 8 ms of the 16.7 ms frame ([Three.js](threejs.md#performance)).

| Pass | Draws | Frames of shading | Targets it adds | Expect on integrated graphics |
|---|---|---|---|---|
| The composer with `RenderPass` | The scene | None beyond the scene | Two half-float with depth: 116 MB | The scene's own cost |
| A custom `ShaderPass` (the grade) | 1 | 1 | None | About 1 ms |
| `OutputPass` | 1 | 1 | None | About 1 ms |
| Grain or `FXAAPass` after it | 1 | 1 | None | About 1 ms |
| `SMAAPass` | 3 | About 2 | Two half-float: 77 MB | About 2 to 3 ms |
| `UnrealBloomPass` | 13 | About 2 | 35 MB | About 2 to 4 ms |
| `AfterimagePass` | 2 | 2 | Two half-float: 77 MB | About 2 ms |
| `BokehPass` | The scene again, then 1 | The scene plus a wide blur | Half float with depth: 58 MB | 3 ms and more |

- **At ratio 1.5** each pass costs a little over half as much (2.7 million pixels); at the canvas cap of about 1.5 megapixels, about a third.
- **Two passes at most** between `RenderPass` and `OutputPass` *(critical)*, as [Three.js](threejs.md#post-processing) says: with the scene's own work, the grade and `OutputPass` already spend about 2 ms.
- **Measured, not assumed:** these are what the arithmetic predicts; the report gives the frame time with and without the composer.

**On a page:** the scene, its material's own shader and `renderer.render()` cost nothing on this table; a composer earns its 2 ms and 116 MB only when the whole frame needs the look.

## Cost and performance

A shader is paid for per pixel, on every frame it draws: **pixels × work per pixel × passes**. Cut the largest term first, and measure before and after. The page-wide limits are in [Performance](performance.md#canvas-webgl-and-shader-cost) and the scene's in [Three.js](threejs.md#performance); this section prices the shader inside them.

**The cost model**

| Frame (CSS px) | Ratio | Drawing buffer | Megapixels | Against the 1.5 MP ceiling |
|---|---|---|---|---|
| 1512 × 800 | 1.5 | 2268 × 1200 | 2.72 | 1.8 times over |
| 1512 × 800 | 2 | 3024 × 1600 | 4.84 | 3.2 times over |
| 1440 × 760 | 1.5 | 2160 × 1140 | 2.46 | 1.6 times over |
| 1440 × 760 | 2 | 2880 × 1520 | 4.38 | 2.9 times over |

- **A canvas as large as the frame never reaches ratio 2.** The ceiling holds 1512 by 800 to a ratio of about 1.11 (1,684 by 891) and 1440 by 760 to about 1.17. A pinned chapter's frame of 1200 by 680 reaches it at 1.36, a hero column of 700 by 640 at 1.83 (`fitRenderer`, [Three.js](threejs.md#renderer-colour-and-the-frame)).
- **Work, counted roughly:** an add, a multiply or a fused multiply-add is one operation; `sin`, `exp`, `pow`, `sqrt` and a division about four each.

| Shader | Operations a pixel | 1512 × 800 at ratio 2, 60 frames | At the ceiling | At half resolution |
|---|---|---|---|---|
| A token gradient bent by 5 octaves of value noise | about 250 | 73 billion a second | 23 billion | 4.5 billion |
| A march: 64 steps of a 25-operation distance, a 4-sample normal, shading | about 1,900 | 552 billion | 171 billion | 34 billion |

- **What the hardware gives,** in the same unit (data sheets quote twice these, counting a fused multiply-add as two). Older integrated laptop graphics peak near 200 billion operations a second, and a branching shader gets about half; Apple's M-series integrated graphics start near 1.3 trillion; a mid-range phone has 0.15 to 0.5 trillion. The scene may spend 8 ms of the 16.7 ms frame ([Three.js](threejs.md#performance)): about 50 billion a second on the weakest laptop. The noise ground fits at the ceiling, the march only at half resolution: D8's limits come from this sum. Use it to choose between designs; the frame time comes from measuring.
- **Passes cost bandwidth.** A half-float target at 1.5 MP holds 12 MB; written and read once a frame, that is 1.4 GB a second through memory the integrated GPU shares with the processor.

**Resolution scaling**

*Half resolution* is half the frame's CSS width and half its height, a quarter of a sample per CSS pixel whatever the ratio: 756 by 400 (0.30 MP) for a 1512 by 800 frame. *Two-thirds* is 1008 by 533 (0.54 MP).

| Rule | Value and reason |
|---|---|
| Which scale | Half for soft fields (fog, noise, glow, a blur, a marched form with no fine edge); two-thirds for an edge the eye follows; the full ratio for cheap 2D work |
| Cells stay crisp | A dither or halftone draws one pixel per cell and scales up with `NearestFilter`: cheaper and sharper |
| Canvas or target | The shader is the whole scene: lower the canvas's ratio and let CSS stretch it. Something crisp shares the frame: draw the effect into a target (the one extra D8 allows) and composite it |
| The target | `HalfFloatType`, since linear values in 8 bits band in the darks; `uResolution` holds the target's size, or patterns shift as quality steps down |

```ts
import * as THREE from "three";

/** Draws one material into a target at a fraction of the frame, then shows it full size. */
export function scaledEffect(renderer: THREE.WebGLRenderer, material: THREE.ShaderMaterial) {
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.PlaneGeometry(2, 2);
  const present = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: target.texture } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        gl_FragColor = texture(uMap, vUv);   // linear filtering does the upscale
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const effect = new THREE.Scene().add(new THREE.Mesh(quad, material));
  const shown = new THREE.Scene().add(new THREE.Mesh(quad, present));
  return {
    scenes: [effect, shown], // compile both before the first frame
    camera,
    resize(cssWidth: number, cssHeight: number, scale: number) {
      target.setSize(Math.max(1, Math.round(cssWidth * scale)), Math.max(1, Math.round(cssHeight * scale)));
      material.uniforms.uResolution.value.set(target.width, target.height);
    },
    draw() {
      renderer.setRenderTarget(target);
      renderer.render(effect, camera);
      renderer.setRenderTarget(null);
      renderer.render(shown, camera);
    },
    dispose: () => [target, quad, present].forEach((item) => item.dispose()),
  };
}
```

**On a page:** a tech kind's marched structure at half (D8), its refracted screenshot at two-thirds; a quiet scene's gradient behind fluted glass at the full ratio (a few reads, no loop); an ASCII piece's dither at one pixel per cell.

**Capping pixel ratio**

- **2 at most, then the ceiling** *(critical)*: a 3× phone at its own ratio shades 2.25 times the pixels of 2× for nothing anyone sees.
- **1.5 for a large animating shader:** 44% fewer pixels than 2, rarely visible in a soft field.
- **`uDpr` is `renderer.getPixelRatio()`,** never `devicePixelRatio`, so a line sized in CSS pixels keeps its width when the ratio steps down.

**On a page:** every scene, every kind; the governor below lowers the cap further when frames run long.

**Loop bounds and early exits**

| Rule | Value and reason |
|---|---|
| A fixed ceiling on every loop *(critical)* | A loop whose length depends on data can run away. On Windows a draw that holds the GPU for about 2 s resets the driver, and every WebGL context in the browser is lost |
| Count by a uniform | `uSteps`, `uOctaves`: lowered with no recompile, and never unrolled by the Windows compiler, which cannot see the count |
| Bound, then march | A sphere test sends the rays that miss home together; misses come in large regions, so the saving is real |
| Exit early | On a hit, with a threshold that grows with distance (`d < 0.001 * t`); on leaving the bound; once a volume's opacity passes 0.98 |
| No loop in a loop | A 16-step shadow inside each of 64 steps is 1,024 evaluations a pixel; shadows and occlusion start once, from the hit |

```glsl
uniform int uSteps;   // 64 at most; the governor lowers it
uniform mat3 uTurn;   // the panel's rotation, set from uProgress in JavaScript

const vec3 TETRA[4] = vec3[4] (vec3(1, -1, -1), vec3(-1, -1, 1), vec3(-1, 1, -1), vec3(1, 1, 1));

float panel(vec3 p) {   // the product's screen as a thin rounded slab
  vec3 q = abs(uTurn * p) - vec3(0.62, 0.38, 0.03);
  float outside = length(max(q, 0.0));
  float inside = min(max(max(q.x, q.y), q.z), 0.0);
  return outside + inside - 0.02;
}

vec2 enterLeave(vec3 eye, vec3 ray, float radius) {   // a miss returns entry > exit
  float b = dot(eye, ray);
  float h = b * b - dot(eye, eye) + radius * radius;
  if (h < 0.0) return vec2(1.0, 0.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  vec3 eye = vec3(0.0, 0.0, 2.4);
  vec3 ray = normalize(vec3(p, -1.6));
  vec2 span = enterLeave(eye, ray, 0.8);
  vec3 colour = uColorA;
  if (span.x < span.y && span.y > 0.0) {   // misses skip the loop in whole regions
    float t = max(span.x, 0.0);
    for (int i = 0; i < uSteps; i++) {
      float d = panel(eye + ray * t);
      if (d < 0.001 * t) {
        vec3 hit = eye + ray * t;
        vec3 n = vec3(0.0);
        // a start the compiler cannot know keeps one copy of panel() instead of four
        for (int k = min(uSteps, 0); k < 4; k++) n += TETRA[k] * panel(hit + TETRA[k] * 0.0007);
        colour = mix(uColorA, uColorB, 0.5 + 0.5 * normalize(n).z);
        break;
      }
      t += d;
      if (t > span.y) break;   // left the bound: nothing further to find
    }
  }
  fragColor = vec4(colour, 1.0);
}
```

**On a page:** every distance-shape scene on a tech kind, bounded, counted by `uSteps`, its shadow and occlusion outside the march.

**Branching**

Pixels are shaded in groups (8 to 64 at a time by GPU, always in 2 × 2 quads so derivatives work), and a group moves at the pace of its slowest member. An early exit saves time only where the neighbours exit too, which is why a march's cost sits on its silhouette, where grazing rays run to the ceiling.

| Branch on | Cost and use |
|---|---|
| A uniform or a `#define` | Nearly nothing: every pixel agrees. A define removes the code but recompiles when changed, so it suits a quality tier fixed at mount |
| A value that holds over large areas | Paid only along the borders where groups split: skipping the march outside the bound |
| A value that flips from pixel to pixel | The group runs both sides: keep both cheap |
| `mix` and `step` in place of `if` | Both sides always run: only for a few operations, never to replace a branch that skips a march |

`discard` is dear on tile-based GPUs (every phone, Apple's laptops): it switches off their hidden-surface removal for that material. One dissolving plane is fine; a stack of them is not.

**On a page:** a dissolve on one plane, driven by `uProgress` (tech kinds); a quiet scene needs no per-pixel branch.

**Texture fetches and dependent reads**

- **Reads are cheap until they scatter.** Neighbouring pixels reading neighbouring texels stay in the cache; a refraction that throws coordinates far apart misses it. Keep offsets to a few percent of the image.
- **A dependent read waits.** A read whose coordinate comes from another read (a displacement or flow map) starts only when the first returns. Two in a chain are fine; three add delay.
- **Mipmaps for anything drawn smaller than its file,** or it reads scattered texels and shimmers in motion. A loaded `Texture` has them by default; a render target does not.
- **A noise image beats noise maths** where the noise is fixed: one read of a 256 by 256 tileable image (`RepeatWrapping`, `NoColorSpace`) replaces some 50 operations an octave. Four masks packed in one RGBA image are one read.

**On a page:** fluted glass over a Devault gradient reads it 2 to 5 times a pixel, with small offsets; a screenshot seen through a lens takes one read per colour channel for its fringe.

**Precision on phones**

Desktop GPUs compute `mediump` as `highp`, so a precision fault never shows on the laptop. On a phone `mediump` is often a 16-bit float with about three significant digits: a coordinate near 40 moves in steps of 0.03, a time of 600 s in steps of 0.5 s. Three compiles a `ShaderMaterial` at `highp` by default (`material.precision` changes one).

| Value | Precision and reason |
|---|---|
| Positions, scaled UVs, ray distances, sums in a loop | `highp`: rounding grows with the value and builds up over steps |
| Hash inputs and lattice coordinates | An integer hash: `fract(sin(x) * big)` depends on each GPU's `sin` of a large number, and repeats or freezes on some phones |
| Time | `uProgress` from 0 to 1, which the house's scroll rule gives for free |
| Colours and weights | `mediump` for a temporary, once a phone measurement asks for the speed |

```glsl
// integer maths is exact on every GPU, so the pattern is the same on all of them
uint scramble(uint x) {
  x ^= x >> 16; x *= 0x7feb352du;
  x ^= x >> 15; x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

float cellValue(ivec2 cell) {   // a negative cell keeps its bit pattern as uint
  return float(scramble(uint(cell.x) * 1973u ^ uint(cell.y) * 9277u)) / 4294967295.0;
}
```

**On a page:** a quiet scene's halftone or dither cells take their randomness from the integer hash, so a phone (once measured, E7) draws the laptop's pattern.

**Overdraw and transparent layers**

- **Each transparent layer shades its pixels again,** and blending reads each one back: three full-frame layers of an ASCII piece parting in depth cost three planes plus the blend. Crop layers to their content, keep the back one opaque, give the rest `depthWrite: false`.
- **Multisampling pays at every edge:** `antialias: false` for a full-frame shader plane ([Three.js](threejs.md#renderer-colour-and-the-frame)); a distance shape draws its own soft edge with `fwidth`.
- **The canvas is composited over the page** (transparent by the house rule): a fixed cost, and no reason to stack layers inside it.

**On a page:** a quiet scene's layered ASCII piece has three layers at most; a fold of the gradient is one plane.

**A budget per technique**

House limits for the page's one scene. Phones get the still unless the scene was measured holding 60 frames a second on a mid-range phone (E7).

| Technique | Laptop integrated GPU | Phone, once measured |
|---|---|---|
| Pixel ratio | 2, then the 1.5 MP ceiling; 1.5 for a large animating shader | 1.5, the same ceiling |
| March steps | 64 at half resolution (D8) | 32 at half resolution |
| Shadow steps | 16, once from the hit | None: light by the normal |
| Occlusion samples | 5 | 3 |
| Noise octaves | 5 (D8) | 3 |
| Noise calls a pixel, warps included | 12 | 6 |
| Distance evaluations a pixel, all loops together | 90 | 40 |
| Blur taps | 9 a pass, two passes, at half resolution | 5 a pass, at quarter resolution |
| Texture reads a pixel | 16 | 8 |
| Particles from a static buffer | 50,000 points of 2 to 3 px, or 10,000 soft sprites up to 12 px | 20,000 points, or 3,000 sprites |
| Render targets beyond the canvas | 1 (D8); a simulation's pair only when the brief asks | 1, half-float, at half resolution |
| The scene's GPU time | 8 ms a frame | 8 ms a frame |

**How to measure**

| Rule | Value and reason |
|---|---|
| `performance.now()` around `render()` | The processor's share only: issuing the calls. The GPU works afterwards, so a small number here says nothing about the shader |
| GPU time | `EXT_disjoint_timer_query_webgl2` where present (desktop Chrome and Edge; others may return `null`). Results arrive a few frames late and are void when `GPU_DISJOINT_EXT` reads true. Under WebGPU, `trackTimestamp: true`, then `await renderer.resolveTimestampsAsync(THREE.TimestampQuery.RENDER)` gives the last frame's GPU milliseconds |
| Late frames | The visitor's measure. Log `requestAnimationFrame` times through a scrub, slow and then a hard flick, on the integrated GPU; an interval over 1.5 times the median is late. The performance panel's frames track shows the same |

```ts
import * as THREE from "three";

/** Development only: logs CPU time per draw and, where the timer extension exists, GPU time. */
export function timedDraw(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  const waiting: WebGLQuery[] = [];

  return function draw() {
    const query = timer ? gl.createQuery() : null;
    const start = performance.now();
    if (timer && query) gl.beginQuery(timer.TIME_ELAPSED_EXT, query);
    renderer.render(scene, camera);
    if (timer && query) {
      gl.endQuery(timer.TIME_ELAPSED_EXT);
      waiting.push(query);
    }
    console.debug(`CPU ${(performance.now() - start).toFixed(2)} ms`);
    while (timer && waiting.length > 0 && gl.getQueryParameter(waiting[0], gl.QUERY_RESULT_AVAILABLE)) {
      const done = waiting.shift() as WebGLQuery; // from a draw a few frames back
      const disturbed = gl.getParameter(timer.GPU_DISJOINT_EXT);
      if (!disturbed) console.debug(`GPU ${(gl.getQueryParameter(done, gl.QUERY_RESULT) / 1e6).toFixed(2)} ms`);
      gl.deleteQuery(done);
    }
  };
}
```

**Adapting quality at run time**

- **The order:** pixel ratio, then the effect's own scale, then steps and octaves, then the still ([Performance](performance.md#canvas-webgl-and-shader-cost)).
- **Only consecutive draws count.** A scene drawn on demand rests between scrolls; a gap over 50 ms is a rest, not a frame.
- **Twenty long frames in a row** (over 22 ms) before a step: one is a garbage collection, twenty is the GPU.
- **Down only.** A picture that sharpens and softens by turns is worse than one that stays soft.

```ts
type Rung = { ratio: number; scale: number; steps: number; octaves: number };

const LADDER: Rung[] = [
  { ratio: 2, scale: 1, steps: 64, octaves: 5 },
  { ratio: 1.5, scale: 1, steps: 64, octaves: 5 },
  { ratio: 1, scale: 1, steps: 64, octaves: 5 },
  { ratio: 1, scale: 0.67, steps: 48, octaves: 4 },
  { ratio: 1, scale: 0.5, steps: 32, octaves: 3 },
];

/** Call after each draw with performance.now(). `scale` multiplies the effect's own; steps and octaves are uniforms. */
export function qualityGovernor(apply: (rung: Rung) => void, giveUp: () => void) {
  let index = 0;
  let longRun = 0;
  let last = 0;
  apply(LADDER[0]);
  return (now: number) => {
    const gap = now - last;
    last = now;
    if (gap > 50) return; // the first draw after a rest
    longRun = gap > 22 ? longRun + 1 : 0;
    if (longRun < 20) return;
    longRun = 0;
    index += 1;
    if (index < LADDER.length) apply(LADDER[index]);
    else giveUp(); // the still is the picture for the rest of the visit
  };
}
```

**On a page:** measured with `timedDraw` on the integrated GPU before it ships (then removed); the governor ships with any scene that marches or layers, and a quiet scene's single plane keeps only its last rung, the still.

**Drawing on demand**

A still page spends nothing *(critical)*: no `setAnimationLoop`, no frame loop, no `uTime`. The timeline's `onUpdate` draws, already inside the frame; a resize, a texture arriving or a pointer moving asks for one draw in the next frame, and a pointer that eases keeps asking until it settles.

```ts
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function drawOnScroll(draw: () => void, material: THREE.ShaderMaterial, chapter: HTMLElement) {
  let queued = false;
  const requestDraw = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      draw();
    });
  };
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: chapter, start: "top top", end: "+=200%", pin: true, scrub: 1 },
    onUpdate: draw, // GSAP runs this inside the frame: draw now, not a frame later
  });
  timeline.to(material.uniforms.uProgress, { value: 1, ease: "none" });
  return { requestDraw, dispose: () => timeline.kill() };
}
```

`scrub: 1` draws for about a second after the scroll stops while the playhead catches up, then nothing draws, on screen or off. To check, read `renderer.info.render.frame` twice, 2 s apart, with the page at rest: the numbers match.

**On a page:** every scene, every kind (D6, D8); the page's one loop is the animated gradient video elsewhere (M12).

## Failure and fallback

A shader fails in ways a visitor sees as an empty box, a frozen scroll or a flash. Every failure ends on the still, captured from the scene and in the markup under the canvas from the first paint ([Three.js](threejs.md#the-pages-scene)).

**Compile time and its traps**

On Windows, Chrome and Edge translate GLSL through ANGLE into HLSL and compile it with Direct3D's compiler; on a Mac, Chrome and Safari translate it to Metal. The Direct3D compiler inlines every call and may unroll any loop whose count it can see, so compile time grows with each copy.

| Trap | Fix |
|---|---|
| A helper called from many places (one called 16 times took 40 s, [Scroll and 3D](scroll-3d.md#shaders)) | The distance function called from three places at most; repeated calls gathered into one loop |
| A constant loop count: 64 steps can become 64 copies | Count it by a uniform |
| A loop inside a loop: the copies multiply | Shadows and occlusion start once, from the hit |
| The normal's four samples: four copies of the distance | A loop of four from a start the compiler cannot know (`min(uSteps, 0)`) |
| Many `defines` combinations, each a program compiled on first use | One program, varied by uniforms |
| A long shader, worst on a first visit on Windows | A few hundred lines; time the compile in a fresh browser profile, since browsers cache programs by source |

**Warming shaders before the first scroll**

- **Compile under the still:** `await renderer.compileAsync(scene, camera)` before the canvas shows. With `KHR_parallel_shader_compile` (most desktop browsers) the driver compiles off the main thread and three polls until every program is ready; without it, the first use may still block.
- **Every scene that draws** (a composite quad has its own: `scenes` in `scaledEffect`), then one hidden frame, so textures upload and targets allocate before the fade.
- **Nothing the scroll reaches needs a new program:** no change to `defines`, `transparent`, `side` or a map in `onUpdate` ([Three.js](threejs.md#performance)).
- **Start early:** the scene mounts half a screen before its box, so the compile overlaps the reading of the section above.

**When the shader does not compile**

A program that fails to compile or link draws nothing, and a canvas already faded in shows an empty box over the still. So the canvas fades in only after a first frame in which every program ran.

| Rule | Value and reason |
|---|---|
| `renderer.debug.onShaderError` sets a flag | It replaces three's console report, so log the info logs yourself |
| `renderer.info.programs` | After first use each program carries `diagnostics.runnable`: a second net |
| Keep `checkShaderErrors` on *(critical)* | The fallback depends on it, and after `compileAsync` the check waits for nothing |
| Construction can throw | No WebGL 2, or only a software rasteriser refused by `failIfMajorPerformanceCaveat`: keep the still |

```ts
import * as THREE from "three";

type Built = {
  scenes: THREE.Object3D[];
  camera: THREE.Camera;
  draw: () => void;
  rebuild: () => void; // refill data textures and re-render baked targets
  dispose: () => void;
};

/** The still is an <img> under the canvas; CSS fades the canvas in while [data-live] is set. */
export async function mountShader(host: HTMLElement, build: (renderer: THREE.WebGLRenderer) => Built) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, failIfMajorPerformanceCaveat: true });
  } catch {
    return null; // the still stays
  }
  let failed = false;
  renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
    failed = true;
    console.error(gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment));
  };
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);
  const built = build(renderer);

  const warm = async () => {
    for (const scene of built.scenes) await renderer.compileAsync(scene, built.camera);
    built.draw(); // first use: link errors surface here, under the still
    return !failed && (renderer.info.programs ?? []).every((program) => program.diagnostics?.runnable !== false);
  };
  const remove = () => {
    built.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
  if (!(await warm())) {
    remove();
    return null;
  }
  canvas.dataset.live = "";

  canvas.addEventListener("webglcontextlost", () => delete canvas.dataset.live); // the still shows
  canvas.addEventListener("webglcontextrestored", async () => {
    built.rebuild();
    if (await warm()) canvas.dataset.live = "";
  });
  return { draw: built.draw, remove };
}
```

**Lost and restored context**

- **Why:** a phone short of memory, a driver reset (Windows resets a GPU held for about 2 s), too many contexts, a laptop switching graphics chips, a crashed GPU process.
- **What three does:** on `webglcontextlost` it calls `preventDefault()` (so the browser may restore) and `render()` returns at once; on `webglcontextrestored` it rebuilds its state, and geometry, textures and programs upload again on next use from what the page still holds.
- **What only the page brings back:** what lived only on the GPU. A render target's contents (a baked field, a blurred copy, a simulation's state) and any texture whose source was freed after upload. Keep those sources; re-render in `rebuild()`.
- **It may never return:** after repeated resets Chrome can block WebGL for the page, and the still stays for the visit.
- **Test both paths:** `renderer.forceContextLoss()`, then `renderer.forceContextRestore()`; for a real reset, `chrome://gpucrash` in another tab takes every context with it.

**Software renderers**

They run where the GPU is on the browser's blocklist, in virtual machines and remote desktops, and in many headless test browsers. The house refuses them (`failIfMajorPerformanceCaveat: true`, [Three.js](threejs.md#renderer-colour-and-the-frame)): they run 10 to 100 times slower, starve the main thread, and treat undefined code differently from real GPUs.

| Undefined by the specification | Write instead |
|---|---|
| A local read before it is written: zero in software, leftover contents on some GPUs, so flicker | Initialise every variable |
| `normalize(vec3(0.0))`, `x / 0.0`, `sqrt` or `pow` of a negative: a NaN that spreads | `max(length(v), 1e-6)`; `pow(max(x, 0.0), y)` |
| `smoothstep(a, b, x)` with `a >= b`; `clamp` with its bounds reversed | `1.0 - smoothstep(b, a, x)`; ordered bounds |
| `i % n` with a negative `i` | `uint` arithmetic, or `mod()` on floats |
| `texture()` in a branch that differs pixel to pixel: no valid derivatives, a wrong mip | Read before the branch, or `textureLod` / `textureGrad` |

**Reserved words**

A name a strict compiler refuses compiles on one driver and fails on the next ([Scroll and 3D](scroll-3d.md#shaders)). Search each shader for these after every change.

| Kind | Names |
|---|---|
| Keywords and qualifiers | `flat`, `smooth`, `centroid`, `invariant`, `layout`, `precision` |
| Kept for the future by GLSL ES 3.00 | `sample`, `patch`, `filter`, `input`, `output`, `common`, `partition`, `active`, `resource`, `half`, `fixed`, `long`, `short`, `double`, `unsigned`, `cast`, `sizeof`, `namespace`, `using`, `class`, `enum`, `template`, `this`, `interface`, `public`, `static`, `inline`, `goto` |
| Prefixes | Anything starting `gl_`; any name with two underscores in a row |
| Built-in functions | A variable named `length`, `step`, `mix`, `texture` or `distance` hides the function for the rest of its scope |
| Three's own in a `ShaderMaterial` | `position`, `normal`, `uv`, `modelMatrix`, `modelViewMatrix`, `projectionMatrix`, `viewMatrix`, `normalMatrix`, `cameraPosition`, `isOrthographic` ([Three.js](threejs.md#shaders-and-tsl)) |

**Photosensitivity**

| Rule | Value and reason |
|---|---|
| Three flashes a second at most *(critical)* | A flash is a pair of opposite brightness changes of 10% or more, counted when it covers over a quarter of 10 degrees of vision (about 341 by 256 px on a 1024 by 768 screen) or is saturated red ([Accessibility](accessibility.md#motion-autoplay-and-time)) |
| Brightness moves one way across the chapter | The scroll is the clock, and a visitor can run it fast: a swing in a narrow band of progress becomes a flash each time a flick crosses the band. A large area goes dark to light or light to dark, never up and back. `scrub: 1` softens a flick, not a back-and-forth |
| Stripes | High-contrast stripes, more than five light and dark pairs, over a large area, moving or flickering, can trigger seizures in people sensitive to patterns. Keep the contrast low, the area small or the stripes still: fluted glass's ribs are soft lit lines, never black and white bands |
| Never | A strobe, a full-frame inversion, a red that fills the frame and pulses |

**Reduced motion**

The still is the picture *(critical)*. Under `prefers-reduced-motion: reduce` three is never loaded: the mount sits inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`, and if the preference changes mid-visit, matchMedia reverts the timeline and the scene is disposed. The still is the most telling frame, so the idea is seen whole: the screens already refracted, the halftone already resolved, never progress 0.

**A decorative canvas**

`aria-hidden="true"` on the canvas, as `mountShader` sets it; a decorative still has `alt=""`, one that shows the product a plain description ([Three.js](threejs.md#the-pages-scene)). Everything the shader says is in the page's words (a data field's numbers in HTML beside it), and nothing focusable sits inside or behind it.

**On a page:** every scene carries all of it: the still under the canvas, the compile check before the fade, the lost-context path, the reduced-motion gate and the hidden canvas.

## Debugging a shader

A shader has no console and no breakpoint; its only output is colour. Make the colour say what one value is.

**Visual debugging**

| View | Output | A fault looks like |
|---|---|---|
| UVs | `vec3(vUv, 0.0)`: red grows rightwards, green upwards | A dark corner in the wrong place is a flip |
| A grid | Lines where `fract(vUv * 10.0)` passes 0.95 | Cells that are not square: stretching. Bent lines: the warp at work |
| Normals | `n * 0.5 + 0.5` | Facets on a curve: the sample offset is too large; grain: too small |
| Distance | `fract(d * 12.0)`, bands a twelfth of a unit apart | Bands that bunch or vanish: a deformed distance that overstates; step by 0.7 of it |
| Steps | The count over `uSteps`, through a heat ramp | Red edges are normal (grazing rays); red areas never converge |
| Bad values | Magenta where NaN or infinity appears | Speckles, or a region gone black |
| One term | `vec3(term)`, a signed one as `0.5 + 0.5 * term` | A range other than the one expected |

```glsl
#define VIEW 3   // 0 picture, 1 UVs, 2 distance bands, 3 steps, 4 bad values: a define, so none of it ships

uniform int uSteps;

vec3 heat(float x) {   // blue when cheap, green halfway, red at the ceiling
  x = clamp(x, 0.0, 1.0);
  return clamp(vec3(2.0 * x - 1.0, 2.0 * min(x, 1.0 - x), 1.0 - 2.0 * x), 0.0, 1.0);
}

bool notFinite(vec3 v) { return any(isnan(v)) || any(isinf(v)); }

float panel(vec3 p) {
  vec3 q = abs(p) - vec3(0.62, 0.38, 0.03);
  float inside = min(max(max(q.x, q.y), q.z), 0.0);
  return inside + length(max(q, 0.0)) - 0.02;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  vec3 eye = vec3(0.6, 0.4, 2.0);
  vec3 ray = normalize(vec3(p - vec2(0.3, 0.2), -1.5));
  float t = 0.0;
  float d = 1.0;
  int used = uSteps;
  for (int i = 0; i < uSteps; i++) {
    d = panel(eye + ray * t);
    if (d < 0.001 * t) { used = i; break; }
    t += d;
    if (t > 8.0) break;
  }
  vec3 colour = mix(uColorA, uColorB, step(d, 0.01));
#if VIEW == 1
  colour = vec3(vUv, 0.0);
#elif VIEW == 2
  colour = vec3(fract(panel(vec3(p, 0.0)) * 12.0));
#elif VIEW == 3
  colour = heat(float(used) / float(uSteps));
#elif VIEW == 4
  colour = notFinite(colour) ? vec3(1.0, 0.0, 1.0) : colour * 0.3;
#endif
  fragColor = vec4(colour, 1.0);
}
```

In a `ShaderMaterial` the switch is `material.defines = { VIEW: 3 }` with `material.needsUpdate = true`, in development only. Some compilers assume no value is ever NaN and fold `isnan` to false: when the detector stays dark but a region is black, clamp the suspects one at a time (a `max(…, 0.0)` before `sqrt` and `pow`, a floor under each `length` you divide by) and watch which brings the picture back.

**Isolating a term**

1. **A flat token colour first:** it proves the mesh draws, the camera sees it and the output chunks are in place.
2. **Then the inputs:** the UVs, each uniform as a grey (`vec3(uProgress)`), each texture alone.
3. **Then the terms, one at a time,** each alone and scaled into 0 to 1.
4. **Freeze the scroll where it breaks:** in development put the material on `window`, set `uProgress` from the console and draw once; nothing else will draw.
5. **Halve the shader:** write the value halfway down `main` to the output and return; each try halves the search.
6. **Read exact numbers:** draw into a `FloatType` target of the frame's size, then `renderer.readRenderTargetPixels(target, x, y, 1, 1, values)` with a `Float32Array(4)`, and compare with the formula in JavaScript.
7. **See what the browser compiled:** a WebGL frame-capture extension (Spector.js) lists each draw with its uniforms, textures and translated source; `WEBGL_debug_shaders`, where exposed, shows whether a loop was unrolled.

**Symptoms**

| Symptom | Likely cause | Fix |
|---|---|---|
| All black | A NaN that spread; a colour uniform at its default; a texture not yet loaded; every ray missing; a program that never linked | A flat colour first; the bad-values view; draw again when the texture arrives |
| White or blown out | Values above 1 with no tone mapping; a colour given as 0 to 255 | `THREE.Color` uniforms; the tone-mapping chunk ([Three.js](threejs.md#shaders-and-tsl)) |
| Paler or darker than the token in CSS | The colour-space chunk missing, or the colour encoded twice | The two chunks last in `main()`, once; under a composer `OutputPass` encodes |
| Flicker | A variable read before it is written; coplanar planes fighting for depth; one target read and written in a pass; a seed made per draw | Initialise; separate the planes; two targets in turn; seed from position and progress |
| Banding | A slow gradient in 8-bit output; linear values in an 8-bit target | Dithering ([Three.js](threejs.md#shaders-and-tsl)); half-float targets; stops mixed in OKLab |
| Seams | A wrap in the coordinate (an `atan` angle jumping at ±π, a seam in the mesh's UVs) that breaks the mip choice | `textureGrad` with a continuous coordinate's derivatives, or `textureLod` |
| Shimmering in motion | Detail finer than a pixel: high octaves, thin lines, stripes, an image without mipmaps | Fade octaves finer than `fwidth`; edges from `fwidth`; mipmaps |
| Stretching | UVs from 0 to 1 on a frame that is not square; an image mapped edge to edge on a frame of another shape | Scale x by `uResolution.x / uResolution.y`; a cover fit from both aspect ratios |
| A hard edge at the tile border | `texture(map, fract(uv * n))`: the coordinate jumps from 1 to 0, the 2 × 2 quad sees a huge change and picks the smallest mip, a line one pixel wide | `textureGrad(map, fract(uv * n), dFdx(uv * n), dFdy(uv * n))`; in a repeated distance field, test the neighbouring cell too |
| Compiles in one browser only | A reserved word; a loop or call count that times out on Windows; a uniform declared with different precision in the two stages | The reserved-word search; loops counted by uniforms; shared uniforms declared alike |
| Right on the laptop, wrong on a phone | `mediump`: a sine hash, large UVs, a growing time | Precision on phones, above |

**Checking on a real GPU**

A headless test browser proves less than it seems. On a Mac it draws through Metal, so a shader that compiles there may still time out under Windows' Direct3D compiler; on a CI machine it may draw in software, where `mediump` is `highp`, memory starts at zero and frame times mean nothing.

- **A Windows laptop with integrated graphics, in Chrome:** the Direct3D compile on a first visit, and the frame budget.
- **A Mac, in Safari and Chrome:** the Metal path; Safari has no timer extension, so it is measured by late frames.
- **A mid-range Android phone and an iPhone,** where the scene runs on phones, over a cable (`chrome://inspect`, Safari's Web Inspector).
- **`chrome://gpu`** confirms "WebGL: Hardware accelerated". The GPU's name from `WEBGL_debug_renderer_info` is for the tester's console only: it identifies the machine, so it is never sent anywhere.
- **Said when not done:** where the page is built without a real GPU, the report says the shader was not seen on one ([Three.js](threejs.md#the-pages-scene)).

**On a page:** before the fade-in ships, the page's shader is looked at through the UV, steps and bad-values views, at 1440 and 768, at rest and scrubbed, and the report names the GPUs it was seen on.

## Recipes for the page's shader

Ten shaders a page can carry under D8, each complete. They share one stage, written once below: the figure holding the still, the canvas over it, the late import, the guards, the resize, the compile and the disposal. A recipe brings only its material, its uniforms and its timeline. Choose by the scene ([The page's shader](#the-pages-shader)), and rename the shader when the page gives it another job.

| Recipe | What it draws | Cost | On a page |
|---|---|---|---|
| 1 `flutedGlass` | The gradient through reeded glass whose reeds widen and calm | 3 texture reads a pixel | The quiet scene's default: `service`, `place`, a `product` without a model |
| 2 `halftoneToPicture` | The image as a turned dot screen in two tokens, refining, then clearing | 2 reads | The quiet scene in an editorial or print direction |
| 3 `ditherAsciiPiece` | The ASCII piece as an 8 by 8 ordered dither that coarsens, then clears cell by cell | 2 reads | The quiet scene; a tech kind in a pixel or terminal direction |
| 4 `dissolveToScreen` | A blank card burning away behind a lit edge to show the product's screen | 2 reads | `software`, `gaming`: a band or the pinned chapter |
| 5 `pourToNextScreen` | One screen flooded by the next, its surface rippling as it rises | 3 reads | `software`, `gaming`: the pinned chapter, between two steps |
| 6 `morphPipelineSteps` | The product's steps as distance shapes, each turning into the next | Two rows of box distances, no reads | `software`, `hardware`: the pinned chapter beside the steps' words |
| 7 `pointerRipples` | The hero's picture rippling out from the pointer | 1 read | A tech hero's visual column, 1024 px and wider, fine pointers only |
| 8 `lightSweep` | A band of light with caustic threads crossing the gradient | 3 reads | The quiet scene, in a band between sections |
| 9 `layersParting` | A small ray-marched object: the product's layers parting | 64 steps at most, half resolution | `software`, `hardware` on a dark page: the pinned chapter |
| 10 `gatherIntoChart` | 4,096 particles gathering into the brief's chart | One texel fetch a particle | A tech kind with numbers to show: the pinned chapter, labels in HTML |

### The stage they share

The shape is the one in [Three.js](threejs.md#a-plain-pages-scene-whole), made general. The band holds the still first:

```html
<figure class="scene" data-shader data-texture="/scene/gradient.webp">
  <img src="/scene/shader-still.webp" width="1280" height="800" alt="" />
</figure>
```

```css
.scene { position: relative; aspect-ratio: 16 / 10; }
.scene img, .scene canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.scene canvas { opacity: 0; transition: opacity 300ms ease-out; }
.scene img { transition: opacity 300ms ease-out; }
.scene[data-ready] canvas { opacity: 1; }
.scene[data-ready] img { opacity: 0; transition-delay: 300ms; }  /* only once the canvas is in */
```

The still leaves only after the canvas has faded in, so a recipe drawn on a transparent ground (9 and 10) never shows two pictures at rest, and it returns at once when the canvas goes. The page's script decides whether the shader runs, and loads it near the screen:

```ts
// page.ts
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const figure = document.querySelector<HTMLElement>("[data-shader]");
const mm = gsap.matchMedia();

if (figure) {
  // a band of its own: from 768; a shader beside the words asks for 1024
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    let gone = false;
    let release = () => {};
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const [{ mountShader }, { flutedGlass }] = await Promise.all([
        import("./shader-stage"),
        import("./recipes/fluted-glass"),
      ]);
      const free = await mountShader(figure, flutedGlass);
      if (gone) free();                                   // the query stopped matching while it loaded
      else release = free;
    }, { rootMargin: "50% 0px" });
    near.observe(figure);
    return () => { gone = true; near.disconnect(); release(); };
  });
}
```

`shader-stage.ts` makes the renderer, hands the recipe what it needs, compiles, draws and gives everything back:

```ts
// shader-stage.ts
import * as THREE from "three";
import type { gsap } from "gsap";

export type Stage = Readonly<{
  figure: HTMLElement;
  draw: () => void;                                     // renders one frame; nothing else does
  token: (name: string) => THREE.Color;                 // a CSS colour token, as linear RGB
  texture: (url: string, kind: "colour" | "data") => Promise<THREE.Texture<HTMLImageElement>>;
}>;

export type Shader = Readonly<{
  object: THREE.Mesh | THREE.Points;
  material: THREE.ShaderMaterial;
  timeline: gsap.core.Timeline;
  scale?: number;                                       // 0.5: half resolution, stretched by CSS
  dispose?: () => void;                                 // listeners and data textures the recipe made
}>;

export type Recipe = (stage: Stage) => Promise<Shader>;

const swatch = document.createElement("canvas").getContext("2d", { willReadFrequently: true });

export function readToken(element: HTMLElement, name: string): THREE.Color {
  const colour = new THREE.Color(0x808080);
  if (!swatch) return colour;
  swatch.clearRect(0, 0, 1, 1);
  swatch.fillStyle = "#808080";
  swatch.fillStyle = getComputedStyle(element).getPropertyValue(name).trim();  // oklch() too; junk is ignored
  swatch.fillRect(0, 0, 1, 1);
  const [r, g, b] = swatch.getImageData(0, 0, 1, 1).data;
  return colour.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);        // stored linear
}

export async function mountShader(figure: HTMLElement, recipe: Recipe): Promise<() => void> {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,                                 // a quad has no edge to smooth; shaders smooth their own
      powerPreference: "default",
      failIfMajorPerformanceCaveat: true,               // a software context is refused
    });
  } catch {
    return () => {};                                    // no WebGL 2: the still stays
  }
  let live = false;
  let broken = false;
  renderer.debug.onShaderError = () => { broken = true; };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);  // only recipe 10 looks through it
  camera.position.z = 4;
  const draw = () => { if (live && !broken) renderer.render(scene, camera); };

  const owned: THREE.Texture[] = [];
  const loader = new THREE.TextureLoader();
  const texture = async (url: string, kind: "colour" | "data") => {
    const map = await loader.loadAsync(url);
    owned.push(map);
    if (kind === "colour") {
      map.colorSpace = THREE.SRGBColorSpace;            // a picture: decoded to linear as it is sampled
    } else {
      map.wrapS = THREE.RepeatWrapping;                 // numbers: NoColorSpace, tiled
      map.wrapT = THREE.RepeatWrapping;
    }
    return map;
  };
  const token = (name: string) => readToken(figure, name);

  let shader: Shader;
  try {
    shader = await recipe({ figure, draw, token, texture });
  } catch {
    for (const map of owned) map.dispose();
    renderer.dispose();
    return () => {};                                    // a file that did not arrive: the still stays
  }
  const { object, material, timeline } = shader;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");

  const pixels = new THREE.Vector2();
  const fit = () => {
    const w = figure.clientWidth;
    const h = figure.clientHeight;
    if (h === 0) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * (shader.scale ?? 1));
    renderer.setSize(w, h, false);                      // CSS owns the canvas's size
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.getDrawingBufferSize(pixels);
    material.uniforms.uResolution?.value.copy(pixels);
    if (material.uniforms.uDpr) material.uniforms.uDpr.value = renderer.getPixelRatio();
    draw();
  };
  const observer = new ResizeObserver(fit);
  const lost = () => { delete figure.dataset.ready; };  // the still until the context returns
  const restored = () => { draw(); figure.dataset.ready = ""; };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  const release = () => {
    live = false;
    observer.disconnect();
    timeline.scrollTrigger?.kill();
    timeline.kill();
    shader.dispose?.();
    object.geometry.dispose();
    material.dispose();
    for (const map of owned) map.dispose();
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restored);
    renderer.dispose();
    renderer.forceContextLoss();                        // the context goes back now, not at the next collection
    canvas.remove();
    delete figure.dataset.ready;
  };

  figure.append(canvas);
  scene.add(object);
  fit();
  await renderer.compileAsync(scene, camera);
  live = true;
  draw();                                               // first use: a program that fails reports here
  if (broken) {
    release();
    return () => {};
  }
  observer.observe(figure);
  figure.dataset.ready = "";
  return release;
}
```

| Rule | Value and reason |
|---|---|
| The quad is the frame | Recipes 1 to 9 draw a 2 by 2 `PlaneGeometry` whose vertex shader writes clip space (`gl_Position = vec4(position.xy, 0.0, 1.0)`): the plane is the canvas whatever the camera, and `vUv` runs 0 to 1 across the figure. Recipe 10 looks through the stage's camera |
| Pixels | The stage writes the drawing buffer's size into `uResolution` and the pixel ratio into `uDpr`, wherever a material declares them, on every resize. Shader sizes are device pixels; a size meant in CSS pixels is multiplied by `uDpr` |
| Pictures cover the frame | A picture of another shape is scaled to cover the frame inside the shader, from `uPicture`, its size in texels. The product's screens get a figure of their own aspect ratio and need no fitting |
| Textures by what they hold | `"colour"` tags `SRGBColorSpace`; `"data"` keeps `NoColorSpace` and repeats. Recipes 4, 5 and 8 read `/scene/noise.png`: the seeded 256 by 256 texture of [A noise texture instead of maths](#a-noise-texture-instead-of-maths), baked once into a file so the still and the canvas share it (or made in the page from the same seed) |
| Tokens | `token("--primary")` paints the figure's computed custom property into a 1 by 1 canvas (so `oklch()` works) and returns a linear `THREE.Color` |
| Gradients in OKLab, coverage in linear light | Where two tokens blend across a distance (a glow, a ramp, a shade) the shader mixes in OKLab, with the pair from [Colour in a shader](#colour-in-a-shader) cut to four decimals. Where one pixel is part one colour and part another (a dot's edge, a smoothed line) it mixes in linear light, because the eye averages light |
| One way to draw | `draw()` renders a frame and nothing else does: a timeline's `onUpdate`, a resize, a restored context, recipe 7's pointer tween. Before `compileAsync` finishes it does nothing |
| Linear timelines | `ease: "none"` on every scrubbed timeline (S3D-07). Any shaping is the shader's, and only where it means something: a step that holds while its words are read |
| The trigger | A recipe in a band scrubs across its own figure. In the pinned chapter it takes the chapter's section (`[data-chapter]`) with the pin's range (`start: "top top"`, `end: "+=200%"`), so the shader finishes as the pin releases; `scrub: true` under ScrollSmoother |
| Failure leaves the still *(critical)* | A renderer that throws, a file that fails, a program that fails on first use, a lost context: each takes `data-ready` off the figure and the still is the picture |

### Fluted glass over the gradient

The page's Devault gradient behind a pane of reeded glass: each reed mirrors its own strip of colour, a groove darkens between reeds, a thin light runs down each crown. As the band scrolls past, the reeds widen from the centre outward, their bend relaxes and the pane slides half a reed, so the gradient comes forward from stripes to nearly whole. The quiet scene's default for a `service`, a `place` or a `product` without a model, in a band of its own or as the pinned chapter's scrubbed effect; the shader is the gradient's placement (D3). Its sources are exported, so the React form below imports the same text.

```ts
// recipes/fluted-glass.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const FLUTED_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`;

export const FLUTED_FRAGMENT = /* glsl */ `
  #include <common>
  #include <dithering_pars_fragment>
  uniform sampler2D uMap;
  uniform vec2 uPicture;
  uniform vec2 uResolution;
  uniform float uFlutes;
  uniform float uBend;
  uniform float uShift;
  uniform vec3 uGlint;
  varying vec2 vUv;

  void main() {
    float fit = max(uResolution.x / uPicture.x, uResolution.y / uPicture.y);
    vec2 toPicture = uResolution / (uPicture * fit);         // frame uv to picture uv, covering
    float reed = (vUv.x - 0.5) * uFlutes + uShift;            // reeds counted from the centre
    float x = fract(reed) * 2.0 - 1.0;                        // -1 to 1 across one reed
    float lean = -x * uBend / uFlutes * toPicture.x;          // a round reed mirrors its strip
    vec2 at = (vUv - 0.5) * toPicture + 0.5;
    vec3 colour = vec3(
      texture(uMap, at + vec2(lean * 1.04, 0.0)).r,
      texture(uMap, at + vec2(lean, 0.0)).g,
      texture(uMap, at + vec2(lean * 0.96, 0.0)).b);          // a trace of dispersion at the sides
    float aa = fwidth(reed) * 2.0;
    float groove = smoothstep(0.0, aa * 1.5, 1.0 - abs(x));   // 0 on the seam, a pixel and a half soft
    float crown = exp(-pow((x + 0.45) * 5.0, 2.0));           // the side facing the light
    colour *= mix(0.8, 1.0, groove) * (1.0 - 0.12 * x * x);
    colour += uGlint * crown * 0.12;
    gl_FragColor = vec4(colour, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <dithering_fragment>
  }`;

export const flutedGlass: Recipe = async ({ figure, draw, token, texture }) => {
  const map = await texture(figure.dataset.texture ?? "/scene/gradient.webp", "colour");
  const uniforms = {
    uMap: { value: map },
    uPicture: { value: new THREE.Vector2(map.image.width, map.image.height) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uFlutes: { value: 18 },                            // reeds across the frame
    uBend: { value: 1.5 },                             // how far a reed throws its strip, in reeds
    uShift: { value: 0 },                              // the pane's slide, in reeds
    uGlint: { value: token("--background") },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    dithering: true,                                   // a soft gradient bands in 8 bits
    vertexShader: FLUTED_VERTEX,
    fragmentShader: FLUTED_FRAGMENT,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;                          // it ignores the camera, so the camera must not cull it
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top bottom", end: "bottom top", scrub: 1 },
    onUpdate: draw,
  })
    .fromTo(uniforms.uBend, { value: 1.5 }, { value: 0.35, duration: 1 }, 0)
    .fromTo(uniforms.uFlutes, { value: 18 }, { value: 10, duration: 1 }, 0)
    .fromTo(uniforms.uShift, { value: 0 }, { value: 0.5, duration: 1 }, 0);
  return { object: mesh, material, timeline };
};
```

- **Cost:** three texture reads and a few dozen operations a pixel, no loop: the cheapest recipe here.
- **Its still:** progress 0.5, the reeds half relaxed: the gradient's colours read and the glass still shows.
- **On a page:** a gradient with broad colour fields; a fine-grained one turns to noise behind narrow reeds. Keep `uFlutes` at 8 or more (fewer reads as stripes, not glass) and the glint at a token lighter than the gradient's brightest field.

### A halftone that resolves into the picture

The image printed as a dot screen turned 45 degrees, in the page's ink token on its paper token. Each dot's area is the share of ink that gives its cell the picture's brightness, so from a step back the halftone reads as the picture. As the band scrolls the screen refines from 36 rows to 140, and over the last third the clean picture takes over. For the quiet scene in an editorial or print direction, over a Devault gradient or ASCII piece, or a tech kind's screen where the direction prints; never over a photograph ([Scroll and 3D](scroll-3d.md#shaders)).

```ts
// recipes/halftone-to-picture.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const halftoneToPicture: Recipe = async ({ figure, draw, token, texture }) => {
  const map = await texture(figure.dataset.texture ?? "/scene/gradient.webp", "colour");
  const uniforms = {
    uMap: { value: map },
    uPicture: { value: new THREE.Vector2(map.image.width, map.image.height) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uInk: { value: token("--foreground") },
    uPaper: { value: token("--background") },
    uRows: { value: 36 },                              // dot rows over the frame's height
    uClear: { value: 0 },                              // 0 printed, 1 the picture itself
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec2 uPicture;
      uniform vec2 uResolution;
      uniform vec3 uInk;
      uniform vec3 uPaper;
      uniform float uRows;
      uniform float uClear;
      varying vec2 vUv;

      const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
      const mat2 TURN = mat2(0.7071, 0.7071, -0.7071, 0.7071);    // the screen's angle

      void main() {
        float fit = max(uResolution.x / uPicture.x, uResolution.y / uPicture.y);
        vec2 toPicture = uResolution / (uPicture * fit);
        float pitch = uResolution.y / uRows;                      // one cell, in device pixels
        vec2 p = TURN * (gl_FragCoord.xy / pitch);                // in cells, on the turned grid
        vec2 centre = floor(p) + 0.5;
        vec2 centreUv = (transpose(TURN) * centre) * pitch / uResolution;
        float lod = log2(max(pitch / fit, 1.0));                  // the mip whose texel is one cell
        vec3 cell = textureLod(uMap, (centreUv - 0.5) * toPicture + 0.5, lod).rgb;
        float paperY = dot(uPaper, LUMA);
        float range = paperY - dot(uInk, LUMA);                   // negative on a dark page, and still right
        float share = clamp((paperY - dot(cell, LUMA)) / (abs(range) > 0.001 ? range : 0.001), 0.0, 1.0);
        float radius = sqrt(share * 0.3183);                      // a disc whose area is that share
        float d = length(p - centre);
        float aa = fwidth(d);
        float inked = 1.0 - smoothstep(radius - aa, radius + aa, d);
        vec3 printed = mix(uPaper, uInk, inked);                  // coverage: linear light
        vec3 clean = texture(uMap, (vUv - 0.5) * toPicture + 0.5).rgb;
        gl_FragColor = vec4(mix(printed, clean, uClear), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top 80%", end: "bottom 40%", scrub: 1 },
    onUpdate: draw,
  })
    .fromTo(uniforms.uRows, { value: 36 }, { value: 140, duration: 0.7 }, 0)
    .fromTo(uniforms.uClear, { value: 0 }, { value: 1, duration: 0.35 }, 0.65);
  return { object: mesh, material, timeline };
};
```

- **Cost:** two texture reads a pixel. The cell's colour comes from the mip level whose texel matches the cell, so one read gives the cell's average and nothing shimmers as the dots shrink.
- **Its still:** progress 0.35, about 75 rows: the dots plain, the picture already legible through them.
- **On a page:** ink and paper are the page's own foreground and ground, so the print belongs to its type; on a dark page the ink is the lighter token and the formula holds. Start at 30 rows or more: fewer makes large discs that pulse as they resize.

### An ordered dither of the ASCII piece

The page's Devault ASCII piece in two of its tokens through an 8 by 8 Bayer matrix: each cell is one token or the other, and the share of cells in the brighter token follows the piece's perceived brightness. As the band scrolls, the cells grow from one CSS pixel to eight and the characters break into a coarse mosaic; then the clean piece returns through the same matrix, cell by cell in the dither's own order. For the quiet scene in a pixel, terminal or print direction, and for a tech kind that wears that look, in a band or the pinned chapter.

```ts
// recipes/dither-ascii-piece.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const ditherAsciiPiece: Recipe = async ({ figure, draw, token, texture }) => {
  const map = await texture(figure.dataset.texture ?? "/scene/ascii-piece.webp", "colour");
  const uniforms = {
    uMap: { value: map },
    uPicture: { value: new THREE.Vector2(map.image.width, map.image.height) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uDpr: { value: 1 },
    uLow: { value: token("--background") },            // a dark page; a light one: --muted-foreground
    uHigh: { value: token("--muted") },                // a dark page; a light one: --background
    uBlock: { value: 1 },                              // one cell, in CSS pixels
    uClear: { value: 0 },                              // the share of cells showing the piece itself
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec2 uPicture;
      uniform vec2 uResolution;
      uniform float uDpr;
      uniform vec3 uLow;
      uniform vec3 uHigh;
      uniform float uBlock;
      uniform float uClear;
      varying vec2 vUv;

      float bayer8(vec2 cell) {                                   // 0 to 1: the order cells fill in
        uvec2 c = uvec2(cell) & 7u;
        uint a = c.x ^ c.y;
        uint b = c.y;
        uint rank = ((a & 1u) << 5) | ((b & 1u) << 4) | ((a & 2u) << 2)
                  | ((b & 2u) << 1) | ((a & 4u) >> 1) | ((b & 4u) >> 2);
        return (float(rank) + 0.5) / 64.0;
      }

      void main() {
        float fit = max(uResolution.x / uPicture.x, uResolution.y / uPicture.y);
        vec2 toPicture = uResolution / (uPicture * fit);
        float size = max(floor(uBlock * uDpr + 0.5), 1.0);      // whole device pixels: every cell alike
        vec2 cell = floor(gl_FragCoord.xy / size);
        vec2 cellUv = (cell + 0.5) * size / uResolution;
        vec3 tone = textureLod(uMap, (cellUv - 0.5) * toPicture + 0.5, log2(max(size / fit, 1.0))).rgb;
        float bright = pow(dot(tone, vec3(0.2126, 0.7152, 0.0722)), 0.4545);  // perceived: mid grey fills half
        float order = bayer8(cell);
        vec3 dithered = bright > order ? uHigh : uLow;
        vec3 clean = texture(uMap, (vUv - 0.5) * toPicture + 0.5).rgb;
        gl_FragColor = vec4(order < uClear ? clean : dithered, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top 75%", end: "bottom 35%", scrub: 1 },
    onUpdate: draw,
  })
    .fromTo(uniforms.uBlock, { value: 1 }, { value: 8, duration: 0.6 }, 0)
    .fromTo(uniforms.uClear, { value: 0 }, { value: 1, duration: 0.45 }, 0.55);
  return { object: mesh, material, timeline };
};
```

- **Cost:** two texture reads and a few integer operations a pixel. The rank is the reversed interleave of the bits of `x XOR y` and `y`, so there is no table to upload.
- **Its still:** progress 0.4, cells of about five CSS pixels: the characters plainly there, the dither plainly a dither.
- **On a page:** two tokens a step apart (the ground and its raised surface), never ink on paper. The pattern re-forms at every whole-pixel step of the cell, and full-contrast cells re-forming under a fast scroll read as a strobe (Essentials 13). Cell edges fall on whole device pixels and need no smoothing.

### The screen dissolving in from a blank card

A blank card in the page's card token burns away along a noisy front that leans from lower left to upper right as the chapter scrolls. The front carries a lit edge in the primary token, and behind it is the product's real screen. It says "here is the thing" on `software` and `gaming` pages, as the pinned chapter's first step or in a band. The figure takes the screenshot's aspect ratio (`aspect-ratio: 1512 / 982`, say), so the screen is never cropped.

```ts
// recipes/dissolve-to-screen.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const dissolveToScreen: Recipe = async ({ figure, draw, token, texture }) => {
  const [screen, noise] = await Promise.all([
    texture(figure.dataset.texture ?? "/scene/screen-editor.webp", "colour"),
    texture("/scene/noise.png", "data"),
  ]);
  const uniforms = {
    uMap: { value: screen },
    uNoise: { value: noise },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uCard: { value: token("--card") },
    uEdge: { value: token("--primary") },
    uProgress: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    toneMapped: false,                                 // the card equals the CSS card beside it
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform sampler2D uNoise;
      uniform vec2 uResolution;
      uniform vec3 uCard;
      uniform vec3 uEdge;
      uniform float uProgress;
      varying vec2 vUv;

      vec3 toOklab(vec3 c) {
        vec3 m = mat3(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;
        return mat3(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087)
             * pow(max(m, 0.0), vec3(1.0 / 3.0));
      }
      vec3 fromOklab(vec3 c) {
        vec3 m = mat3(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * c;
        return max(mat3(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076)
             * (m * m * m), 0.0);
      }

      void main() {
        vec2 square = uResolution / uResolution.y;                  // noise cells stay round at any aspect
        float grain = texture(uNoise, vUv * square * 1.4).r;
        float field = mix(grain, (vUv.x + vUv.y) * 0.5, 0.6);       // noise, leaning lower left to upper right
        float cut = mix(-0.1, 1.1, uProgress);                      // crosses the whole field, end to end
        float aa = fwidth(field);
        float shown = 1.0 - smoothstep(cut - aa, cut + aa, field);
        float glow = (1.0 - smoothstep(cut, cut + 0.07, field)) * (1.0 - shown);  // just ahead of the cut
        vec3 card = fromOklab(mix(toOklab(uCard), toOklab(uEdge), glow));
        vec3 colour = mix(card, texture(uMap, vUv).rgb, shown) + uEdge * glow * glow * 0.25;
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top 80%", end: "center center", scrub: 1 },
    onUpdate: draw,
  }).fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0);
  return { object: mesh, material, timeline };
};
```

- **Cost:** two texture reads a pixel and the OKLab pair (two matrix products and a cube root), well inside the budget.
- **Its still:** progress 0.55, a little over half the screen shown and the edge across its middle; where the screen must be read, the screen whole.
- **On a page:** the cut runs from -0.1 to 1.1, so the card is whole at the start and the screen whole at the end, with no edge left at either. Lean the front toward the part of the screen the words name by changing the gradient term (`vUv.y` alone rises from the bottom).

### One screen pouring into the next

Two of the product's screens: the one the chapter starts on and the one it arrives at. The second rises from the bottom like a liquid with a wavy surface; near the surface both pictures bend along a flow taken from the noise, most strongly mid-way, and a thin line of accent light rides the surface. The waves travel as the level rises, so it reads as pouring, and it stops with the scroll. For `software` and `gaming` pages, in the pinned chapter between two steps (an editor and its preview, a draft and the published page), the figure at the screens' aspect ratio.

```ts
// recipes/pour-to-next-screen.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const pourToNextScreen: Recipe = async ({ figure, draw, token, texture }) => {
  const [first, next, noise] = await Promise.all([
    texture(figure.dataset.texture ?? "/scene/screen-editor.webp", "colour"),
    texture(figure.dataset.textureNext ?? "/scene/screen-preview.webp", "colour"),
    texture("/scene/noise.png", "data"),
  ]);
  const uniforms = {
    uMap: { value: first },
    uMapB: { value: next },
    uNoise: { value: noise },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uEdge: { value: token("--accent") },
    uProgress: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform sampler2D uMapB;
      uniform sampler2D uNoise;
      uniform vec2 uResolution;
      uniform vec3 uEdge;
      uniform float uProgress;
      varying vec2 vUv;

      void main() {
        vec2 square = uResolution / uResolution.y;
        vec2 drift = vec2(uProgress * 0.35, 0.0);                   // the waves travel as the level rises
        vec2 flow = texture(uNoise, vUv * square * 0.9 + drift).rg * 2.0 - 1.0;
        float surface = vUv.y + flow.x * 0.12;                      // a wavy level line
        float level = mix(-0.15, 1.15, uProgress);
        float pour = sin(uProgress * 3.14159);                      // 0 at both ends, 1 mid-way
        float near = 1.0 - smoothstep(0.0, 0.22, abs(surface - level));
        vec2 bend = flow * near * pour * 0.035;
        vec3 was = texture(uMap, vUv + bend).rgb;
        vec3 becomes = texture(uMapB, vUv - bend * 0.6).rgb;
        float aa = fwidth(surface) + 0.004;
        float under = 1.0 - smoothstep(level - aa, level + aa, surface);
        float rim = exp(-pow((surface - level) / 0.006, 2.0)) * pour;
        gl_FragColor = vec4(mix(was, becomes, under) + uEdge * rim * 0.35, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const chapter = figure.closest<HTMLElement>("[data-chapter]") ?? figure;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: chapter, start: "top top", end: "+=200%", scrub: 1 },
    onUpdate: draw,
  }).fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0);
  return { object: mesh, material, timeline };
};
```

- **Cost:** three texture reads a pixel. The flow is the noise image's red and green, two unrelated noises, so the bend has its own direction at every point; a grey noise image bends everything along one diagonal.
- **Its still:** progress 0.5, the surface across the middle with both screens readable above and below it.
- **On a page:** two screens of the same size and framing, or the pour reads as a cut between unrelated pictures. The level runs from -0.15 to 1.15, so neither end shows a sliver of the other screen. Keep the bend at 0.035 or less: more, and text on the screens wobbles past reading.

### The pipeline's steps as shapes that morph

The product's structure as distance shapes: one row of rounded boxes a step, each step's form and count from the brief (five sources arriving, cleaned into three tables, joined into two views, served as one API). As the pinned chapter scrolls, each step holds while its heading is read, then flows into the next; the next waits as a faint outline, and the fill moves from one token to another in OKLab. For `software` and `hardware` pages whose idea is a sequence (a pipeline, a build, a sync), in the pinned chapter with the steps' words beside it in HTML.

```ts
// recipes/morph-pipeline-steps.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

// the brief's pipeline in the chapter's order; four steps, as STEPS in the shader
const STEPS = [
  { count: 5, form: "dot" },                           // five sources arrive
  { count: 3, form: "block" },                         // cleaned into three tables
  { count: 2, form: "bar" },                           // joined into two views
  { count: 1, form: "pill" },                          // served as one API
] as const;
// half width, half height, corner radius, in frame heights
const FORMS = { dot: [0.09, 0.09, 0.09], block: [0.13, 0.13, 0.035], bar: [0.25, 0.08, 0.03], pill: [0.5, 0.11, 0.11] } as const;

export const morphPipelineSteps: Recipe = async ({ figure, draw, token }) => {
  const shapes = STEPS.map(({ count, form }) => {
    const [w, h, r] = FORMS[form];
    return new THREE.Vector4(w, h, r, count);
  });
  const uniforms = {
    uShape: { value: shapes },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uGround: { value: token("--background") },
    uColorA: { value: token("--primary") },
    uColorB: { value: token("--accent") },
    uProgress: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      const int STEPS = 4;                                          // the length of uShape in the script
      uniform vec4 uShape[STEPS];                                   // half width, half height, corner, copies
      uniform vec2 uResolution;
      uniform vec3 uGround;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uProgress;

      vec3 toOklab(vec3 c) {
        vec3 m = mat3(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;
        return mat3(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087)
             * pow(max(m, 0.0), vec3(1.0 / 3.0));
      }
      vec3 fromOklab(vec3 c) {
        vec3 m = mat3(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * c;
        return max(mat3(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076)
             * (m * m * m), 0.0);
      }

      float roundedBox(vec2 p, vec2 extent, float corner) {
        vec2 over = abs(p) - extent + corner;
        return length(max(over, 0.0)) + min(max(over.x, over.y), 0.0) - corner;
      }

      float row(vec2 p, vec4 shape) {                               // copies of one box, centred in a row
        float pitch = shape.x * 2.0 + 0.08;
        float first = -0.5 * pitch * (shape.w - 1.0);
        float nearest = clamp(floor((p.x - first) / pitch + 0.5), 0.0, shape.w - 1.0);
        return roundedBox(p - vec2(first + nearest * pitch, 0.0), shape.xy, shape.z);
      }

      void main() {
        vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;   // frame heights from the centre
        float along = uProgress * float(STEPS - 1);
        int i = int(min(floor(along), float(STEPS - 2)));
        float t = smoothstep(0.2, 0.8, along - float(i));          // each step holds, then turns
        float here = row(p, uShape[i]);
        float ahead = row(p, uShape[i + 1]);
        float d = mix(here, ahead, t);
        vec3 fill = fromOklab(mix(toOklab(uColorA), toOklab(uColorB), uProgress));
        float halo = exp(-max(d, 0.0) * 18.0) * 0.18;
        vec3 colour = fromOklab(mix(toOklab(uGround), toOklab(fill), halo));
        float aa = fwidth(d);
        colour = mix(colour, fill, 1.0 - smoothstep(-aa, aa, d));  // coverage: linear light
        float outline = 1.0 - smoothstep(0.0, fwidth(ahead) * 1.5, abs(ahead));
        colour = mix(colour, fill, outline * (1.0 - t) * 0.45);    // the next step, waiting
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const chapter = figure.closest<HTMLElement>("[data-chapter]") ?? figure;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: chapter, start: "top top", end: "+=200%", scrub: 1 },
    onUpdate: draw,
  }).fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0);
  return { object: mesh, material, timeline };
};
```

- **Cost:** two rows of box distances a pixel (each finds its nearest copy and measures one box) and the OKLab pair three times, no texture.
- **Its still:** progress 0, the first step whole with the second as an outline, which says that something follows. A data scene's still may be an SVG of the same shapes, labels in HTML.
- **On a page:** the shapes are the brief's: the counts are real, and a count over seven reads as a texture, so group it ("12 sources" as one wide bar). A new number of steps changes `STEPS` in both places. A mix of two distance fields is not the distance to anything in particular, but it is smooth, and the edge is measured with `fwidth`, so the morph stays crisp.

### Ripples that follow the pointer

On a tech hero, the hero's picture (the Devault image the hero is made from, D3, or a `software` product's screen in front of it) ripples outward from the pointer: rings that travel as the pointer travels, light catching their slopes, calming within a second and a bit of rest. Nothing runs on a clock: the rings' phase is the distance the pointer has moved, and frames are drawn by one short GSAP tween that ends. As the hero scrolls away the ripples fade and the picture pushes in slightly. Only in a tech hero's visual column, 1024 px and wider, with a fine pointer; never over the animated gradient's video, whose every frame would need a draw (a second loop).

```ts
// recipes/pointer-ripples.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const pointerRipples: Recipe = async ({ figure, draw, token, texture }) => {
  const map = await texture(figure.dataset.texture ?? "/scene/hero.webp", "colour");
  const uniforms = {
    uMap: { value: map },
    uPicture: { value: new THREE.Vector2(map.image.width, map.image.height) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },  // frame uv, eased toward the pointer
    uStir: { value: 0 },                               // 1 just after a move, 0 at rest
    uTravel: { value: 0 },                             // the pointer's path so far: the rings' phase
    uProgress: { value: 0 },                           // the hero leaving the screen
    uGlint: { value: token("--primary") },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec2 uPicture;
      uniform vec2 uResolution;
      uniform vec2 uPointer;
      uniform float uStir;
      uniform float uTravel;
      uniform float uProgress;
      uniform vec3 uGlint;
      varying vec2 vUv;

      void main() {
        float fit = max(uResolution.x / uPicture.x, uResolution.y / uPicture.y);
        vec2 toPicture = uResolution / (uPicture * fit);
        vec2 square = vec2(uResolution.x / uResolution.y, 1.0);
        vec2 away = (vUv - uPointer) * square;                     // round rings at any aspect
        float dist = length(away);
        float phase = dist * 46.0 - uTravel * 28.0;
        float reach = exp(-dist * 5.0) * uStir * (1.0 - uProgress);
        vec2 nudge = away / max(dist, 0.0001) * sin(phase) * reach * 0.02;
        float zoom = 1.0 - 0.06 * uProgress;                        // a slow push in as the hero leaves
        vec3 colour = texture(uMap, ((vUv + nudge / square) - 0.5) * toPicture * zoom + 0.5).rgb;
        colour *= 1.0 + cos(phase) * reach * 0.12;                  // slopes facing the light, and away
        colour += uGlint * max(sin(phase), 0.0) * reach * 0.1;
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top top", end: "bottom top", scrub: 1 },
    onUpdate: draw,
  }).fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0);

  const pointer = uniforms.uPointer.value;
  const followX = gsap.quickTo(pointer, "x", { duration: 0.5, ease: "power3.out" });
  const followY = gsap.quickTo(pointer, "y", { duration: 0.5, ease: "power3.out" });
  let lastX = 0.5;
  let lastY = 0.5;
  const move = (event: PointerEvent) => {
    const box = figure.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = 1 - (event.clientY - box.top) / box.height;
    const step = Math.hypot((x - lastX) * (box.width / box.height), y - lastY);
    lastX = x;
    lastY = y;
    followX(x);
    followY(y);
    uniforms.uTravel.value += step;
    uniforms.uStir.value = Math.min(1, uniforms.uStir.value + step * 4);
    // the one tween that draws: it outlasts the follow, then ends
    gsap.to(uniforms.uStir, { value: 0, duration: 1.2, ease: "power2.out", overwrite: true, onUpdate: draw });
  };
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;  // never on touch
  if (fine) figure.addEventListener("pointermove", move, { passive: true });

  const dispose = () => {
    figure.removeEventListener("pointermove", move);
    gsap.killTweensOf([uniforms.uStir, pointer]);
  };
  return { object: mesh, material, timeline, dispose };
};
```

- **Cost:** one texture read and a sine and cosine a pixel. Frames are drawn only during the scroll and for 1.2 s after the last move; a pointer at rest costs nothing.
- **Its still:** progress 0 with the pointer away: the hero's picture as it rests.
- **On a page:** the rings reach about a fifth of the frame and push the picture by 2% of it at most, the few degrees of play the house allows (E7); more pulls the eye from the headline. A touch device gets no listener, and the scroll still fades the rings and pushes in.

### A sweep of light with caustics

A soft band of light crosses the page's Devault gradient at a shallow angle as the band scrolls past, and inside it runs a net of thin bright threads, like sunlight through water. The threads are where two drifting samples of the noise agree, so they shift as the light moves and hold when the scroll does. For the quiet scene (`service`, `place`, a `product` without a model), in a band between sections; on a `place` page about water, a pool or a coast, it is the subject's own light.

```ts
// recipes/light-sweep.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const lightSweep: Recipe = async ({ figure, draw, token, texture }) => {
  const [map, noise] = await Promise.all([
    texture(figure.dataset.texture ?? "/scene/gradient.webp", "colour"),
    texture("/scene/noise.png", "data"),
  ]);
  const uniforms = {
    uMap: { value: map },
    uNoise: { value: noise },
    uPicture: { value: new THREE.Vector2(map.image.width, map.image.height) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uLight: { value: token("--background") },          // a dark page takes --foreground
    uProgress: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform sampler2D uNoise;
      uniform vec2 uPicture;
      uniform vec2 uResolution;
      uniform vec3 uLight;
      uniform float uProgress;
      varying vec2 vUv;

      void main() {
        float fit = max(uResolution.x / uPicture.x, uResolution.y / uPicture.y);
        vec2 toPicture = uResolution / (uPicture * fit);
        vec3 picture = texture(uMap, (vUv - 0.5) * toPicture + 0.5).rgb;
        vec2 square = vec2(uResolution.x / uResolution.y, 1.0);
        vec2 heading = vec2(0.9438, 0.3303);                        // the light's direction, unit length
        float lane = dot(vUv * square, heading);
        float centre = mix(-0.35, dot(square, heading) + 0.35, uProgress);
        float band = exp(-pow((lane - centre) / 0.3, 2.0));
        vec2 q = vUv * square * 1.4;
        float a = texture(uNoise, q + vec2(uProgress * 0.4, 0.0)).r;
        float b = texture(uNoise, q * 1.17 + vec2(0.0, -uProgress * 0.33)).g;
        float threads = pow(1.0 - abs(a - b), 14.0);               // bright where the two fields agree
        vec3 lit = picture * (1.0 + band * 0.22) + uLight * band * threads * 0.4;
        gl_FragColor = vec4(lit, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: figure, start: "top bottom", end: "bottom top", scrub: 1 },
    onUpdate: draw,
  }).fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0);
  return { object: mesh, material, timeline };
};
```

- **Cost:** three texture reads a pixel, no loop, no extra pass. Computed caustics (a cellular noise, a warped interference) cost tens of operations more for the same look at this size.
- **Its still:** progress 0.5, the band across the middle, its threads at their densest.
- **On a page:** the light only adds: the gradient brightens by a fifth at most and the threads stay under 0.4 of the light token, so a bright gradient never clips to white.

### The product's layers, ray-marched

A small object made from the product's idea, on a dark page: here a stack of three slabs (the layers the brief names, such as storage, compute and interface), one rounded block at first, parting into its layers as the pinned chapter scrolls and turning to show the gaps, lit by one key light with a rim in the accent token. For `software` and `hardware` pages whose idea has a physical shape (layers, a module, a chip), in the pinned chapter, the dark ground showing through the canvas. It draws at half resolution with 64 steps at most.

```ts
// recipes/layers-parting.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

export const layersParting: Recipe = async ({ figure, draw, token }) => {
  const uniforms = {
    uResolution: { value: new THREE.Vector2(1, 1) },  // the half-size buffer, written by the stage
    uProgress: { value: 0 },
    uShadow: { value: token("--muted") },              // the side away from the light
    uLit: { value: token("--primary") },               // the side facing it
    uRim: { value: token("--accent") },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec2 uResolution;
      uniform float uProgress;
      uniform vec3 uShadow;
      uniform vec3 uLit;
      uniform vec3 uRim;

      mat2 turnY;                                                   // set once a pixel, in main
      mat2 tiltX;

      vec3 toOklab(vec3 c) {
        vec3 m = mat3(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;
        return mat3(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087)
             * pow(max(m, 0.0), vec3(1.0 / 3.0));
      }
      vec3 fromOklab(vec3 c) {
        vec3 m = mat3(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * c;
        return max(mat3(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076)
             * (m * m * m), 0.0);
      }

      float slab(vec3 p, vec3 size, float corner) {
        vec3 over = abs(p) - size + corner;
        return length(max(over, 0.0)) + min(max(max(over.x, over.y), over.z), 0.0) - corner;
      }

      float joined(float a, float b, float k) {                    // a union with a seam k wide
        float h = clamp(1.0 - abs(a - b) / k, 0.0, 1.0);
        return min(a, b) - k * 0.25 * h * h;
      }

      float stack(vec3 p) {
        p.yz = tiltX * p.yz;
        p.xz = turnY * p.xz;
        float gap = uProgress * 0.3;
        float seam = mix(0.16, 0.002, smoothstep(0.0, 0.5, uProgress));   // one block, then three layers
        float d = 1e5;
        for (int layer = 0; layer < 3; layer++) {
          float y = (float(layer) - 1.0) * (0.25 + gap);
          d = joined(d, slab(p - vec3(0.0, y, 0.0), vec3(0.6, 0.11, 0.6), 0.05), seam);
        }
        return d;
      }

      vec3 normalAt(vec3 p) {                                      // four samples on a tetrahedron
        const vec2 k = vec2(0.0015, -0.0015);
        return normalize(k.xyy * stack(p + k.xyy) + k.yyx * stack(p + k.yyx)
                       + k.yxy * stack(p + k.yxy) + k.xxx * stack(p + k.xxx));
      }

      void main() {
        float turn = mix(-0.7, 0.8, uProgress);
        turnY = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
        tiltX = mat2(cos(0.42), sin(0.42), -sin(0.42), cos(0.42));
        vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
        vec3 eye = vec3(0.0, 0.0, 3.9);
        vec3 ray = normalize(vec3(p, -1.9));
        vec4 colour = vec4(0.0);                                    // a miss: the page shows through
        float b = dot(eye, ray);
        float h = b * b - dot(eye, eye) + 1.5625;                   // a sphere of radius 1.25 holds the stack
        if (h > 0.0) {
          float t = max(-b - sqrt(h), 0.0);                         // march only inside it
          float far = -b + sqrt(h);
          for (int s = 0; s < 64; s++) {
            float d = stack(eye + ray * t);
            if (d < 0.0008 * t || t > far) break;
            t += d;
          }
          if (t < far) {
            vec3 at = eye + ray * t;
            vec3 n = normalAt(at);
            float lambert = max(dot(n, normalize(vec3(0.55, 0.8, 0.45))), 0.0);
            float shut = clamp(stack(at + n * 0.09) / 0.09, 0.0, 1.0);   // darker where layers face each other
            float rim = pow(1.0 - max(dot(n, -ray), 0.0), 3.0);
            vec3 body = fromOklab(mix(toOklab(uShadow), toOklab(uLit), lambert * 0.85 + 0.15));
            colour = vec4(body * mix(0.55, 1.0, shut) + uRim * rim * 0.5, 1.0);
          }
        }
        gl_FragColor = colour;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  const chapter = figure.closest<HTMLElement>("[data-chapter]") ?? figure;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: chapter, start: "top top", end: "+=200%", scrub: 1 },
    onUpdate: draw,
  }).fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0);
  return { object: mesh, material, timeline, scale: 0.5 };
};
```

- **Cost:** the heaviest recipe: up to 64 steps of three slab distances, then five more for the normal and the occlusion, but only where a ray enters the bounding sphere (one quadratic test elsewhere), on a quarter of the pixels. Measure it at 1512 by 800 while scrubbing; over budget, cut the steps to 48 first.
- **Its still:** progress 0.6, the layers parted and turned, the gaps showing. Saved as WebP with alpha, since the page's ground shows round it.
- **On a page:** a dark page only; on a light one the soft shading fights the paper. The march stops at a distance that grows with `t`, so far surfaces finish early. The silhouette is not smoothed in the shader; the browser's upscale from half resolution softens it. The object stands for the idea, not a part: where it could be taken for real hardware, it is a stand-in in the report (D6).

### Particles gathering into the brief's chart

Four thousand points, scattered in a deep cloud as the pinned chapter starts, gather into a chart of the brief's own numbers (here twelve months of active teams), the bars filling from the left while the cloud turns to face the visitor. Each point's landing place is a texel of a `DataTexture`, its start its own position, its moment the scroll: nothing passes from frame to frame, so scrolling back scatters it exactly as it came. For a tech kind with figures to show (`software`, `hardware`, a data product), in the pinned chapter, the chart's labels and numbers in HTML beside it.

```ts
// recipes/gather-into-chart.ts
import * as THREE from "three";
import { gsap } from "gsap";
import type { Recipe } from "../shader-stage";

const VALUES = [4, 6, 7, 9, 12, 15, 19, 24, 30, 37, 45, 54];   // the brief's months, thousands of teams
const SIDE = 64;                                                // 64 by 64: 4,096 particles

function seeded(seed: number) {                                 // the same cloud on every visit: the still agrees
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const gatherIntoChart: Recipe = async ({ figure, draw, token }) => {
  const count = SIDE * SIDE;
  const random = seeded(7);
  const homes = new Float32Array(count * 4);                    // x, y, z, and the bar's place on the axis
  const scatter = new Float32Array(count * 3);
  const delay = new Float32Array(count);
  const total = VALUES.reduce((sum, v) => sum + v, 0);
  const peak = Math.max(...VALUES);
  const pitch = 3.2 / VALUES.length;
  let i = 0;
  let sum = 0;
  for (let bar = 0; bar < VALUES.length; bar++) {
    sum += VALUES[bar];
    const end = Math.round((sum / total) * count);            // particles by area: every bar as dense
    const height = (VALUES[bar] / peak) * 1.6;
    for (; i < end; i++) {
      homes.set([-1.6 + pitch * (bar + 0.15 + random() * 0.7), -0.8 + random() * height,
        (random() - 0.5) * 0.06, bar / (VALUES.length - 1)], i * 4);
      scatter.set([(random() - 0.5) * 5, (random() - 0.5) * 3.2, -2 + random() * 3], i * 3);
      delay[i] = (bar / VALUES.length) * 0.8 + random() * 0.2;  // the chart builds from the left
    }
  }
  const landing = new THREE.DataTexture(homes, SIDE, SIDE, THREE.RGBAFormat, THREE.FloatType);
  landing.needsUpdate = true;                                   // data: NoColorSpace, nearest, no mipmaps

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(scatter, 3));   // where each one starts
  geometry.setAttribute("aDelay", new THREE.BufferAttribute(delay, 1));
  const uniforms = {
    uFigure: { value: landing },
    uProgress: { value: 0 },
    uDpr: { value: 1 },
    uSize: { value: 12 },                              // a point at one unit away, in CSS pixels
    uColorA: { value: token("--primary") },
    uColorB: { value: token("--accent") },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform sampler2D uFigure;
      uniform float uProgress;
      uniform float uDpr;
      uniform float uSize;
      attribute float aDelay;
      varying vec2 vUv;                                             // the landing place, for colour

      void main() {
        int side = textureSize(uFigure, 0).x;
        vec4 home = texelFetch(uFigure, ivec2(gl_VertexID % side, gl_VertexID / side), 0);
        float t = clamp((uProgress - aDelay * 0.45) / 0.55, 0.0, 1.0);
        t = t * t * (3.0 - 2.0 * t);
        vec3 p = mix(position, home.xyz, t);
        vUv = vec2(home.w, (home.y + 0.8) / 1.6);
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = uSize * uDpr / -view.z;                      // nearer is larger
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      vec3 toOklab(vec3 c) {
        vec3 m = mat3(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;
        return mat3(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087)
             * pow(max(m, 0.0), vec3(1.0 / 3.0));
      }
      vec3 fromOklab(vec3 c) {
        vec3 m = mat3(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * c;
        return max(mat3(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076)
             * (m * m * m), 0.0);
      }

      void main() {
        vec2 c = gl_PointCoord * 2.0 - 1.0;
        float r = dot(c, c);
        if (r > 1.0) discard;
        float soft = 1.0 - smoothstep(0.55, 1.0, r);                // a round dot with a soft rim
        gl_FragColor = vec4(fromOklab(mix(toOklab(uColorA), toOklab(uColorB), vUv.x)), soft);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;                        // its bounds are the cloud's, not the chart's
  const chapter = figure.closest<HTMLElement>("[data-chapter]") ?? figure;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: chapter, start: "top top", end: "+=200%", scrub: 1 },
    onUpdate: draw,
  })
    .fromTo(uniforms.uProgress, { value: 0 }, { value: 1, duration: 1 }, 0)
    .fromTo(points.rotation, { y: 0.6 }, { y: 0, duration: 1 }, 0);
  return { object: points, material, timeline, dispose: () => landing.dispose() };
};
```

- **Cost:** one texel fetch and a mix a particle, and a small disc of fragments each: 4,096 points cost less than one full-frame quad. A float texture needs no extension under WebGL 2 when read with `texelFetch` (or filtered `NearestFilter`); linear filtering of 32-bit floats still does.
- **Its still:** progress 1, the chart whole; where it must be read closely, an SVG of the same data with HTML labels (D6).
- **On a page:** the numbers are the brief's or the research note's, sourced in the words beside them; a made-up chart is a placeholder in the report. `gl_VertexID` picks each point's texel, so there is no index attribute, and a second figure is a second `DataTexture` of the same size: the shape changes with nothing rebuilt.

## The shader in React

Under React Three Fiber 9.8 and drei 10.7 a recipe keeps every rule above; only the wiring changes. drei's `shaderMaterial` turns the uniforms and the two sources into a class, fiber's `extend` turns the class into a component, the Canvas draws on demand, and GSAP tweens the uniforms inside `useGSAP` and asks for each frame with `invalidate()`. The poster, the lazy import, the checks and the probe are the stage in [Three.js](threejs.md#react-three-fiber-and-drei), unchanged; this scene takes the place of its model.

| Rule | Value and reason |
|---|---|
| `shaderMaterial(uniforms, vertex, fragment)` | Returns a `ShaderMaterial` class whose uniforms are also properties (`material.uBend`). Each instance clones the uniforms it was given: tween the instance's own (`ref.current.uniforms.uBend`), never the object passed in |
| `extend(Class)` returns a component | Fiber 9: `const FlutedGlass = extend(FlutedGlassMaterial)` is typed from the class, with no lower-case tag and no `ThreeElements` declaration |
| `frameloop="demand"` *(critical)* | A frame is drawn after a React change or an `invalidate()`. The timeline's `onUpdate` calls `invalidate()`, so the shader draws while the scroll moves it and never at rest |
| No `useFrame` | Nothing runs per frame by itself; uniforms change only in the timeline and in a resize effect |
| Tone mapping | Fiber turns on ACES filmic by default, and the shader's `tonemapping_fragment` would apply it to the page's colours. `flat` on the Canvas, or `toneMapped={false}` on the material, keeps them equal to the CSS |
| Textures by hand *(critical)* | Fiber tags `SRGBColorSpace` only on props named like a built-in colour map (`map`, `emissiveMap`). A texture given to `uMap` stays `NoColorSpace` and renders pale unless tagged, in `useTexture`'s `onLoad`, which runs before drei uploads it |
| Resolution | `size` times `viewport.dpr` from `useThree`, written in a layout effect, then `invalidate()` |
| Hot reload | `key={FlutedGlassMaterial.key}`: the class gets a new key each time its module runs, so an edited shader replaces the material instead of keeping the old program |
| Disposal | Fiber frees the material and geometry it made; `useGSAP` reverts the timeline and its ScrollTrigger. `useTexture` keeps the gradient cached for a remount: `useTexture.clear(url)` when the stage gives the scene up for good |
| A shader that fails | `gl.debug.onShaderError`, set in `onCreated`, calls the stage's give-up callback: three reports there instead of throwing, and the poster stays |

The material, from recipe 1's sources:

```ts
// fluted-glass-material.ts
import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
import { FLUTED_FRAGMENT, FLUTED_VERTEX } from "./recipes/fluted-glass";

export const FlutedGlassMaterial = shaderMaterial(
  {
    uMap: null as THREE.Texture | null,
    uPicture: new THREE.Vector2(1, 1),
    uResolution: new THREE.Vector2(1, 1),
    uFlutes: 18,
    uBend: 1.5,
    uShift: 0,
    uGlint: new THREE.Color(),
  },
  FLUTED_VERTEX,
  FLUTED_FRAGMENT,
);

export type FlutedGlassImpl = InstanceType<typeof FlutedGlassMaterial>;
export const FlutedGlass = extend(FlutedGlassMaterial);     // fiber 9: a component typed from the class
```

The scene, loaded lazily by the stage once its checks pass, with the probe beside it as in [Three.js](threejs.md#react-three-fiber-and-drei); `readToken` is the stage's, kept as a small module of its own:

```tsx
// fluted-glass-scene.tsx
import { Suspense, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { FlutedGlass, FlutedGlassMaterial, type FlutedGlassImpl } from "./fluted-glass-material";
import { readToken } from "./read-token";
import { Probe } from "./probe";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const GRADIENT = "/scene/gradient.webp";
useTexture.preload(GRADIENT);
const asColour = (map: THREE.Texture) => { map.colorSpace = THREE.SRGBColorSpace; };   // before the upload

type Trigger = Readonly<{ trigger: RefObject<HTMLElement | null> }>;
type SceneProps = Trigger & Readonly<{ onReady: () => void; onSlow: () => void }>;

function Glass({ trigger }: Trigger) {
  const map = useTexture(GRADIENT, asColour);
  const glass = useRef<FlutedGlassImpl>(null);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const invalidate = useThree((s) => s.invalidate);
  const glint = useMemo(() => readToken(trigger.current ?? document.body, "--background"), [trigger]);
  const { width, height } = map.image as HTMLImageElement;

  useLayoutEffect(() => {
    glass.current?.uResolution.set(size.width * dpr, size.height * dpr);
    invalidate();
  }, [size, dpr, invalidate]);

  useGSAP(() => {
    const material = glass.current;
    if (!material || !trigger.current) return;
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: trigger.current, start: "top bottom", end: "bottom top", scrub: 1 },
      onUpdate: () => invalidate(),                        // one frame per change, none at rest
    })
      .fromTo(material.uniforms.uBend, { value: 1.5 }, { value: 0.35, duration: 1 }, 0)
      .fromTo(material.uniforms.uFlutes, { value: 18 }, { value: 10, duration: 1 }, 0)
      .fromTo(material.uniforms.uShift, { value: 0 }, { value: 0.5, duration: 1 }, 0);
  }, { dependencies: [invalidate] });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <FlutedGlass key={FlutedGlassMaterial.key} ref={glass} uMap={map} uPicture={[width, height]}
        uGlint={glint} dithering />
    </mesh>
  );
}

export default function FlutedGlassScene({ trigger, onReady, onSlow }: SceneProps) {
  return (
    <Canvas dpr={[1, 2]} frameloop="demand" flat
      gl={{ antialias: false, powerPreference: "default", failIfMajorPerformanceCaveat: true }}
      onCreated={({ gl }) => { gl.debug.onShaderError = onSlow; }}   // a program that fails: the poster stays
      style={{ pointerEvents: "none" }}                               // wheel and touch belong to the page
    >
      <Suspense fallback={null}>
        <Glass trigger={trigger} />
        <Probe onReady={onReady} onSlow={onSlow} />
      </Suspense>
    </Canvas>
  );
}
```

- **Why each piece sits where it does:** the texture is tagged in `onLoad` because drei uploads it in the effect that follows (tagged after the upload, it would need `needsUpdate`); the timeline lives in the component that owns the material, so `useGSAP` reverts both together; `flat` leaves tone mapping off for the whole Canvas, right for a quad whose colours are the page's.
- **Another recipe** changes the material module and the timeline's tweens only. Two textures load in one `useTexture([first, next], …)`; recipe 7 adds its pointer listener in an effect with the plain stage's cleanup; recipe 10 passes its `BufferGeometry` as `geometry={…}` from a `useMemo` and disposes it in that effect's cleanup, since fiber frees only what JSX made.
- **Compiled under the poster:** the probe draws back to back for two seconds while the poster still covers the canvas, so the program is built there and the first scrubbed frame does not stall.

## Outdated code and its fix

Each line is shader code an agent may remember from GLSL ES 1.00 or an older three.js, and what WebGL2 and release 186 want instead. A page carries none of the left column (SHD-07).

| Outdated | Current | Why |
|---|---|---|
| `attribute vec3 position;` in a raw vertex shader | `in vec3 position;` | ES 3.00 reserves `attribute`; only three's `ShaderMaterial` keeps it working through a macro |
| `varying vec2 vUv;` | `out vec2 vUv;` in the vertex stage, `in vec2 vUv;` in the fragment | The same; `varying` is reserved in ES 3.00 |
| `gl_FragColor = …` in a raw shader | `out vec4 fragColor;` declared and written | ES 3.00 has no `gl_FragColor`; inside a `ShaderMaterial` it is three's alias and stays right there |
| `texture2D(s, uv)`, `textureCube(s, dir)` | `texture(s, uv)`, `texture(s, dir)` | One overloaded function in ES 3.00 |
| `texture2DLodEXT`, `texture2DGradEXT` | `textureLod`, `textureGrad` | Core in ES 3.00, no extension |
| `#extension GL_OES_standard_derivatives : enable` | Nothing: `dFdx`, `dFdy`, `fwidth` are core | WebGL2 has them built in |
| `gl_FragData[n]` with `WEBGL_draw_buffers` | `layout(location = n) out vec4 …` | Several outputs are core in ES 3.00 |
| `precision mediump float;` as the default | `precision highp float;` | WebGL2 hardware supports `highp` in fragment shaders; `mediump` breaks coordinates, time and hashes on phones |
| `fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453)` | An integer hash on `uint` | Differs between GPUs and fails at `mediump`; ES 3.00 has 32-bit integers and bit operations |
| Constants worked out by hand because built-ins were not constant | `const vec3 L = normalize(vec3(…));` | ES 3.00 folds built-ins called on constants |
| `float` loop counters and `mod()` on whole-number floats | `int` counters, `%` and the bit operators | Integers are real 32-bit types in ES 3.00 |
| `mainImage(out vec4 fragColor, in vec2 fragCoord)` with `iResolution`, `iTime`, `iMouse` | `void main()` reading `gl_FragCoord.xy`, `uResolution`, `uProgress`, `uPointer` | WebGL2 calls `main()`; on a page time enters as scroll progress |
| `material.extensions = { derivatives: true }` | Remove it | Derivatives are core in WebGL2 and the option is gone; `extensions` now holds only `clipCullDistance` and `multiDraw` |
| `glslVersion: THREE.GLSL3` on a `ShaderMaterial` only to write `in` and `out` | Leave `glslVersion` unset | A `ShaderMaterial` already compiles as ES 3.00; `GLSL3` only removes the `gl_FragColor` alias |
| `#include <encodings_fragment>` | `#include <colorspace_fragment>` | Renamed with the move to colour spaces |
| `#include <output_fragment>` | `#include <opaque_fragment>` | Renamed |
| `sRGBToLinear()`, `LinearTosRGB()` in GLSL | `sRGBTransferEOTF()`, `sRGBTransferOETF()` | Renamed in three's colour-space chunk |
| `THREE.Clock` feeding `uTime` | `uProgress` from the scroll; `THREE.Timer` where a clock is truly needed | `Clock` is deprecated, and on a page time enters as scroll progress |
| A lattice packed as `p.x + p.y * 57.0` before one float hash | One `mixBits` round per axis | Cells collide ((57, 0) hashes like (0, 1)); floats lose the sum's low bits past a few thousand |
| Simplex noise built on `mod289` and a permutation polynomial | Simplex on an integer hash | A workaround for GLSL ES 1.00, which had no integers; WebGL 2 does |
| `uint(p)` on a float that can be negative | `uint(int(p))`, `uvec2(ivec2(p))` | Undefined for negative values; some GPUs return 0 |
| `texture2D()` | `texture()`, `textureLod()`, `texelFetch()` | GLSL ES 3.00; the alias exists only inside a `ShaderMaterial` |
| `gl_FragColor` in a hand-written GLSL 3 shader | `out vec4 fragColor;` | Removed from GLSL ES 3.00; three.js aliases it in a `ShaderMaterial` only |
| `varying` / `attribute` in a `RawShaderMaterial` set to `GLSL3` | `in` / `out` | GLSL ES 3.00 qualifiers |
| `LinearTosRGB()`, `sRGBToLinear()`, `linearToOutputTexel()` in a custom shader | `sRGBTransferOETF()`, `sRGBTransferEOTF()`, or the colour-space chunk | Renamed; the chunk follows `renderer.outputColorSpace` |
| `texture.encoding = THREE.sRGBEncoding` | `texture.colorSpace = THREE.SRGBColorSpace` | `encoding` was removed |
| `THREE.LinearEncoding` on a noise or data texture | `THREE.NoColorSpace` | Data has no colour space; `LinearSRGBColorSpace` claims one |
| `renderer.outputEncoding` | `renderer.outputColorSpace` | Removed |
| `THREE.Clock` driving `uTime` | `uProgress` from a scrubbed GSAP timeline; `THREE.Timer` only where time is truly needed | D8: time enters only as scroll progress |
| A `mainImage(…)` entry point reading `iTime` and `iResolution` | `void main()` with `vUv`, `uProgress`, `uResolution` | A sandbox's entry point; a page's shader is written for the page |
| `THREE.Math.lerp`, `THREE.Math.clamp` | `THREE.MathUtils.lerp`, `THREE.MathUtils.clamp` | Renamed |
| Mixing token colours in HSV or HSL | `mixOklab` | HSV's value is not lightness; the blend passes through invented hues and grey |
| `gl_FragColor` in a raw GLSL ES 3.00 shader | `out vec4 fragColor;` | 3.00 has no `gl_FragColor`; three's `ShaderMaterial` keeps it working through an alias |
| `texture2D(map, uv)`, `textureCube(…)` | `texture(map, uv)` | ES 3.00 has one overloaded name |
| `gl_FragDepthEXT` with `#extension GL_EXT_frag_depth : enable` | `gl_FragDepth` | Core in WebGL 2; three aliases the old name |
| `#extension GL_OES_standard_derivatives : enable` for `fwidth` | Nothing | Core in ES 3.00 |
| `material.extensions = { fragDepth: true, derivatives: true }` | Remove it | In three 0.186 `extensions` holds only `clipCullDistance` and `multiDraw` |
| A `uInverseModel` uniform because ES 1.00 has no `inverse()` | `inverse()` in the shader, or the matrix from `onBeforeRender` | ES 3.00 has `inverse`, `transpose` and `round` |
| `floor(x + 0.5)` for rounding | `round(x)` | Built in since ES 3.00 |
| Loops unrolled by hand, or bounded only by literals | `for` loops with a `break`, capped by a constant | ES 1.00's loop rules are gone; the cap stays for cost |
| `BoxBufferGeometry`, `PlaneBufferGeometry` | `BoxGeometry`, `PlaneGeometry` | The `Buffer` names were removed |
| `THREE.Math.degToRad` | `THREE.MathUtils.degToRad` | Renamed |
| `renderer.outputEncoding = THREE.sRGBEncoding` | `renderer.outputColorSpace = THREE.SRGBColorSpace` | `encoding` gave way to colour spaces |
| `THREE.Clock` feeding a uniform's time | `THREE.Timer`; on a page, `uProgress` from the timeline | `Clock` is deprecated, and page shaders take no time |
| `setPixelRatio(window.devicePixelRatio)` | `Math.min(devicePixelRatio, 2)`, halved for a march | A 3x screen shades 2.25 times a 2x one's pixels for nothing visible |
| `texture2D(uMap, vUv)`, `textureCube` | `texture(uMap, vUv)` | GLSL ES 3.00 has one overloaded `texture()`; three keeps the old names compiling inside a `ShaderMaterial` only |
| `texture2DLodEXT`, `texture2DGradEXT` under `#extension GL_EXT_shader_texture_lod` | `textureLod`, `textureGrad` | Core in WebGL 2 |
| `#extension GL_OES_standard_derivatives` | Nothing | `dFdx`, `dFdy` and `fwidth` are core in GLSL ES 3.00 |
| A texel read by `texture2D` at `(i + 0.5) / size` with `NearestFilter` | `texelFetch(tex, ivec2(i, j), 0)` | Exact, with no filter and no rounding to get wrong |
| Padding textures to a power of two for mipmaps or repeat | Any size | WebGL 2 handles every size |
| `sRGBToLinear(…)`, `LinearTosRGB(…)` in a shader | `sRGBTransferEOTF(…)`, `sRGBTransferOETF(…)` | Renamed in three's colour-space chunk |
| A video decoded nowhere in a `ShaderMaterial` | `sRGBTransferEOTF(texture(uVideo, uv))` | Video frames are uploaded without sRGB decoding; only built-in materials decode them |
| A `requestAnimationFrame` loop setting `videoTexture.needsUpdate = true` | `VideoTexture` updates itself per video frame; draw from `video.requestVideoFrameCallback` | No loop of the scene's own |
| `THREE.Clock` and `getElapsedTime()` driving an effect | `uProgress` from the scrubbed timeline (and `THREE.Timer` where a clock is truly needed) | The page's scene moves by the scroll only |
| `THREE.ImageUtils.loadTexture(url)` | `new THREE.TextureLoader().loadAsync(url)` | Removed |
| `THREE.LinearMipMapLinearFilter` | `THREE.LinearMipmapLinearFilter` | The old spelling survives only as a legacy alias |
| `gl_FragColor` in a `RawShaderMaterial` or with `glslVersion: THREE.GLSL3` | An `out vec4` of your own | Neither defines the alias |
| `gl_FragColor`, `texture2D`, `attribute`, `varying` in a `RawShaderMaterial` or a plain WebGL 2 shader | `#version 300 es`, `in`/`out`, `out vec4 fragColor;`, `texture()` | GLSL ES 3.00; three's aliases exist only inside `ShaderMaterial` |
| `#extension GL_EXT_shader_texture_lod`, `texture2DLodEXT` | `textureLod(map, uv, level)` | Core in GLSL ES 3.00 |
| `#extension GL_OES_standard_derivatives : enable` before `fwidth` | Nothing | Core in GLSL ES 3.00 |
| `#extension GL_EXT_draw_buffers`, `gl_FragData[1]` | `layout(location = 1) out vec4 name;` with `glslVersion: THREE.GLSL3`, into `new THREE.WebGLRenderTarget(w, h, { count: 2 })` | Several outputs are core; `WebGLMultipleRenderTargets` was removed |
| An `aIndex` attribute and `texture2D(map, (vec2(mod(i, w), floor(i / w)) + 0.5) / size)` | `texelFetch(map, ivec2(gl_VertexID % w, gl_VertexID / w), 0)` | `gl_VertexID`, `gl_InstanceID`, integer `%` and `texelFetch` are core in WebGL 2 |
| `renderer.extensions.get("OES_texture_float")`, `"OES_texture_half_float"`, `"WEBGL_color_buffer_float"` | `renderer.extensions.has("EXT_color_buffer_float")` or `"EXT_color_buffer_half_float"` before rendering into float | Float textures are core in WebGL 2; rendering into them is what still needs checking |
| `FloatType` targets for every GPU computation | `gpu.setDataType(THREE.HalfFloatType)` unless the values need float's precision | Half float renders and filters on far more GPUs, at half the memory |
| A `PlaneBufferGeometry(2, 2)` mesh and an `OrthographicCamera` for a full-screen pass | `new FullScreenQuad(material)` from `three/addons/postprocessing/Pass.js` | One triangle with its own camera; the `*BufferGeometry` names are gone |
| `three/examples/jsm/misc/GPUComputationRenderer.js` | `three/addons/misc/GPUComputationRenderer.js` | The documented specifier |
| `THREE.ParticleSystem`, `THREE.PointCloud`, `ParticleBasicMaterial`, `PointCloudMaterial` | `THREE.Points`, `THREE.PointsMaterial` | Renamed long ago |
| `geometry.addAttribute(name, attribute)` | `geometry.setAttribute(name, attribute)` | Renamed |
| `pass.renderToScreen = true` on the last pass | Nothing | The composer draws its last enabled pass to the canvas |
| `new ShaderPass(GammaCorrectionShader)` at the end of the chain | `new OutputPass()` | Applies tone mapping, exposure and the output colour space, once |
| `new SMAAPass(width, height)`; `new ShaderPass(FXAAShader)` with a resolution set by hand | `new SMAAPass()`; `new FXAAPass()` | The composer sizes both, pixel ratio included |
| `composer.render(clock.getDelta())` | `composer.render()` | The composer keeps its own `Timer`; a page drawing on scroll passes nothing |
| `new THREE.Clock()` for a simulation's step | `new THREE.Timer()`, `timer.connect(document)`, `timer.update(now)` once a frame | `Clock` is deprecated; `Timer` handles hidden tabs |
| `renderer.readRenderTargetPixels(…)` in every frame | No read; or `await renderer.readRenderTargetPixelsAsync(…)` once | The synchronous read stalls the frame |
| `fract(sin(dot(p, …)) * …)` to seed particles or cells | An integer hash on `uvec2` | The sine hash loses precision at `mediump` and differs between GPUs |
| `getExtension("EXT_disjoint_timer_query")`, `ext.createQueryEXT()` | `EXT_disjoint_timer_query_webgl2` with `gl.createQuery()` and `gl.beginQuery(ext.TIME_ELAPSED_EXT, query)` | The WebGL 1 extension is absent from WebGL 2, the only context three r163 and later make |
| A frames-a-second counter as the measure | Milliseconds per frame, and late frames while scrubbing | A counter stops at the display's rate and reads low at rest under on-demand drawing |
| `renderer.setAnimationLoop(render)` always running, `uTime` advanced each frame | The timeline's `onUpdate` draws; `uProgress` is tweened | A still page spends nothing, and time enters only as progress (D8) |
| A loop counted by a `#define` | A uniform count under a fixed ceiling | Allowed in GLSL ES 3.00; not unrolled on Windows; lowered with no recompile |
| `precision mediump float;` for a whole shader on phones | `highp`, with `mediump` per temporary after a measurement | Positions, hashes and sums break at 16 bits |
| `fract(sin(dot(p, k)) * 43758.5453)` | An integer hash on `uint` | Exact on every GPU |
| `texture2DLodEXT`, `#extension GL_EXT_shader_texture_lod`, `#extension GL_OES_standard_derivatives` | `textureLod`, `textureGrad`, `dFdx`, `fwidth`, no extension | Core in GLSL ES 3.00 |
| `getExtension("WEBGL_lose_context").loseContext()` by hand | `renderer.forceContextLoss()`, `renderer.forceContextRestore()` | The same extension, through the renderer |
| `getExtension("OES_texture_float")` for a float target | `type: THREE.HalfFloatType`; three enables `EXT_color_buffer_float` or `EXT_color_buffer_half_float` where present | WebGL 2 has float textures built in; drawing into them is the extension |
| `gl_FragColor = texture2D(uMap, vUv);` in a `RawShaderMaterial` with `glslVersion: THREE.GLSL3` | `out vec4 fragColor;` and `fragColor = texture(uMap, vUv);` | GLSL ES 3.00 has neither `texture2D` nor `gl_FragColor`; only a `ShaderMaterial` keeps the old names compiling, through aliases |
| `attribute` and `varying` in a raw GLSL ES 3.00 shader | `in` and `out` (`in` again for the fragment's inputs) | Removed in 3.00; a `ShaderMaterial` aliases them, a raw one does not |
| `uniform float uTime` advanced every frame in `requestAnimationFrame` | `uProgress` tweened by a scrubbed GSAP timeline, `onUpdate: draw` | A page's shader has no clock (D8): time is scroll progress, and a frame is drawn only when it moves |
| `fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453)` | An integer hash on `uvec2` | The sine form loses precision at `mediump` and on large inputs, and differs between GPUs |
| A Bayer matrix as a 64-entry `float[]` or an 8 by 8 texture | The rank from the cell's bits, as in recipe 3 | Integer operations are core in GLSL ES 3.00: nothing to upload or index |
| `OES_texture_float` for a float `DataTexture`; an `aIndex` attribute to find a texel | Nothing under WebGL 2, read with `texelFetch`; `gl_VertexID` | Both are core; only linear filtering of 32-bit floats needs `OES_texture_float_linear` |
| `#include <encodings_fragment>`, or `linearToOutputTexel()` written by hand | `#include <tonemapping_fragment>` then `#include <colorspace_fragment>` | Renamed in r154; the chunk follows the renderer's output space and a render target's own |
| `extend({ FlutedGlassMaterial })` with a global `JSX.IntrinsicElements` entry | `const FlutedGlass = extend(FlutedGlassMaterial)` | Fiber 9 returns a typed component from a class; React 19 dropped the global `JSX` namespace |
| `useFrame(({ clock }) => { ref.current.uTime = clock.getElapsedTime(); })` | A `useGSAP` timeline whose `onUpdate` calls `invalidate()` | No loop under `frameloop="demand"`; `Clock` is deprecated (r183) |
| `TweenMax.to(uniforms.uProgress, 1, { value: 1 })` | `gsap.to(uniforms.uProgress, { value: 1, duration: 1 })` | GSAP 3 has one `gsap` object, the duration a property |

## Checks

| Id | What to verify | How to tell | Fix | Kind |
|---|---|---|---|---|
| SHD-01 | The page has its own shader | A new page whose scene uses built-in materials only, with no brief that turned D8 off; a shader not named for what it does | Write the scene's shader from the subject's material ([The page's shader](#the-pages-shader)) | machine |
| SHD-02 | It shows the subject | A plasma, tunnel, starfield, fractal zoom, rainbow palette or noise blob with nothing of the subject in it; on the quiet scene, a shader that is not made from a D3 asset; two effects stacked | Rebuild it from the screens, the data, the structure or the asset | judgement |
| SHD-03 | No loop of its own | `uTime` written every frame, `setAnimationLoop` left running, or `requestAnimationFrame` redrawing while nothing changes; a simulation the brief did not ask for | Tween uniforms with the scrubbed timeline and draw from `onUpdate` | machine |
| SHD-04 | Reversible under the scroll | Scrolling back does not return the picture exactly; feedback or ping-pong state where the brief asked for none | Make every look a function of `uProgress` and `uPointer` | judgement |
| SHD-05 | Colour from the tokens | A hue in the shader that is no token; colours mixed in sRGB or RGB where they blend; a fragment shader that reaches the screen without the tone-mapping and colour-space chunks; banding on a soft gradient | Linear token uniforms, OKLab mixing, the two chunks, dithering | machine |
| SHD-06 | Within budget | Below 60 frames a second while scrubbing in a 1512 by 800 window on a laptop's integrated GPU; a canvas over pixel ratio 2 or 1.5 megapixels; more than 64 march steps, 16 shadow steps, 5 AO samples or 5 noise octaves; ray marching at full resolution; more than one extra render target without the brief | Lower the resolution, the steps, the octaves; precompute into a texture | machine |
| SHD-07 | Compiles everywhere | A reserved word or a double underscore as a name; a loop bound that is not constant; `fract(sin(…))` hashing; a helper called many times in a large source; no `compileAsync` before the canvas shows | Rename, bound, hash with integers, shrink, warm | machine |
| SHD-08 | Fails to the still | No `onShaderError` or context-loss handler; an empty or black frame when the shader is broken on purpose or the context is lost | Show the still; rebuild on `webglcontextrestored` | machine |
| SHD-09 | Edges are clean | A hard `step` on a visible edge; shimmer on a minified image without mipmaps; aliasing on stripes or a halftone at 1512 by 800 | `fwidth` with `smoothstep`; mipmaps; a lower frequency | machine |
| SHD-10 | Safe to look at | A flash more than three times a second; large high-contrast stripes moving; motion under reduced motion | Slow it, lower its contrast, show the still | machine |
| SHD-11 | Text stays readable | Text over the shader under 4.5:1 on its worst frame | Move the text beside it, or set it on a panel | machine |
| SHD-12 | The still is the shader's | A still drawn separately, or one that does not match the shader's frame at rest | Capture it from the canvas at the telling frame | judgement |
| SHD-13 | Simulations only when asked | A fluid, buffer particles, reaction-diffusion or cellular automaton on a page whose brief did not ask; one that runs off screen, without a pause control, or under reduced motion | Replace by a stateless form driven by the scroll, or pause it | judgement |
| SHD-14 | Written for the page | Code pasted from elsewhere, recognisable by its comments, names or structure; a shader no one could say the purpose of | Write it again for this page | judgement |
| SHD-15 | Seen on a real GPU | The report does not say whether the shader ran on a real GPU, or claims it did on a software renderer's evidence | Look on a real machine, or say it was not seen | judgement |

## Other approaches

- **A shader on every page.** House (D8): the scene of every new page is drawn with a shader written for it, quiet on kinds that sell with photographs. Other approaches: built-in materials only, with a shader only where an effect needs one (the house's way until that day, still right for an edit and for a brief that turns D8 off); a full-screen shader ground behind the page, which breaks E7's one canvas and puts motion under text.
- **What drives it.** House: the scroll, through a scrubbed GSAP timeline, drawing on demand. Other approaches: an ambient shader animated by time, right only when the brief asks for ambient motion, with a pause control and the still under reduced motion; a shader driven by sound or a webcam, not on a page.
- **Where its craft comes from.** House: written for the page from the techniques in this module. Another approach: porting a published shader whole, which brings a look nobody chose and code nobody can maintain, and is not done.
- **Which language.** House: GLSL ES 3.00 in a `ShaderMaterial` under `WebGLRenderer`. Other approaches: TSL node materials, which compile to both WebGL 2 and WebGPU and are right when the page has chosen `WebGPURenderer` ([Three.js](threejs.md#webgpu-and-the-webgl-fallback)); WGSL by hand, right only for compute work no page needs.
- **Sound from a shader.** Generating audio in a shader is a technique of its own; a page plays no sound on entry and none from its scene, so it is not used.
- **Where the words come from.** This module is Devault's own, written for `three@0.186.1` and WebGL2; every shader in it was compiled in a real WebGL2 context, and every import and name checked against the published packages.
