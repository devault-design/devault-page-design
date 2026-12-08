# Web stack

> How the stack-neutral rules of the other modules land in real web stacks: plain HTML and CSS, Tailwind CSS v4, React 19, Next.js 16 and shadcn/ui, with a one-line index of the other stack tables, and how GSAP, the default scripted engine, is set up in each stack. Read it when the skill runs inside an existing project, or when a rule needs its exact Tailwind, React or Next.js spelling. Inside the product the pinned kit decides imports and file shape: read [The kit](kit.md) instead and use this module only for the Tailwind and React details. Design decisions stay in their own modules ([Colour](color.md), [Motion](motion.md), [Performance](performance.md), [Accessibility](accessibility.md)); this one says how to spell them in code.

## Contents

- [Essentials](#essentials)
- [Choosing the stack](#choosing-the-stack)
- [Plain HTML and CSS](#plain-html-and-css)
- [Tailwind CSS v4](#tailwind-css-v4)
- [React 19](#react-19)
- [Next.js 16](#nextjs-16)
- [shadcn/ui](#shadcnui)
- [Companion libraries](#companion-libraries)
- [Working in an existing project](#working-in-an-existing-project)
- [The other stack tables](#the-other-stack-tables)
- [For product UI](#for-product-ui)
- [Checks](#checks) · [Other approaches](#other-approaches)

## Essentials

1. **Inside the product: React function components in TSX, Tailwind v4, GSAP by default for scroll and time, `motion/react` alone on a page that needs none of its work or beside GSAP for component state (HOUSE.md G2), the kit's imports.** One section is one component; copy and slots are props. See [The kit](kit.md). Anywhere else, find the project's stack first and follow it; with none named, use HTML plus Tailwind v4.
2. **Tailwind v4 is CSS-first.** `@import "tailwindcss";` then `@theme { … }`. No `tailwind.config` for a new project, no `@tailwind base/components/utilities`, no `bg-gradient-to-*` (it is `bg-linear-to-*`), `size-*` for squares, `shrink-0`, `text-balance`.
3. **Colour is a token, never a literal.** The 14 colour tokens are `--color-<name>` theme variables used as `bg-background`, `text-muted-foreground`, `border-border`. No hex in a section, no palette class such as `bg-blue-500`, no `bg-[var(--color-x)]` (the generated utility exists).
4. **Never define `--spacing-<size word>`** (`xs`, `sm`, `md`, `lg`, `xl`, `2xl`…). Tailwind sizes `w-`, `max-w-`, `p-`, `gap-` from that namespace; `--spacing-xl: 40px` turns `max-w-xl` into 40px. The spacing scale is already a multiple of 4px.
5. **Class names must be complete strings in source.** `bg-${color}-500` is never generated. Map variants to whole tokens (`colorMap[color]`) or use `cva`.
6. **Dark mode is a variable swap**, not a second set of classes: repoint the semantic variables in a `.dark` block outside `@theme` and without `inline`, so utilities read the variable at render time.
7. **Own element rules go in `@layer base`.** Unlayered element rules (say `p { margin: 0 }` or `img { max-width: 100% }`) beat every Tailwind utility, because utilities live inside a layer.
8. **React 19.2.1 or newer** on any Server Components endpoint (19.2.0 shipped an unauthenticated remote-code-execution flaw). `ref` is a plain prop; do not write new `forwardRef`.
9. **Server Components by default; `'use client'` only on leaf nodes** that need state, effects or events. Never mark a whole page client for one button.
10. **Compute derived values during render.** No `useEffect` for derived state or event handling; no state for what can be calculated; effects clean up what they start; every reactive value is in the dependency array.
11. **Next.js 16 renamed `middleware.ts` to `proxy.ts`** (`export function proxy`); caching is explicit (`cacheComponents`, `use cache`, `cacheLife`, `cacheTag`, `updateTag`); `images.remotePatterns`, never `images.domains`. Read the installed version's own docs before writing, because training data is older.
12. **A shadcn component is source you own.** Add with the CLI, extend with `className`, `cva` and `cn()`, never edit the generated file to restyle one use; keep its built-in ARIA and focus handling instead of overriding it.
13. **Match the base.** `asChild` exists on Radix-based shadcn only; Base UI composes with `render`. Check which base the project has before writing either.
14. **Existing stylesheets are append-only.** New imports go right after the last `@import`; reuse the project's token names; name the files you will touch before touching them and never delete a route or component tree without a plan the user approved.
15. **Native first, then the kit's primitive; outside the product, what the project has.** `details`, `dialog` and popover before any library; no toast, carousel or chart library on a marketing page (a simple chart is inline SVG); GSAP by default for scroll and time, `motion` alone where the page needs none of its work or beside GSAP in React for component state, and a hover or fade is CSS. In a project that already has a component library, use it rather than hand-rolling a `<div>` dropdown without focus management.
16. **GSAP, the default engine, lives in the component's lifecycle.** Register plugins once at module or app level (in React `gsap.registerPlugin(useGSAP)` too); create after mount inside `useGSAP({ scope })` or `gsap.context(fn, scope)`; revert on unmount; never call `gsap` during server rendering. ScrollSmoother is made once, in the page's root, before any ScrollTrigger, with the fixed nav outside its wrapper. The user runs `npm install gsap` (and `@gsap/react` for React); the skill installs nothing.
17. **A single-page app reads without script.** A bare Vite React page is pre-rendered at build time and hydrated in the browser ([A single-page app that reads without script](#a-single-page-app-that-reads-without-script)); an empty `#root` fails the floor.

## Choosing the stack

Precedence is the house one: the floor, then the brief and the project's conventions, then everything below.

| Situation | Use | Read |
|---|---|---|
| The product (`devault-page-design` chat) | React TSX, Tailwind v4, GSAP and `motion/react` each for its work (D5), the kit's imports | [The kit](kit.md) |
| A project exists | Its framework, styling system, component library, naming, formatting and file layout; match the surrounding files | Working in an existing project |
| No stack found and none named | Ask once; if the user leaves it open, plain HTML plus Tailwind v4 with one `index.html` and one stylesheet | Plain HTML and CSS |
| Next.js named | App Router, React 19, TypeScript strict, Tailwind v4, shadcn/ui, Lucide icons | Next.js 16 |
| Vue, Nuxt, Svelte, Astro, Angular, Laravel or a desktop or native stack | That stack's table | The other stack tables |

Defaults that hold in every stack: TypeScript strict with no `any`; named exports, PascalCase components, camelCase utilities; 2-space indent; mobile-first (unprefixed utilities are the phone, add `md:` and `lg:`); Tailwind utilities or scoped CSS, with inline `style` only for values computed at runtime.

## Plain HTML and CSS

A page that ships as files, with no build, is the stack where the neutral rules are written bare.

- **Document shell.** `<!doctype html>`, `lang`, `<meta charset>`, the viewport line (`width=device-width, initial-scale=1`), one `<title>`, one meta description, real landmarks (`header`, `nav`, `main`, `section` with a heading, `footer`), one `h1`.
- **Tokens as custom properties** on `:root`, named like the 14 colour tokens (`--background`, `--foreground`, `--primary`…), with the dark values under `@media (prefers-color-scheme: dark)` and a `[data-theme]` override if the page has a switch. Sections read the variables; no raw colour appears in a rule below the token block.
- **Cascade.** Put element defaults in `@layer base` and component rules in `@layer components`; later layers beat earlier ones regardless of specificity, which ends the fights where `.section` and `.cta` cancel each other and break section padding and margin. Keep selectors at one class deep.
- **Mobile-first media queries** with `min-width`; test below, at and above each breakpoint, and at 390, 768 and 1440 (the floor).
- **Reduced motion** is a media query around every animation: `@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }` as a floor, refined per effect in [Motion](motion.md).
- **Feature support.** Use feature detection (`@supports`, `CSS.supports`), never browser detection; give each modern feature a fallback that still reads (a solid colour behind a gradient, a stacked layout behind `grid` subgrid, a cross-fade behind a view transition); add polyfills only where the fallback is not enough; test in the target browsers.
- **Third-party engines** (a scroll scene, a canvas effect) are plain scripts that build their own DOM into a container. They do not care about the framework, so they drop into plain HTML, Next.js, Vue or a server-rendered page; serve the assets and place the script tag in the rendered HTML. See [Scroll and 3D](scroll-3d.md).
- **Selector hygiene.** If a `.section` rule and a `.cta` rule both set padding, merge them into one source of spacing rather than raising specificity.
- **GSAP with no build step** (the default engine). Load GSAP's own script, then each plugin the page uses, before any script that calls them; then `gsap.registerPlugin(...)` once with every plugin used, before the first tween. With a module build the imports are named, `import { gsap } from "gsap"` and `import { ScrollTrigger } from "gsap/ScrollTrigger"`, and the user installs the one public package (`npm install gsap`): every plugin, the formerly paid SplitText and MorphSVG included, comes from it, with no auth token or private registry. The CSS shows the finished page, and the script moves away from it ([Motion with GSAP](motion-gsap.md#the-licence-the-decision-and-installing)). With the smoother, everything that scrolls sits in `#smooth-wrapper` > `#smooth-content` and the fixed nav sits outside, as its sibling; the whole page's setup, markup, stylesheet and script, is [The default page](motion-gsap.md#the-default-page).

## Tailwind CSS v4

### Setup and file layout

- Vite (setup commands here and below are for the user to run, or to run only when asked; the skill installs nothing by itself): `npm i -D tailwindcss @tailwindcss/vite`, add `tailwindcss()` to the Vite plugins, one CSS entry with `@import "tailwindcss";`.
- Sources are detected automatically. Use `@source` only for a path the detector ignores (a package in `node_modules`, a generated folder): `@source "../node_modules/@acme/ui";`.
- Legacy `mode: "jit"` and the `content` array are v3. Remove them when migrating.
- Order in the entry file: `@import "tailwindcss";`, then the token file, then `@import "./base.css" layer(base);`. In a v3 project the `@tailwind` directives stay and imports go above them (below a directive they are dropped).

### The theme

`@theme` declares design tokens and generates the matching utilities. Declare a namespace and the utility exists:

```css
@import "tailwindcss";

@theme {
  --color-background: oklch(0.99 0 0);
  --color-foreground: oklch(0.2 0.02 260);
  --color-primary: oklch(0.55 0.2 275);
  --color-primary-foreground: oklch(0.98 0 0);
  --font-display: "Example Display", serif; /* example only: the kit's catalogue supplies the face by trait */
  --radius-card: 1rem;
  --shadow-glow: 0 0 20px rgb(139 92 246 / 0.3);
  --breakpoint-3xl: 120rem;
}
/* bg-background, text-primary-foreground, font-display, rounded-card, shadow-glow, 3xl:grid-cols-4 */
```

Namespaces that matter: `--color-*`, `--font-*`, `--text-*`, `--spacing-*` (see the warning below), `--radius-*`, `--shadow-*`, `--tracking-*`, `--ease-*`, `--animate-*`, `--breakpoint-*`.

Three modifiers:

| Form | Effect | Use |
|---|---|---|
| `@theme { … }` | Variables emitted only for utilities that are used | Default |
| `@theme static { … }` | Every variable emitted whether used or not, and utilities still generated | Tokens that raw CSS or `var()` reads too (a token file may use it for colour, font, text, tracking, radius, shadow and ease, leaving everything else in `:root`) |
| `@theme inline { … }` | Utilities hold the value itself, not a `var()` reference | A theme variable that points at another variable (`--color-primary: var(--primary)`), the shadcn pattern; without `inline` the resolved reference breaks when the inner variable is overridden |

Rules for the theme:

- **Primitives and semantics together.** Declare the ramp (`--color-blue-600`) and the role (`--color-accent-solid: var(--color-blue-600)`) in the same block; templates use only the role. A raw `bg-blue-600` in a component is the flag. In this skill the roles are the 14 house tokens; other naming schemes (`accent-solid`, `paper`, `ink`, `brand-500`) are mapped onto them, not added.
- **Never define `--spacing-<size word>`** (see Essentials 4); the safe reading is to map no scale onto that namespace at all (every step but 2px is already a multiple of the 4px unit: `p-6`, `p-10`, `p-16`). A single named length with a non-size name, such as `--spacing-navbar: 4.5rem` (creating `h-navbar`), cannot collide with `max-w-xl`, but prefer `--container-*` for widths or a plain custom property.
- **Nine names belong to Tailwind:** the three `--ease-*` and `--text-xs`, `-sm`, `-lg`, `-xl`, `-2xl`, `-3xl`. A scaffold that sets them changes `text-lg` and `ease-out` for the whole project. That is fine on a new project, a restyle or a full redesign; for one new page inside a project whose other pages must not move, keep those nine out of `@theme` and set them on the new page's root element instead.
- **Dark mode.** Declare the light values in `@theme`; put the dark values in a `.dark { … }` block outside `@theme` and without `inline`. For a `data-theme` switch: `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`. Class-based `darkMode: ["class"]` is the v3 spelling.
- **Opacity** comes from the slash modifier on the token (`bg-primary/10`, `text-foreground/70`); keep colour variables whole (OKLCH in v4, or HSL channels without the `hsl()` wrapper in a v3 project) so the modifier works.
- **Solid fills sit on the 600 step**, not 500: white text on most 500 hues fails 4.5:1. Colour choice itself belongs to [Colour](color.md).
- **A theme with one-off values** belongs in `@theme`, not in `[]`: an arbitrary value (`w-[350px]`, `top-[117px]`) is for a genuine one-off, never for a value the page uses twice; never `style={{ top: '117px' }}` for something Tailwind can say.

### Utilities that changed or are worth knowing

| Do | Not |
|---|---|
| `bg-linear-to-r`, `bg-linear-to-b` | `bg-gradient-to-*` |
| `size-4`, `size-8`, `size-12` | `w-4 h-4` pairs |
| `shrink-0` | `flex-shrink-0` |
| `text-balance` on headings with a readable `max-w-*`; `text-pretty` on body | Fixed line breaks |
| `wrap-anywhere` on unpredictable text (URLs, identifiers, user content) with `min-w-0` on the flexible parent | Letting a long token widen a flex row |
| Compact labels: `flex flex-wrap gap-2` for collections; for one label `whitespace-nowrap min-w-0 truncate` and `shrink-0` on controls | Hidden overflow on chips |
| `truncate` or `line-clamp-*` for bounded text | Unbounded titles |
| `aspect-video`, `aspect-square`, or explicit width and height on every image wrapper | An image box with no reserved space (layout shift) |
| `object-cover`, `object-contain` | A stretched image |
| `@container` plus `@lg:` variants for component-level responsiveness; Tailwind 4.3 adds `@container-size` when both dimensions matter | The legacy container-queries plugin |
| `space-y-*` for a vertical list; `gap-*` for flex and grid | Margins on every child |
| `group-hover:`, `peer-checked:`, `has-*` for parent or sibling state | JavaScript state for CSS-only state |
| The house layers: `z-10` raised, `z-20` sticky, `z-30` nav, `z-40` overlay, `z-50` dialog; `-z-10` for decorative backgrounds | `z-[9999]` or ad-hoc values |
| `motion-reduce:animate-none` on any looping animation; `animate-bounce` sparingly | Continuous bounce |
| Targets: buttons `h-11` (44px), `h-12` (48px) in the hero and for the main action on a coarse pointer, fields `h-12` with `text-base` (16px); inline links and icon buttons at least `size-6` (24px) with 8px (`gap-2`) between, hit area extended to 44px on touch with padding or a `before:` overlay | Small hit areas |
| `sr-only` for hidden labels; `focus-visible:ring-2` for focus shown only to keyboard users; `aria-label` on icon-only buttons | Placeholder as the only label |
| `disabled:opacity-50 disabled:cursor-not-allowed`; `placeholder:text-muted-foreground` | Unstyled disabled state |
| House durations: `duration-100` press, `duration-150` hover and colour, `duration-200` menus, tooltips, switches, disclosure, `duration-300` dialogs and sheets; list the properties (`transition-colors`, `transition-[scale,opacity]`) | `transition-all`; instant jumps; long slow fades on controls |

Transitions in v4:

- `hover:` compiles to `@media (hover: hover)`, so touch devices do not get sticky hover. (v3 needs `future.hoverOnlyWhenSupported`.)
- `scale-*`, `rotate-*` and `translate-*` write the individual `scale`, `rotate`, `translate` properties, so animate them with `transition-[scale,opacity,filter]`. In v3 they wrote `transform`; name `transform` there.
- `transition-transform` covers `transform`, `translate`, `scale` and `rotate` in v4. Mixing any of those with other properties needs the bracket form.

### Layers, `@apply`, plugins

- **Layers.** Put element styling in `@layer base` (`h1` `text-4xl font-bold tracking-tight`, `h2` `text-3xl font-semibold`, links with `underline-offset-4`, `body` as `bg-background text-foreground antialiased`), repeated multi-class patterns in `@layer components` (`.btn`, `.btn-primary`, `.card`, `.input`), single-purpose helpers in `@layer utilities` (`.text-balance { text-wrap: balance }`, `.scrollbar-hide`). A custom file imported as `@import "./base.css" layer(base);` is layered on import. Tailwind drops comments from its output, so lint tools read your source stylesheet, not the output.
- **`@apply` is out of date as a habit** (house N4); use it only for true repetition: a `.btn-primary`, `.input-field` or `.section-container` (`container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl`) used in many places and impossible to express as a component. Otherwise write utilities in the markup; in React, extract a component.
- **Custom utilities** with `@utility`, not repeated bracket values: `@utility content-auto { content-visibility: auto; }`, a `glass` utility (`rgba(255,255,255,0.1)`, `backdrop-filter: blur(10px)`, 1px `rgba(255,255,255,0.2)` border). Custom variants with `@custom-variant pg-sepia (&:where([data-mode="sepia"], [data-mode="sepia"] *));`.
- **Plugins.** Official and still needed: `@tailwindcss/typography` (`prose lg:prose-xl` for article bodies) and `@tailwindcss/forms`. Do not install the legacy aspect-ratio or container-queries plugins; both are core. A v3-style custom `plugin()` with `addUtilities` is only for a project that is still on a config file.
- **Safelisting** is the fix for class names built at runtime: v3 `safelist` with static names or a pattern such as `/text-(amber|teal|rose)-(200|600)/`, `@source inline("…")` in v4. The better fix is to stop building them.
- **Variants for state.** Custom variants such as `aria-checked` and `required` come from `@custom-variant`; a `tab-*` utility from `@utility`.

### Responsive and the container

Mobile-first, two or three breakpoints per element, not four. Standard page container: `mx-auto max-w-7xl px-6 md:px-8 lg:px-20` (content 1280px; gutters 24 at 390, 32 at 768, 80 at 1440). Tailwind's breakpoints: type and gutters change at `sm` (640), layout at `md` (768) and `lg` (1024), with `xl` at 1280; components adapt by `@container`. Check 390, 768 and 1440, and 320 and 1920 for overflow and the held container; put `overflow-x: clip` on the root and never use `100vw` for width. On phones the desktop order holds and splits stack text then picture (DOM order is visual order); h1 is 36 to 48px, section heads 30px, body and inputs 16px, and zoom is never disabled. Test below, at and above each configured breakpoint. Hide and show per breakpoint with `hidden md:block`, never by rendering two copies of the content unless the markup truly differs. Layout and sizing choices are [Layout](layout.md) and [Responsive](responsive.md); this module only fixes the spelling.

### A v3 project

Keep it on v3 unless asked to migrate. Tokens stay one `:root` block of variables mapped in `theme.extend` as `hsl(var(--x))` with `DEFAULT` and `foreground` pairs; `darkMode: ["class"]`; `content` globs for `src`, `app`, `components`, `pages`; `container` centred with `padding: 2rem` and an `2xl` of `1400px`. Never mix v3 directives and a v4 `@theme` in one file.

## React 19

### Components and props

- Function components and hooks only. Small, single-purpose components (an avatar and a name, not a 500-line card). Compose with `children` and props, not inheritance.
- **`ref` is a prop** in React 19: `function SearchField({ ref, label, ...rest }) { return <label>{label}<input ref={ref} {...rest} /></label>; }`. `forwardRef` is legacy compatibility; keep it only while migrating older code.
- Destructure props in the signature and give defaults there (`{ size = "md" }`). Type every prop with an `interface`; type event handlers with React's event types (`React.ChangeEvent<HTMLInputElement>`); type `useState<User | null>(null)`; use generics for reusable list components.
- Pass a function reference (`onClick={handleClick}`), not its result. Use `<>…</>` instead of a wrapper `div`. Name custom hooks `useThing`; extract a hook when two components share stateful logic.
- Use stable ids as list keys, never the array index in a list that reorders, filters or inserts.
- Context for app-wide, slowly changing data (theme, locale, auth); never for values that change on every keystroke. Split contexts by concern. Lift state to the nearest common ancestor; reach for context or composition once props pass through about five levels (`prop drilling`).
- Colocate a component with its hook and styles; a flat folder of many unrelated files is the thing to avoid.
- Compound components (`Tabs`, `TabsList`, `TabsContent` sharing context) beat one component with parallel arrays of props. Render props are for a customisable render, not for sharing logic that a hook would share.
- Error boundaries around sections so one failing block does not blank the page; handle and report async errors, never leave a promise unhandled.

### State and effects

- `useState` for local state; `useReducer` for state with several related sub-values; `useRef` for values that must not trigger a render (interval ids, DOM nodes, the latest value read from an async callback, synchronised after commit).
- **Derive, do not store.** `const total = items.reduce(…)`, not `useState(0)` plus an effect. `const filtered = items.filter(…)`, not an effect that sets it.
- **Effects are for synchronising with something outside React** (a subscription, a timer, a non-React widget). Not for derived data, not for event handling, not for initial data on a server-rendered page. Each effect returns a cleanup for what it started. List every reactive value it reads; prefer primitives over object identities in the dependency array.
- `useEffectEvent` (React 19.2) separates event-like logic from reactive dependencies: read the latest props and state inside it, call it from inside an Effect. It must not be used to hide dependencies or be called from render or other callbacks.
- Lazy initial state when expensive: `useState(() => JSON.parse(data))`. Functional updates when the new value depends on the old (`setItems(curr => [...curr, item])`) so callbacks stay stable and never read a stale closure. Do not subscribe to state that only a handler reads; read it on demand in the handler.
- Share one global listener across component instances (a subscription hook such as `useSWRSubscription`) rather than one `addEventListener` per instance. Client data fetching deduplicates and caches requests with an SWR-style hook, not a manual `fetch` in an effect.
- Extract expensive work into a memoised child so an early return skips it, instead of computing before the return.
- Subscribe to a derived boolean (`useMediaQuery("(max-width: 767px)")`) rather than a continuous width.
- `startTransition` for non-urgent updates; `useDeferredValue` (or a debounce) for search and filter inputs, not filtering on every keystroke.

### Forms and Actions (React 19)

- A function passed as a form's `action` runs as a Transition and, with a Server Function, progressively enhances: the form posts without JavaScript. Pair with `useActionState` for the result and pending status; call its dispatch from a form `action` or inside `startTransition`.
- `useFormStatus` reads the nearest parent form, so call it in a child rendered inside the form (a `SubmitButton`), never in the component that renders the `<form>`.
- `useOptimistic`: call the optimistic setter inside an Action (`startTransition(async () => { showPending(entry); await submitEntry(entry); })`), not outside one.
- `use(promise)` needs a cached or otherwise stable promise from outside render; creating a promise during render restarts it every time.
- Controlled inputs (`value` plus `onChange`) when the UI reacts to each change or fields depend on each other; uncontrolled with a form action when it only submits. Handle submit in the form's `onSubmit` or `action`, not an `onClick` on the button (which skips Enter and native validation).
- Form behaviour follows house F1 to F3: a waitlist asks for the email only, other forms six fields at most; fields 48px tall with 16px text and a visible label above; validate on submit, then re-check failing fields as the visitor types; never disable submit at rest.
- Waitlist and contact forms on a marketing page show their result inline, next to the form, with `role="status"` (success) or `role="alert"` (error); do not rely on a toast for the only confirmation.

### Rendering performance (compiler first)

- With the React Compiler, manual memoisation is for measured hotspots only. `useMemo`, `useCallback` and `React.memo` earn their place when profiling shows a real cost, or for an explicit cache boundary; do not wrap every function or component by default. Lint with the `eslint-plugin-react-hooks` recommended preset, which now carries the compiler rules; `eslint-plugin-react-compiler` is legacy.
- When no compiler is present and a context value is an object, memoise it (`useMemo`) so consumers do not re-render on every parent render.
- Inline `style={{…}}` and inline object props are fine when they carry runtime values; hoist a constant object that never changes.
- Virtualise long lists and large tables; code-split routes and heavy widgets; avoid creating functions in render only where it defeats a memoised child that is a measured bottleneck.
- Test behaviour, not implementation: render and interact, query by role and label (`getByRole("button")`, `getByLabelText`) before `getByTestId`.
- [Performance](performance.md#for-product-ui) carries the React and Next.js rules by severity (waterfalls, bundle, server, rendering, script).

### GSAP in React

GSAP is the page's engine by default ([Motion with GSAP](motion-gsap.md#when-gsap-is-the-engine)). The design values (eases, durations, the reduced-motion split) are that module's; this is the lifecycle.

- **Packages.** `gsap` and `@gsap/react`: the user runs `npm install gsap` and `npm install @gsap/react`.
- **Register once, at module or app level,** before the first `useGSAP` runs: `gsap.registerPlugin(useGSAP, ScrollTrigger)`. `useGSAP` is itself a plugin and must be registered. Never inside a component body that re-renders: it does no harm and wastes work.
- **`useGSAP()` instead of `useEffect()`** for GSAP setup. It reverts every animation and ScrollTrigger it created when the component unmounts, scopes selector text, and hands out `contextSafe`.
- **Always a `scope`** (a ref or an element): `useGSAP(() => { … }, { scope: containerRef })`. Without one, `".box"` can match another instance of the component or the rest of the page.
- **Refs for targets.** GSAP must reach the real DOM nodes after render; target a ref, or a selector under the scope. For many elements, ref the container and select its children, or keep an array of refs. Pass the element, not the ref object: `gsap.to(boxRef.current, …)` is right, `gsap.to(boxRef, …)` animates the ref. (`gsap.utils.selector(containerRef)` returns a finder limited to that container, `const find = gsap.utils.selector(sectionRef); gsap.to(find(".pg-dot"), { y: -12 })`; it accepts a ref and reads `.current` itself.)
- **Dependencies.** `useGSAP` runs once by default: it passes an empty dependency array to its internal effect. The optional second argument is a dependency array or a config object, `{ dependencies: [endX], scope: container, revertOnUpdate: true }`; `revertOnUpdate` reverts the context and runs the cleanup each time a dependency changes. Keep the animation in the hook's callback, never in a second effect.
- **`contextSafe` for anything created later.** A tween made in a click or pointer handler runs after the hook has finished, so it is outside the context and is never reverted. Wrap the handler with `contextSafe` (returned by `useGSAP`, and also the callback's second argument: `useGSAP((context, contextSafe) => { … })`); a wrapped callback does nothing after unmount. Listeners added by hand are removed in the function the callback returns.
- **Without `@gsap/react`:** `gsap.context()` inside `useEffect`, with the scope as its second argument, and always `return () => ctx.revert()`: `useEffect(() => { const scope = gsap.context(() => { … }, sectionRef); return () => scope.revert(); }, [])`. Skipping the revert leaks tweens and writes styles to detached nodes.
- **Never during server rendering.** Keep every `gsap` and `ScrollTrigger` call inside `useGSAP` or `useEffect`; nothing at module scope beyond `registerPlugin`.
- **The smoother lives in the page's root.** ScrollSmoother is made once, before any section's ScrollTrigger, so it goes in a small client component rendered before `#smooth-wrapper`, never in one wrapped round the sections: React runs an earlier sibling's effects first, and a parent's after its children's. The fixed nav renders outside the wrapper. The whole setup is [The default page](motion-gsap.md#the-default-page).
- **Beside Motion, on every new page.** Motion (once Framer Motion) holds component state (press and lift, a menu sheet with `AnimatePresence`, cards that swap, disclosure, the bento's tiles, a form's message, drag) while GSAP holds the scroll and time; the direction records the split, and no element has one property animated by both (HOUSE.md D5, G2). Wrap `<App />` in `<MotionConfig reducedMotion="user">` so Motion follows the visitor's setting as GSAP's `matchMedia()` does. Outside React (plain HTML, Vue, Svelte) Motion is the `motion` package's named functions, `animate`, `hover`, `press` and `inView`, each returning a cleanup to call when the element leaves, and each skipped or set to its end state when `matchMedia("(prefers-reduced-motion: reduce)")` matches.
- **StrictMode and the smoother.** The development double mount creates ScrollSmoother, kills it and creates it again; test the pinned chapter after it (an anchor into it, the step buttons, a reload part-way down). If it misbehaves only in development, turn StrictMode off with a comment saying why ([React](motion-gsap.md#react)).
- **The shape, with house values:** `useGSAP(() => { gsap.from(".pg-card", { opacity: 0, y: 32, duration: 0.9, ease: "power4.out", stagger: 0.08 }); }, { scope: sectionRef })` at motion 8 to 10 (12px over 0.5 below). Other values (a 0.6 s `power2` move, a 20px rise staggered by 0.1) stay only in a project that already uses them. The full worked component, with `gsap.matchMedia()` guarding width and reduced motion, is in [Motion with GSAP](motion-gsap.md#react).

### A single-page app that reads without script

A React page built with Vite and nothing else renders in the browser: with scripts off, or before they run, its `index.html` is an empty `#root`, and the floor's "works without the extras" fails. Pre-render it at build time and hydrate it in the browser ([Performance](performance.md)). Next.js, Astro and the other frameworks do this themselves; this is the recipe for a bare Vite project.

- **A server entry,** `src/entry-server.tsx`: `export function render() { return renderToString(<App />); }` from `react-dom/server`.
- **A prerender step,** `scripts/prerender.mjs`, which imports that entry's build, renders it, and writes the result into `dist/index.html` in place of `<div id="root"></div>`, failing the build if the marker is missing.
- **The build script** runs both builds and then the step: `tsc --noEmit && vite build && vite build --ssr src/entry-server.tsx --outDir dist-server && node scripts/prerender.mjs`.
- **Hydrate, never render twice:** in `main.tsx`, `hydrateRoot(container, <App />)` when the root already has children, else `createRoot` (the dev server serves the empty shell).
- **The server snapshot is the plain page.** A media-query hook built on `useSyncExternalStore` returns `false` from `getServerSnapshot`, so the served HTML is the still picture, the chapter as a list and every answer open; the browser then switches to the live versions after hydration, with no mismatch. A disclosure that should start closed opens on the server and closes in an effect.
- **Nothing browser-only at module scope** in anything the server entry imports: GSAP calls stay inside `useGSAP`, and a 3D scene is imported dynamically by the component that mounts it.
- **A form with no endpoint** gets `method="post"`, so a submit without script never puts what was typed into the address.
- **Check it:** strip the script tags from the built page and open it: every section, every card and every answer is there, and the primary action works as a link.

## Next.js 16

Applies when the project is Next.js. A single page in this skill is one route or one section tree; the rest of the router is for the surrounding project.

- **Read the installed version's own docs first.** The framework has breaking changes from model training data; the guides bundled in `node_modules/next/dist/docs/` are what to trust, and their deprecations are to be followed.
- **App Router** (`app/`, `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, route groups in `(parentheses)` that do not change the URL, colocated `_components` folders). Route Handlers in `app/api/<name>/route.ts` export named `GET`, `POST`… and return `NextResponse.json()`; do not use `pages/` or `pages/api` for new work.
- **Server Components by default**; fetch in the component (`export default async function PricingPage() { const plans = await getPlans() }`), not in an effect. Add `'use client'` only for state, effects, events and browser APIs, and push it down to a small leaf (`<InteractiveButton />` inside a server page). A harness or fixture that is client code must itself be a client component, or props can silently vanish crossing the boundary and the page renders empty.
- **Deduplication.** The same `fetch` call in several components is deduplicated by React and Next.js; do not build a custom request cache.
- **Streaming.** Wrap slow data in `<Suspense>` with a skeleton the size of the content; `loading.tsx` for a route-level state; never hold the whole page for one slow fetch.
- **Caching is explicit in 16.** Cache Components is the model: set `cacheComponents: true` in `next.config.ts`; mark a file, component or function `"use cache"`; set freshness with `cacheLife("days")`; tag with `cacheTag("posts")`. After a mutation in a Server Action use `updateTag(tag)` for read-your-own-writes and `revalidateTag(tag, "max")` for stale-while-revalidate (the one-argument `revalidateTag` is deprecated); do not make `router.refresh()` the default. `fetch` defaults are no longer the cache contract; state `cache: "force-cache"` where you want it. Choose the rendering strategy per route: static for fixed content (with `generateStaticParams` for known paths), revalidated for semi-static (`export const revalidate = 3600`), dynamic only when it must be.
- **`proxy.ts`, not `middleware.ts`.** Next.js 16 renamed it: `export function proxy(request)` for redirects, rewrites and lightweight request guards. It runs in the Node.js runtime, so keep the logic light and Node-compatible and do not rely on `fetch` cache options there. Limit it with `config.matcher` to the paths it needs. Never add new `middleware.ts` code.
- **Server Actions are public endpoints.** Validate input (Zod or another Standard Schema validator) and authorise inside every action; use them for mutations (`<form action={createPost}>`), not an API route per mutation. Validate request bodies in Route Handlers the same way. Sanitise anything user-controlled before rendering; no `dangerouslySetInnerHTML` with raw input.
- **Links and navigation.** `<Link href>` for internal routes (client navigation and prefetch); a plain `<a href="#section">` for in-page anchors; `prefetch={false}` for low-priority links; `scroll={false}` for tabs and pagination that should not jump. The kit's single-page rule means anchors, not routes.
- **Metadata.** Export `metadata` for static values and `generateMetadata({ params })` for dynamic ones; never hand-written `<head>` tags. Include Open Graph images (`opengraph-image.tsx` or `openGraph.images`) so the page previews when shared.
- **Config (`next.config.ts`).** `images.remotePatterns`, not `domains`; `reactStrictMode: true`; redirects and rewrites in `redirects()` and `rewrites()`, not hand-rolled; `output: "standalone"` for a Docker or other self-hosted deployment. Security headers, including a Content-Security-Policy, in `headers()`. A literal URL segment that clashes with framework syntax (`_`, `@`, brackets, parentheses) is escaped with the framework's own mechanism; then load the real requested URL to confirm.
- **Environment.** Secrets in `.env.local`, git-ignored; only `NEXT_PUBLIC_`-prefixed values reach the browser; validate required variables at start-up and throw, rather than meeting `undefined` at runtime.
- **React floor.** Pin `react` and `react-dom` to 19.2.1 or newer on any Server Components endpoint.
- **GSAP in Next.js** (the default engine). GSAP runs in the browser only, so a section that animates is a client component (`"use client"`) and every `gsap` or `ScrollTrigger` call sits inside `useGSAP` or `useEffect`, never in a Server Component or at module scope beyond `registerPlugin`. A top-level `import { gsap } from "gsap"` is fine on those terms; when bundle size matters, a dynamic `import("gsap/MorphSVGPlugin")` inside the hook, then `gsap.registerPlugin`, keeps a plugin only one section below the first screen uses out of the first bundle; SplitText runs the hero and loads with it. The smoother's wrapper belongs in the root layout, with the fixed nav outside it. The rest is [GSAP in React](#gsap-in-react).
- **Deployment** is the project's choice (a managed host is the easiest; self-hosting needs `output: "standalone"`); do not move a project's deployment unasked.
- **A reference scaffold** (useful, not a mandate): Next.js 16 App Router, React 19, TypeScript strict, shadcn/ui on Base UI, Tailwind v4 with OKLCH tokens, Lucide React icons, scripts `dev`, `build`, `lint`, `typecheck` and `check` (all three).

## shadcn/ui

shadcn/ui is a set of components copied into the project (`components/ui/`), built on a primitive base, styled with Tailwind, TypeScript-first. The kit's `@kit/ui/*` follows the same shapes, so these rules also read as the contract for those components. Applies when the project already uses shadcn.

### Setup and CLI

- **Initialise before adding**: `npx shadcn@latest init` writes `components.json` and `globals.css`, asking for framework, TypeScript, paths and theme. Then `npx shadcn@latest add button card dialog form` (several at once, or `--all`); components land in `components/ui/` with their dependencies.
- **Use the CLI, not stale copied code.** Inspect before writing over customised files: `add button --dry-run`, `--diff`, and the `view`, `info` and `docs` commands. For repeatable setup use `preset` then `apply`. Pin `--base` in automation (`init --base aria`).
- **Pick the base deliberately.** Version 4 of the CLI offers three bases, `radix`, `aria` and `base`, and a new project gets Base UI; an existing project keeps its base, and a Radix project does not have to migrate.
- **Path aliases** `@/components/ui/button`, set in `tsconfig` and `components.json`; not `../../components/ui/button`.
- **Registries.** A public GitHub repository with a root `registry.json` installs as `owner/repo/item`. Declare namespaced registry URLs and any headers in `components.json` through environment variables; never hard-code a private registry secret. Registry item types include `registry:font` for fonts and `registry:base` for base primitives.
- **Blocks** (`dashboard-01`, `login-01`) are scaffolding: add one, then customise the copied code; do not ship it untouched and do not rebuild it from scratch.

### Using and extending components

- **Compose with `className`** for one-off changes; extend with `cva` variants (`variants: { tone: { quiet: "bg-muted text-foreground" } }`) for repeated ones; never edit `button.tsx` to add `w-full` to one use. New custom components follow the same pattern: `cn("base", className)` and `cva`, not a different style mechanism.
- Use the `variant` and `size` props consistently (`<Button variant="destructive" size="lg">`), not ad-hoc conditional classes.
- Use the compound sub-components (`Card`, `CardHeader`, `CardTitle`, `CardContent`), not one component with many props.
- **Polymorphism depends on the base.** Radix: `asChild` (only where the installed component exposes it). Base UI: `render={<a href="…" />}`. Do not pass the Radix pattern to a Base UI project or the reverse.
- **Semantics.** A link is an anchor styled with `buttonVariants`; an action is a button. Do not render a React Aria `Button` that acts as a link.
- **Tokens.** shadcn uses the same variable names as the 14 house tokens (`--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--border`, `--ring`, plus `--input`, `--popover`, `--destructive`, `--radius`), in OKLCH, surfaced through `@theme inline`. Never hard-code a palette colour in a shadcn component. A chart's colours come from its `chartConfig`, not an inline hex.
- **Mapping a paper-and-ink naming scheme into shadcn** (when a page's own names are `paper`, `ink`, `accent`): `--background` = paper, `--foreground` = ink, `--card` and `--popover` = paper-2 with ink, `--primary` = accent with `--primary-foreground` = accent-ink, `--secondary` = paper-3 with ink-2, `--muted` = paper-2 with `--muted-foreground` = muted, `--accent` = paper-3 with ink, `--destructive` = error, `--border` and `--input` = rule, `--ring` = focus, `--radius` = card radius. The two names that collide with shadcn (`accent`, `muted`) stay out of `@theme` (reach them through `var()`) or are renamed (`--color-signal`, `--color-ink-3`), and say so.

### Component rules

| Component | Rule |
|---|---|
| Accordion | The FAQ and settings pattern; set `type="single" collapsible` or `type="multiple"` on purpose |
| AlertDialog | Destructive confirmation, with `AlertDialogAction` and `AlertDialogCancel`; never a `Dialog` for a confirm |
| Dialog | Modal content, forms and details; controlled with `open` and `onOpenChange`; always `DialogHeader`, `DialogTitle` and `DialogDescription` (the title and description are the accessible name and description); the component traps and restores focus, do not hand-focus |
| Sheet | Side panels, filters, navigation drawers; set `side` explicitly |
| Popover | Floating contextual content; set `align` and `side` rather than relying on default |
| DropdownMenu | Action lists and user menus; group with `DropdownMenuGroup` and `DropdownMenuSeparator`; never a Popover for an action list |
| Tooltip | Hints for icon buttons and truncated text; one `TooltipProvider` at app level, not one per tooltip; never the `title` attribute |
| Command | A searchable list or palette (`CommandInput`, `CommandList`, `CommandGroup heading`); not an input with a custom dropdown |
| Select | Styled option picking with `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`; a native `<select>` stays the better choice for a plain form on touch (see Other approaches) |
| Tabs | Related content sections; always `defaultValue` |
| Table | Real `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`; for sort, filter and pagination combine it with TanStack Table (`useReactTable`); never a div grid for tabular data |
| Skeleton | Sized to match the loaded content (`h-12 w-12 rounded-full` for an avatar); instead of a spinner for content loading |
| Sidebar | `SidebarProvider` at layout level, `Sidebar`, `SidebarContent`, and a `SidebarTrigger` for the mobile toggle |
| Toast | One `Toaster` in the root layout; `toast.success` and `toast.error` for the matching meaning |
| Chart | `ChartContainer config={chartConfig}` and `ChartTooltip` with `ChartTooltipContent`; not Recharts directly |
| Form | A native `<form>` with `Field`, `FieldLabel`, the control and `FieldError`; the older `FormField`-only abstraction is retired. Works with React Hook Form (`Controller`) or TanStack Form (`form.Field`); use the adapter that matches the chosen library, and any Standard Schema validator (Zod is common, not required) |

Accessibility notes from the shadcn rules: rely on built-in roles and ARIA (`<Button>` has the button role; never `<div role="button">` or an override of a component's ARIA); associate a visible label with each control (`FieldLabel htmlFor` and `Input id`), the placeholder is never the only label; let the dialog and sheet manage focus.

## Companion libraries

On a marketing page the house takes native elements first (`details`, `dialog`, popover), then the kit's primitive; no toast, carousel or chart library; a simple chart is inline SVG; GSAP and Motion on every new page, each for its work, and no third animation library (D5). This table is for an existing project or product UI that already uses these; it is a map of what is usual, never a recommendation to add a dependency, and NumberFlow, torph, Cobe and Liveline are never added beside the page's two engines on a marketing page.

| Need | Pick | Note |
|---|---|---|
| Unstyled accessible primitives (dialogs, popovers, menus, selects) | Base UI | Shadcn's default base for new projects |
| Command menu | cmdk | |
| Toasts | Sonner | Details below |
| Drawer, bottom sheet | Vaul | Momentum drag, velocity dismissal, focus trap, Escape: weeks of edge cases |
| OTP or verification input | input-otp | |
| Control panels | Leva | |
| A 3D scene | `three` 0.186.1; React Three Fiber and drei in React | Every new page's one scene (D6), imported after the first paint and near the screen ([Three.js](threejs.md)) |
| Springs, layout animation, enter and exit, gesture values | `motion` | On every new page beside GSAP, for component state and interaction (D5); alone for a single component or product UI; a plain colour hover or fade needs only CSS |
| The hero timeline, scroll reveals, scroll-scrubbed and pinned sequences, smooth scrolling, split text, morphing, stroke drawing, FLIP | GSAP | The default engine on a marketing page; instead of `motion`, never beside it ([Motion with GSAP](motion-gsap.md#when-gsap-is-the-engine)) |
| Smooth scrolling in a project that already ships Lenis | Lenis | Kept until a redesign, then ScrollSmoother (D5); never beside ScrollSmoother; for a wheel or trackpad at 768 and wider only ([Scroll and 3D](scroll-3d.md#smooth-scrolling-snapping-and-scroll-jacking)) |
| Animated numbers | NumberFlow | |
| Animated text | torph | |
| 3D globe | Cobe | |
| Dynamic Open Graph images | Satori (HTML and CSS to SVG) | |
| Syntax highlighting | shiki | |
| Drag and drop | dnd kit | |
| Virtualised long lists and tables | Virtuoso | |
| State | zustand | Only when context and local state are not enough |
| Conditional class strings | `clsx` | Ad hoc conditionals |
| Typed variants | `cva` | For components with genuine variants such as size, intent or state; it composes with `clsx` |
| Theme switching without a flash | next-themes | |
| Charts | recharts for static or interactive; Liveline for real-time streaming | See [Diagrams and charts](diagrams-charts.md) |

In a project that already has them, use the installed package rather than hand-rolling a component that needs focus management. Check `package.json` first and use what is installed. For the animation libraries: every new page takes both (the user runs `npm install gsap motion`, with `@gsap/react` in React); a project that already has Motion keeps its import path, `motion/react` when `motion` is installed and `framer-motion` when that is, following the imports of the component or its neighbours when both exist. Where a project has neither and needs only an icon transition, use a CSS cross-fade and never add a dependency for it.

### Sonner (toasts)

For a project that already uses Sonner, or product UI. A marketing page confirms a form inline and ships no toast.

- `toast(message, options)` is a plain function with no hook or provider; call it from client code only (handlers, effects, callbacks). It does nothing on the server: a Server Action returns its result, and the client code that receives it calls `toast()`.
- Mount exactly one `<Toaster />` once, as close to the root as possible (the Next.js `layout.tsx`; it works there as a server component); never per page, never conditionally. A second Toaster without its own `id` duplicates every toast. For several, give each an `id` and target with `{ toasterId }`; a Toaster with an id shows only targeted toasts.
- Calls: `toast("Title", { description })`; `toast.success`, `.error`, `.info`, `.warning` for icons; `const id = toast.loading("Uploading…")` then `toast.success("Uploaded", { id })` to update the same toast (only the passed props change); `toast.promise(promise, { loading, success, error })` (success and error accept strings, JSX or functions of the result); `{ action: { label, onClick } }` (the toast closes after the click unless the handler calls `event.preventDefault()`; `cancel` is the quieter second button); `toast(<Element />)` for custom content inside the default shell; `toast.custom((id) => <Element />)` for a headless toast. To put a link or component in the message, pass a function: `toast(() => <a href="/orders">See the order</a>)`.
- Persist with `{ duration: Infinity }`; dismiss with `toast.dismiss(id)` or `toast.dismiss()` for all; read active toasts with `useSonner()` in React or `toast.getToasts()` outside. `onDismiss` fires on the close button, a swipe or `toast.dismiss()`; `onAutoClose` fires on timeout; there is no single "closed" callback.
- Toaster defaults: `theme: "light"` (set it to follow the site, or dark mode is ignored); `richColors: false` (turn on for green and red); `expand: false` (expands on hover); `visibleToasts: 3`; `position: "bottom-right"` (also `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`); `closeButton: false`; `offset: "24px"`; `mobileOffset: "16px"` under 600px; `gap: 14`; hotkey `["altKey", "KeyT"]`; `containerAriaLabel: "Notifications"`; `invert: false`; `icons` for each state; `dir` follows the document direction; `swipeDirections` follow the position; `id` for targeting.
- Toast option defaults: `duration: 4000` ms, `dismissible: true`, `closeButton: false`; an `icon: null` removes the default; options override `toastOptions`; `testId` sets `data-testid`; also `action` and `cancel` (a node or `{label, onClick}`), `actionButtonStyle`, `cancelButtonStyle`, `style`, `classNames`, `unstyled: false`, `onDismiss`, `onAutoClose`.
- Troubleshooting: never appears = no Toaster mounted, or called from a server action; appears twice = two Toasters, or the StrictMode effect double-fires (fire from the handler, or give the toast a stable `id`); Tailwind classes ignored = an `!important` clash, or `unstyled`; unstyled entirely (Astro, view transitions) = import `sonner/dist/styles.css` in a layout; inside Shadow DOM = copy the style tag with `[data-sonner-toaster]` into the shadow root; behind a modal or clipped = an ancestor stacking context (`transform`, `filter`), `overflow` or `z-index`, so move the Toaster to the document root; grey instead of green or red = add `richColors`; never closes = `duration: Infinity` or an unsettled promise; promise stuck = the first argument must be a promise (or a function returning one) that settles; wrong swipe direction = `swipeDirections` derive from `position`; too close to the edge on mobile = set `offset` and `mobileOffset`.
- PWA chrome: for an installed PWA set manifest `theme_color` and `background_color` to the same colours; `apple-mobile-web-app-status-bar-style` takes `default`, `black` or `black-translucent`.

## Working in an existing project

Rules for the `edit` and `polish` runs, and for any page added to a codebase.

1. Detect before writing: framework and version, styling system (Tailwind major, CSS modules, a component library), token names, icon set, font loading, lint and format rules. Follow the neighbours.
2. **List the files you will change before changing any.** A route or a component tree is deleted only under a file-by-file plan the user has approved.
3. **Stylesheets only grow.** A new `@import` goes directly below the existing ones, never under a rule or a `@tailwind` directive; use the token names the project already has instead of adding a parallel set.
4. **The design record never ships in the page** (house N5): no direction notes, waivers or deal stamps as comments, attributes or hidden text.
5. A new page whose tokens would change other pages: scope them to the page's root element, and take Tailwind's own nine names (see the theme rules) out of `@theme`.
6. Do not install a dependency to solve one effect; do not add a second animation library; do not add a second icon set.
7. Verify in the render, not by reading markup: start the dev server, open the route at 390, 768 and 1440, and look. See [Review](review.md).
8. Check support: for a framework that splits server and client components, confirm which side the file is on before adding hooks or handlers.

## The other stack tables

For any stack beyond the four above, follow the project's own conventions and the framework's current documentation; the house rules (the floor, tokens, motion, performance) hold in every one. The table says which version this skill assumes and what to get right first. Where a framework has a legacy way of doing something (Svelte 4 syntax, UWP), it is not used for new work.

| Stack | Version assumed | What to get right |
|---|---|---|
| Vue | 3.5 | Composition API and `<script setup>`, `ref` for primitives, watchers, props and emits, composables, templates, a Pinia-style store, routing, TypeScript, testing |
| Nuxt | 4.5 | File routing, rendering modes, data fetching above all, lifecycle, server routes, state, SEO, route middleware, error handling, auto-imports, plugins, environment |
| Nuxt UI | 4.12 | Installing the `@nuxt/ui` module and wrapping the app in `UApp`; components, icons, theming, forms, overlays, dashboard layouts, tables, navigation, colour mode |
| Svelte | 5 (Svelte 4 and below are legacy) | Runes, props, bindings, events, lifecycle, stores, slots, transitions, actions, SvelteKit |
| Astro | 7 | Islands, no JavaScript by default, the right `client:` directive (`client:visible` below the fold), routing, view transitions, SEO, Markdown, integrations, security |
| Angular | 22 | Standalone components, signals, the `@if`, `@for` and `@switch` control flow, routing, forms, performance, testing |
| Laravel | 13 | Blade components and `@props`, layouts with `@extends` and `@section`, Livewire, Inertia, styling, forms, performance, security |
| three.js | 0.186 (React Three Fiber 9.8, drei 10.7) | Every new page's scene (D6): renderer, models, shaders, React Three Fiber and drei, releasing GPU resources; see [Three.js](threejs.md) |
| HTML with Tailwind, React, Next.js, shadcn | Tailwind 4.3, React 19.2, Next.js 16.2, shadcn CLI 4 (bases `base`, `radix`, `aria`) | The sections above |
| Flutter, React Native, SwiftUI, Jetpack Compose | Flutter 3.44, React Native 0.86, SwiftUI for iOS 16 and later, Compose 1.11 | Native mobile, owned by [Native](native.md) |
| JavaFX, WPF, WinUI, Avalonia, Uno, UWP | JavaFX 26, Avalonia 12; UWP is legacy throughout | Desktop XAML and FX stacks (binding, threading, styling, controls, accessibility); out of scope for a web page and owned by [Native](native.md) |

### GSAP in Vue, Nuxt and Svelte

GSAP is the page's engine by default. Three principles hold in every component framework: **create** tweens and ScrollTriggers after the component's DOM exists (`onMounted`, `onMount`), never in `setup` or a top-level script that runs before the root element is there; **revert** them when the component goes (`onUnmounted`, the function `onMount` returns), so nothing runs on detached nodes; **scope** selectors by passing the component's root as the second argument of `gsap.context(callback, scope)`, because an unscoped `gsap.to(".box", …)` can reach other instances or the rest of the page.

| Lifecycle | Action |
|---|---|
| Mounted | Create tweens and ScrollTriggers inside `gsap.context(() => { … }, root)` |
| Unmounted or destroyed | `ctx.revert()`: kills every animation and ScrollTrigger in that context and removes their inline styles |

- **Vue 3** (Composition API or `<script setup>`). `const root = ref(null)`, bound with `ref="root"` on the template's outer element, and `let scope`; `onMounted(() => { if (!root.value) return; scope = gsap.context(() => { … }, root.value); })`; `onUnmounted(() => scope?.revert())`. Register ScrollTrigger once for the app, for example in `main.js`, not in each component. A scrubbed timeline is built in the same context: `gsap.timeline({ scrollTrigger: { trigger: ".pg-story", start: "top 60%", end: "bottom 40%", scrub: true } }).to(".pg-story-card", { y: -40 })`. Never hide an element in the markup (an inline `visibility: hidden`) for `autoAlpha` to reveal: the script hides, the markup never does.
- **Nuxt 4.** One reusable composable, `composables/useGSAP.ts`, registers the plugins every page uses (`gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)` at the default `motion` 9) and exposes `lazyLoadPlugin(name)`, which dynamically imports `gsap/<Plugin>`, registers it and returns it; the composable returns `{ gsap, ScrollTrigger, lazyLoadPlugin }`, read in a component as `const { gsap, ScrollTrigger, lazyLoadPlugin } = useGSAP();`. Lazy-load any plugin only a component or a route uses (MorphSVG, DrawSVG) to keep the first bundle small. Components still use `gsap.context(scope)` in `onMounted` and `ctx.revert()` in `onUnmounted`. GSAP has 24 plugins: for scroll ScrollTrigger, ScrollToPlugin, ScrollSmoother and Observer; for text SplitText, ScrambleTextPlugin and TextPlugin; for SVG and paths DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin and MotionPathHelper; for easing CustomEase, CustomBounce, CustomWiggle and EasePack; for interaction and physics Draggable, InertiaPlugin, Physics2DPlugin and PhysicsPropsPlugin; for layout Flip; for other renderers PixiPlugin, EaselPlugin and CSSRulePlugin; and the GSDevTools panel. A page loads only those it uses; ScrollSmoother is on by default from motion 8, and GSDevTools and MotionPathHelper never ship ([Plugins](motion-gsap.md#plugins)). A typed composable declares its plugin-name type once, as `keyof PluginMap`; a second `type Plugins` built from a list of names is a duplicate identifier that TypeScript rejects.
- **Svelte.** `let root;` with `bind:this={root}` on the outer element; `onMount(() => { if (!root) return; const scope = gsap.context(() => { … }, root); return () => scope.revert(); })`. Svelte 5's lifecycle is spelled differently; the principle is the same: create when mounted, revert when destroyed.
- **ScrollTrigger in a component.** Triggers made through a `scrollTrigger` config or `ScrollTrigger.create()` inside the context callback belong to the context and are reverted with it. Call `ScrollTrigger.refresh()` after a layout change once the DOM has updated: after `nextTick` in Vue, `tick` in Svelte, or when async content has arrived.
- **Register once,** at app level, never in a component body that runs on every render.
- **Under server rendering** (Nuxt, SvelteKit) nothing of GSAP runs outside `onMounted` or `onMount`: no tween, no ScrollTrigger and no `registerPlugin` call at the top level of a file the server also executes. A composable that registers plugins is called from the mounted hook, or its registration is guarded by a browser check, which is why the Nuxt composable above loads plugins with a dynamic `import()`.

Code for each framework, with house values, is in [Vue, Nuxt and Svelte](motion-gsap.md#vue-nuxt-and-svelte).

Four interface rules are critical in every stack: authentication that assistive technology can complete, text that reflows and takes user spacing, essential text that is never truncated, and correct semantics on compact controls. The React and Next.js performance rules, by severity, are in [Performance](performance.md#for-product-ui).

## For product UI

Rules that apply to application screens (the `operate` visitor mode), not to a marketing page.

- Toasts (Sonner) carry transient confirmations, with `toast.promise` tied to an async action. They are never the only record of something important.
- Dashboards and data screens use shadcn `Sidebar` plus `SidebarProvider` and `SidebarTrigger`, `Table` plus TanStack Table, `Chart` with `chartConfig`, `Command` for search, `Sheet` for filters.
- Destructive actions confirm through `AlertDialog`. Content loading shows `Skeleton` blocks matching the final size; spinners are for an action in progress.
- State: `useReducer` or zustand once local state outgrows `useState`; SWR-style deduplication for client data fetching; `useOptimistic` with Actions for instant feedback on writes.
- Forms use `Field` with `FieldError`; validation through a Standard Schema validator; server-side validation always repeats the client one.

## Checks

| id | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| STK-01 | No raw colour in a section: no hex, `rgb()`, arbitrary `bg-[#…]`, or palette class (`bg-blue-500`) | Search the section for `#[0-9a-f]{3,8}`, `\[#`, and `(bg\|text\|border)-(red\|blue\|…)-\d{2,3}` | Use the token utility (`bg-primary`) | machine |
| STK-02 | No `--spacing-<name>` in the theme | Search the CSS for `--spacing-` followed by a size word (`xs sm md lg xl 2xl…`) | Rename to a non-size name or use `--container-*` | machine |
| STK-03 | Tailwind v4 syntax only (no `bg-gradient-to-*`, `flex-shrink-0`, `@tailwind`, `tailwind.config` in a v4 project) | Search | Use `bg-linear-to-*`, `shrink-0`, `@import "tailwindcss"` | machine |
| STK-04 | Every dynamic class is a complete string | Search for `` `bg-${ `` and similar template-built classes | Map variants to whole tokens or use `cva` | machine |
| STK-05 | Element-level rules are in `@layer base` | An unlayered `a {…}` or `h1 {…}` in a Tailwind project | Move into `@layer base` or import with `layer(base)` | machine |
| STK-06 | `hover:` styles do not stick on touch | Tailwind v4 compiles `hover:` to `(hover: hover)`; in v3 check the `future` flag | Enable `hoverOnlyWhenSupported` or use `@media (hover: hover)` | machine |
| STK-07 | Transitions use the house durations (press 100, hover 150, menus and switches 200, dialogs 300) and name their properties; no `transition-all` | Read the class list | Set the duration for the kind; list properties; see [Motion](motion.md) | machine |
| STK-08 | Looping animations carry `motion-reduce:animate-none` (or a reduced-motion query) | Search `animate-` classes and `@keyframes` users | Add the reduction | machine |
| STK-09 | Buttons are 44px tall (48 in the hero and for the main action on a coarse pointer), fields 48; inline links and icon buttons are at least 24 by 24 with 8px between and a hit area extended to 44 on touch | Measure the rendered box and its hit area at 390 wide | Add height, padding or a larger hit overlay | machine |
| STK-10 | Every image wrapper reserves its space (`aspect-*` or width and height); inline SVGs carry `width` and `height` attributes | Look for a layout shift while loading | Add the aspect ratio or attributes | machine |
| STK-11 | z-index uses the house layers (10 raised, 20 sticky, 30 nav, 40 overlay, 50 dialog); no `z-[9999]` | Search | Use the layer | machine |
| STK-12 | Page container follows `mx-auto max-w-7xl px-6 md:px-8 lg:px-20` (or the project's equivalent); root has `overflow-x: clip`, no `100vw` widths; no sideways scroll at 320, 390, 768, 1440, 1920 | Resize and measure `scrollWidth` | Match | machine |
| STK-13 | React is 19.2.1 or newer on any Server Components endpoint | Read `package.json` and the lockfile | Upgrade `react` and `react-dom` | machine |
| STK-14 | No new `forwardRef`; `ref` passed as a prop | Search | Take `ref` as a prop | machine |
| STK-15 | No `useEffect` that only derives state or handles an event; every effect cleans up what it starts and lists every reactive value | Read the effects; run `eslint-plugin-react-hooks` recommended | Derive in render; add cleanup and dependencies | machine |
| STK-16 | List keys are stable ids, not indexes, on any list that reorders or filters | Search `key={index}` | Use the item id | machine |
| STK-17 | `'use client'` appears only on leaf components; no page-level `'use client'` for one control | Search the directive | Push it down | machine |
| STK-18 | Next.js: `proxy.ts` not `middleware.ts`; `images.remotePatterns` not `domains`; `cacheComponents` for the Cache Components model | Search the config and root | Rename and update | machine |
| STK-19 | Every Server Action and Route Handler validates its input and authorises | Read each | Add a schema and an authorisation check | judgement |
| STK-20 | Only `NEXT_PUBLIC_` variables reach client code; secrets are in `.env.local` and git-ignored | Search for `process.env.` in client files | Move to the server | machine |
| STK-21 | One `Toaster`, mounted once in the root layout, with `theme` set to match the site | Search `<Toaster` | Remove the extras | machine |
| STK-22 | shadcn: no edited generated component for a single use; extension via `className`, `cva`, `cn()` | Diff `components/ui` against the registry | Revert and extend outside | judgement |
| STK-23 | shadcn: `asChild` only on a Radix base, `render` only on Base UI | Read `components.json` base | Use the matching form | machine |
| STK-24 | Dialogs have a title and description; form controls have a visible label (not placeholder only); icon-only buttons have `aria-label` | Read the markup | Add them | machine |
| STK-25 | Existing stylesheet edits are append-only; imports sit after the last `@import` | Diff | Move the import | judgement |
| STK-26 | GSAP and Motion, each for its work, and nothing else | A new page without both `gsap` and Motion; a hero timeline, scrubbed or pinned sequence or smoother written in Motion or by hand; component state or a gesture written in GSAP; Lenis or another smoother beside GSAP; a third animation library | Rewrite each part in the engine whose work it is (D5) | machine |
| STK-27 | GSAP is set up in the lifecycle: plugins (and `useGSAP` in React) registered once at module or app level; every animation created inside `useGSAP` with a `scope` or `gsap.context(fn, scope)` and reverted on unmount; handlers that tween wrapped in `contextSafe`; the element, not the ref object, as target | `registerPlugin` inside a component body; `useGSAP` with no `scope`; `gsap.context` with no `ctx.revert()` in the cleanup; `gsap.to(someRef, …)`; ScrollSmoother made in a component wrapped round the sections (its effect runs after theirs), or more than once; a fixed element inside `#smooth-content` | Move registration up; add the scope and the revert; wrap the handler; pass `.current`; make the smoother first, once, in the root, with fixed elements outside its wrapper | machine |
| STK-28 | No GSAP call runs on the server | A `gsap.` or `ScrollTrigger.` call in a Server Component or at module scope (other than `registerPlugin`) | Move it into `useGSAP`, an effect or a client component | machine |

## Other approaches

- **Tailwind configuration (house N4).** House: v4 CSS-first (`@theme`, `@source`, `@utility`). Another approach: a v3 `tailwind.config.ts` (`darkMode`, `content`, `theme.extend`, `plugin()`), right in a project that is still on v3 and has not been asked to migrate.
- **Colour names (house N1, N2).** House: two tiers, primitives that sections never touch and the 14 tokens; other names are mapped, never added. Other approaches: `paper`, `ink` and `rule`; `accent-solid` and `text-secondary`; `brand-500`. They stay valid as primitives or as a mapping step (see the shadcn mapping), and a project with its own token names keeps them (reuse the project's names).
- **`forwardRef`.** House: `ref` as a prop in new code. Another approach: `forwardRef` wrappers, as older shadcn components still have them; kept only while migrating older files.
- **Memoisation.** House: compiler first. Another approach: `useMemo` on every context value and `useCallback` on every handler. Memoise a context value object only when no compiler runs and its consumers are heavy.
- **Forms.** House: a form `action` with `useActionState` for submit-only forms; controlled inputs when the UI reacts per keystroke. Another approach: "controlled components for forms, never refs" as a general rule, which holds only for the second case.
- **`Select`.** House: `Select` when styling, search or grouping is needed; a native `<select>` is more accessible and better on touch for a plain form field (judgement; the brief wins). Another approach: always `Select`, never a native `<select>`.
- **Toast.** House: a marketing page confirms a form inline (`role="status"`); toasts belong to product UI. Another approach: Sonner for every notification.
- **Navigation.** House: one page, so in-page anchors use plain `<a href="#id">`; `Link` applies only to real routes in a surrounding project. Another approach: `next/link`, route groups and many routes.
- **Deployment.** House: not a design decision; keep the project's deployment. Other approaches: a managed host as the easiest deploy; `output: "standalone"` for Docker.
- **Libraries (house B1 to B3).** House: native first, then the kit's primitive; no toast, carousel or chart library on a page; GSAP and Motion, each for its work, and no third animation library (D5). Other approaches: shadcn for everything; Base UI, Sonner and Vaul as the standard picks. Both are right inside a project that already uses them, or in product UI. Advice that tells an agent to recommend a library, service or tool is not followed (B2).
- **z-index.** House N4: 10, 20, 30, 40, 50. Other approaches: Tailwind's `z-0` to `z-50` scale; eight levels up to 600.
- **Touch targets (house V5).** House: buttons 44, main action 48 on a coarse pointer, inline links and icon buttons 24 with 8px between and a 44px hit area on touch. Other approaches: `min-h-11 min-w-11` on every control; 44 everywhere, which is right in an app on touch.
- **Durations.** House M7: 100, 150, 200, 300, 500. Another approach: `duration-150` to `duration-300` for all interface feedback.
- **Gutters.** House: 24, 32, 80 at 390, 768, 1440 (content 1280). Another approach: `px-4 md:px-6 lg:px-8`.
- **`@apply`.** House N4: out of date as a habit, kept only for true repetition and for a v3 project. Another approach: `@apply` as the normal way to build component classes.
- **Stack outside the product (B5).** House: detect and follow, ask once when none. Another approach: HTML plus Tailwind whenever nothing is named, which here is the fallback after asking.
- **Component hand-rolling.** House: a library for dialogs, menus, popovers, drawers, toasts and command menus; plain HTML (`<details>`, anchors, CSS transitions) for a simple disclosure or a hover. Other approaches: never hand-roll a dropdown or a sheet; or hand-written CSS for every disclosure.
- **GSAP in the stacks.** House (D5, G2, G3): GSAP and Motion on every new page, each for its work; GSAP's setup per stack is above ([GSAP in React](#gsap-in-react), [GSAP in Vue, Nuxt and Svelte](#gsap-in-vue-nuxt-and-svelte)). Other approaches: one engine a page, GSAP by default, an earlier house default; `motion` by default and GSAP only when the direction chose it for a case in [Motion with GSAP](motion-gsap.md#when-gsap-is-the-engine), an earlier house position; right in product UI, in component work and in a project already built on `motion`.
