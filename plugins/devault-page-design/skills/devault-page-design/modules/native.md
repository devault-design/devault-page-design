# Native apps: iOS, Android, SwiftUI, Expo and React Native

> What this module decides: how to design and build for native phones and tablets (platform conventions, layout, touch, theming, accessibility, the motion model of springs, interruptibility, gestures and haptics, Swift and Expo practice, native review). It is out of scope for the product's one-page generator and is a reference for the skill used directly in a project. Read it when the target is an app on Apple or Android hardware. For a web page the only part that applies is section 12 (the mobile-web floor); everything else here is for native work. Web touch, layout and motion rules live in [Responsive](responsive.md), [Interaction](interaction.md), [Motion](motion.md) and [Accessibility](accessibility.md); product-UI screens in a browser are the "For product UI" parts of those modules.

## Contents

1. Essentials
2. Choosing and conforming to a platform
3. Layout: safe areas, size classes, orientation
4. Touch, targets, gestures and navigation
5. Type, colour, icons and theming
6. Components, feedback and forms
7. Accessibility on native
8. The motion model
9. Performance
10. Swift and SwiftUI practice
11. Expo and React Native setup
12. The mobile-web floor (applies to pages)
13. A final pass per stack
14. Verifying and reviewing native work
15. Checks and other approaches

## Essentials

1. Conform to the platform first; brand lives in the layer the platform leaves open (tint, display type, motion, content). The tell of failure is "a website ported to a phone" on iOS and "an iOS app in Android's skin" on Android. Fluent users stop trusting off-spec controls.
2. Use platform controls and navigation: iOS tab bar (2 to 5 top-level sections, never actions), navigation stack, sheets; Android navigation bar on compact width, rail or drawer on expanded. Reinvented switches, pickers, back buttons and tab bars are the commonest tell.
3. Touch targets: 44 x 44 pt on iOS, 48 x 48 dp on Android, at least 8 dp between targets; grow the hit area (`hitSlop`), not the icon. These are native numbers; WCAG's web 24 by 24 CSS px is a separate rule, never one blended number.
4. Never block system gestures: iOS left-edge swipe back, Android predictive Back, Control Center. Every gesture action also has a visible control.
5. Lay out inside safe areas and window insets (notch, Dynamic Island, home indicator, rounded display corners, status and navigation bars, keyboard). Scroll content gets bottom and top insets so fixed bars never hide it.
6. Structure follows size classes (iOS) or window size classes (Android), never device models. Phone to tablet is a restructure (sidebar, rail, master-detail, columns), not a stretch.
7. Colour comes from semantic roles (iOS system colours; Material colour roles), never raw hex; dark mode is a designed scheme, tested separately; text 4.5:1 in both modes, meaningful icons and control edges 3:1.
8. Type follows the system scale: iOS text styles (body 17 pt, 11 pt floor), Material type roles in `sp`. Never disable font scaling; never animate to a hardcoded height; test the largest text size.
9. Motion starts with a frequency gate: 100 or more times a day, no animation; tens a day, imperceptible (under 150 ms); occasional, standard; rare, delight. Animate transform and opacity only, on the UI thread; keep interactions interruptible.
10. Finger-tracked motion is 1:1 (no spring while tracking); release with a spring seeded with the gesture velocity; dismiss on distance OR velocity; rubber-band past edges.
11. Strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)` for entering and responding; ease-in-out `(0.77, 0, 0.175, 1)` for on-screen travel; iOS sheet `(0.32, 0.72, 0, 1)`. Never ease-in on UI.
12. Native press feedback arrives within 80 to 150 ms (on a web page the house press is 0.97 in 100 ms, section 12); `scale: 0.97` over 100 to 150 ms is the default pressable. Feedback on press-in, commit on press-out; there is no hover on a phone.
13. Haptics: one per semantic event, on the same frame as the visual, never per frame or on scroll, never the only feedback.
14. Reduced motion ships with the animation: keep opacity and colour changes that explain state, drop translation, scale, parallax and overshoot; screen transitions become a fade. Honour Android's "Remove animations".
15. Judge feel on a release build on real hardware, the slowest supported device; Expo Go and simulators are for breadth. Say which produced the evidence.
16. Swift: start single-threaded on the main actor with structs and enums; add concurrency only after Instruments shows a hang; fix data races by not sharing first.
17. Native review has no web detector; check against this module's platform rules and report whether the app reads as native or as a port.

## 2. Choosing and conforming to a platform

**Platform value.** Four values: web; ios; android; adaptive, for a single product that really does change its design language from one OS to the other. Mobile web counts as web: wrapping a website in a native shell leaves its design language a website's. When the platform is ios, android or adaptive, read that platform's rules here (sections 2 to 8, with Apple's Human Interface Guidelines or Material Design behind them) before any design work; if no product file records the platform, the first run is the only point that learns it. The iOS rules cover native iOS and iPadOS apps in SwiftUI, UIKit, React Native, Expo or Flutter shipping to Apple hardware. On native, platform human-interface conformance governs structure, navigation and interaction in every mode.

**The fluency test.** Would a fluent user of this platform trust this app or pause at off-spec controls? Default to platform components and depart only for a reason the user would thank you for. Cross-platform apps still owe iOS its guarantees (safe-area insets, Reduce Motion, edge-swipe back) and Android its own (Material components, predictive Back, system Back).

**Idiom map: translate, never transplant.**

| iOS | Android |
|---|---|
| Tab bar | Navigation bar (bottom, 3 to 5 destinations), rail or drawer on expanded width |
| Edge-swipe back, chevron | Predictive Back gesture and Back button |
| System pickers, switches, segmented controls | Material pickers, switches, chips |
| Action sheet | A bottom sheet, or a Material dialog |
| SF Pro type with Dynamic Type; SF Symbols | Roboto with `sp` scaling; Material Symbols |
| System materials and semantic colours | Tonal elevation and Material colour roles |
| Push and sheet transitions | Container transform, shared-axis, fade-through |

Carry the brand's expressive layer (tint or seed colour, display type, motion character, content) across; do not carry the controls. Avoid a stretched phone layout on tablet, porting one platform's controls to the other, hiding core functionality on smaller devices, locking orientation to dodge a layout bug, and trusting simulators alone.

**Porting a web design to native.** Reconform, do not reflow: replace web navigation with the platform model, HTML-shaped controls with platform controls, hover affordances with touch-first ones, px type with Dynamic Type or `sp`; then hold the result to the platform rules here and the fluency test.

**iOS rules.**
- Tab bar for 2 to 5 top-level sections (sections, never actions); navigation stack for hierarchy; sheet for a self-contained task. No custom global nav, no mixed metaphors.
- Top-level screens carry a large title that shrinks to an inline one as the content scrolls; detail screens further down keep the inline title throughout. In Expo this is the native stack's `headerLargeTitleEnabled` (iOS only), not a scroll worklet.
- Grouped or inset lists for settings-shaped content; no bespoke card stacks.
- Modality: a sheet for a focused dismissible sub-task, a full-screen cover for immersion; a clear Cancel or Done; honour swipe-to-dismiss unless data loss requires a guard (confirm before dismissing a sheet with unsaved changes). Modals and sheets always offer a visible close, plus swipe-down on mobile.
- Blur and translucency behind bars and sheets come from the system materials, never a home-made glass effect.
- Never disable or overlay the left-edge back gesture; it is muscle memory. Keep the transitions the system provides: a push slides in, a sheet rises, and dismissing plays the entrance backwards. A custom transition that works against the navigation model leaves people lost. With a custom animation set `animationMatchesGesture: true` so the back swipe runs the transition in reverse under the finger.
- One tint colour drives interactive elements; decoration is not its job.
- Spatial (visionOS) UI: depth needs Z layering with glass material and z-offset (`.glassBackgroundEffect()`), not flat opaque panels; elements respond to gaze with a hover effect before the pinch, never static until pinched.

**Android rules.**
- Material components: filled, tonal, outlined and text buttons, FAB, switches, chips, snackbars, bottom sheets, Material dialogs, navigation bar, rail and drawer; never port iOS controls. A screen gets at most one FAB, and it carries the main action: no stacked FABs, and none spent on a secondary task. Snackbars for transient feedback (actionable when useful, never a toast); dialogs only for decisions that must interrupt.
- Top app bar with a navigation icon for primary structure and screen context, paired with the FAB when the screen has one primary action. A drawer holds secondary navigation, not primary actions. Bottom nav is for top-level screens only and never nests sub-navigation. System Back always works; never trap or hijack it.
- Move with Material's patterns (container transform, shared axis, fade through), at the platform's standard easing and durations; honour "Remove animations" with a crossfade or instant cut.
- On Android a shadow is elevation, so animating the elevation redraws the shadow on every frame; give a layer its shadow up front and fade that layer's opacity instead. Ripple belongs in a Material-styled app; in a custom-designed app the same press scale on both platforms is more coherent.

## 3. Layout: safe areas, size classes, orientation

- Drive structure from size classes or window size classes, never device-model checks. Multitasking is a size, not an edge case: Split View and multi-window can give phone-width windows on a tablet.
- Safe areas: respect top and bottom insets for every fixed header, tab bar and bottom CTA bar; add spacing for status and navigation bars and the gesture home indicator; keep primary touch targets away from the notch, Dynamic Island, gesture bar and screen edges. Android is edge-to-edge with status bar, navigation bar, display cutout and IME insets applied so content never hides behind system bars or the keyboard.
- Scroll content is never hidden behind fixed or sticky bars: add content insets to lists. Keep a predictable content width per device class and adaptive gutters: larger horizontal insets on wide screens and in landscape, not one narrow gutter.
- Long-form text keeps a readable measure on larger devices; no edge-to-edge paragraphs on tablets.
- Spacing is a 4/8 dp rhythm with tiers by hierarchy (for example 16, 24, 32, 48); no random increments.
- Navigation adapts: at 1024 px and wider prefer a sidebar; smaller screens use bottom or top nav. iPad keeps the tab bar or turns it into a sidebar; Android's bar becomes a rail or drawer on expanded width; use split view or master-detail, multi-column grids, and popovers where phones used sheets.
- Orientation: landscape restructures (side-by-side panes, repositioned controls) and never clips or letterboxes; lock orientation only when the task demands it. On Android foldables, respond to the hinge and the device posture through window size classes, and test the folded, unfolded and tabletop states.
- Verify on a small phone (375 px), a large phone and a tablet, portrait and landscape, with the keyboard open.

## 4. Touch, targets, gestures and navigation

**Targets.**

| Platform | Minimum | Gap |
|---|---|---|
| iOS | 44 x 44 pt | breathing room between adjacent targets |
| Android | 48 x 48 dp | at least 8 dp |
| Web (house V5) | buttons 44 px (48 hero, close, main action on coarse pointer); inline links and icon buttons 24 px with 8 px between, hit area 44 on touch (WCAG floor 24) | see [Accessibility](accessibility.md) |

Select by platform at runtime (`Platform.select({ ios: 44, android: 48 })`); never collapse the three into one number. If the visual is smaller, add `hitSlop` (12 is the house value for a pressable) or padding; do not grow the visual. Mobile input height is at least 44 px. Interactive chart elements (points, segments) need at least a 44 pt tap area or expand on touch.

**Gestures.**
- Never rely on a gesture alone: every critical action has a visible control (swipe-to-delete plus a Delete button; never shake-to-undo with no UI). Dragging and reordering ship a non-drag path (Move up and Move down buttons or a position menu beside the handle).
- Swipe actions show an affordance or hint (chevron, label, tutorial).
- One primary gesture per region; avoid nested tap and drag conflicts. Reserve horizontal swipes for carousels; avoid horizontal swipe on main content, prefer vertical scroll. A full-screen custom pan that blocks back is a defect.
- Use a movement threshold before a drag starts so a tap is not read as one. Use platform standard gestures and do not redefine swipe-back or pinch-zoom; do not block Control Center or back swipe.
- Input latency under about 100 ms for taps and scrolls; visual feedback within 100 ms of a tap (80 to 150 ms window).
- Hover affordances are redesigned, not ported: feedback on press-in, commit on press-out. Use `pressRetentionOffset` (16 in the recipe) so a finger drifting a few pixels does not cancel an intended press.

**Navigation.**
- Back is predictable and consistent and preserves scroll and state: use `navigation.goBack()`, never reset the stack or exit the app on first press (`BackHandler.exitApp()` is the bad example). Returning to a screen restores its scroll and form state (keep components mounted or persist state).
- Bottom navigation holds at most 5 items with labels beside icons; move extras to More or Settings. Badges on nav items sparingly, cleared after the user visits.
- Long forms auto-save drafts so an accidental dismissal loses nothing; offer offline state messaging and a basic fallback.
- Preserve system and accessibility keyboard shortcuts; offer keyboard alternatives for drag and drop.

## 5. Type, colour, icons and theming

**Type.**
- iOS: system text styles (Large Title through Caption), no hard-coded point sizes; San Francisco (SF Pro, SF Compact) carries body, labels and controls, a brand face only in display moments; 11 pt floor, Body 17 pt.
- Android: Material scale (Display, Headline, Title, Body, Label, each large, medium, small), text mapped to roles and not hand-picked per screen; Roboto is the system face, a brand face is themed through the scale keeping body, labels and controls legible; `sp` units, never fixed px.
- Cross-platform: base size at least 14 to 16 pt, critical text never below 12 pt (the iOS 11 pt floor stays the hard minimum). Support system text scaling without breaking layout and avoid truncation as text grows; set `allowFontScaling` and test large text, never disable scaling globally. `allowFontScaling` is on by default, so a height measured at the default size is wrong at 200 percent.
- Keyboard type matches the field (email, tel, number, search) and the return key matches the flow.

**Colour and theming.**
- iOS: semantic system colours (label, secondaryLabel, systemBackground, separator, tint) that adapt to dark mode and increased contrast; raw hex breaks there. Dark mode is a first-class appearance, designed and tested.
- Android: Material colour roles (primary, on-primary, surface, surface-variant, secondary-container, outline, error); Dynamic Color from the wallpaper on Android 12 and later with a static fallback where it fits; dark theme is designed and tested, never a quick invert; elevation through standard tonal surface levels (plus shadow where appropriate), no arbitrary drop shadows.
- Both: semantic tokens mapped per theme across surfaces, text and icons, never per-screen hex. Light-theme greys are not reused in dark mode (`#9CA3AF` on `#111827` is the bad example; `#F9FAFB` the good one).
- Contrast in each theme: normal text 4.5:1 (3:1 only for large text or non-text UI); borders, dividers and meaningful icons 3:1; pressed, focused and disabled states equally distinguishable in light and dark; cards and surfaces clearly separated from the background (no overly transparent surfaces). Scrims and modal overlays are measured against the real background, not one reused opacity. Test both themes; never infer one from the other.

**Icons.**
- Vector only (SVG or platform vectors); SF Symbols on iOS (baseline aligned, Dynamic Type aware, weight and scale variants; do not mix a web icon set), Material Symbols on Android. No emoji as structural icons: they are font dependent and cannot be tokenised.
- One family and style; one icon style (filled or outline) per hierarchy level; one stroke width within a visual layer (1.5 or 2 px); icon sizes as tokens (for example icon-md 24 pt), not 20, 24 and 28 at random; align to the text baseline with consistent padding.
- Use official brand assets with correct proportions and clear space; never guess paths or recolour. (On web pages, brand marks may be used only if the customer supplied them: see [Imagery](imagery.md).)
- Meaningful icons carry a text alternative; an icon that only decorates text already visible is hidden from assistive technology; icon-only controls get an accessible name and expose selected, pressed or expanded state. The same glyph can be decorative in one place and meaningful in another: decide by use.

## 6. Components, feedback and forms

- Build controls from the platform's interactive primitives (`Pressable`, `Button` and their counterparts), each with its correct role; a generic container as a primary control has no semantics. System controls first; customise only when branding requires it.
- Disabled controls use disabled semantics, reduced emphasis and no tap action; nothing looks tappable and does nothing.
- Press states use colour, opacity or elevation, never a layout-shifting transform that moves surrounding content. Every tappable element has clear pressed feedback.
- Loading: an `ActivityIndicator` or skeleton for operations over 300 ms; never leave a button or screen frozen. Success gets brief feedback (toast, checkmark or banner). Errors sit next to the problem (input-level message plus a summary banner), never only a border colour change; a failed form keeps inline errors, and a multi-error form also focuses a linked error summary after submit.
- Forms: a visible label plus an accessibility label on every input (placeholder only is a defect); validate on blur and submit, not every keystroke; `onSubmitEditing` moves focus to the next field; password fields offer a Show or Hide toggle; authentication supports password managers, passkeys, paste and prefilled values (`textContentType="password"`, `autoComplete="current-password"`; never disable paste), with a non-cognitive alternative.
- Long lists are virtualised (FlatList, SectionList, LazyColumn, List) once past about 50 items, with a key extractor; images are sized and cached, never full resolution everywhere.
- Debounce or throttle scroll and search callbacks.
- React Native spellings of the rules above: `<FlatList data={rows} keyExtractor={...} renderItem={...} initialNumToRender={...} />` instead of a `ScrollView` mapping hundreds of rows; `<Image source={{ uri: photoUrl }} resizeMode="cover" />` sized to where it is shown; `<TextInput keyboardType="email-address" returnKeyType="next" onBlur={...} />`; `<TextInput secureTextEntry={secure} />` beside a Show or Hide toggle; `<Icon importantForAccessibility="no" accessible={false} />` for decoration; `<Pressable accessibilityRole="button" accessibilityLabel="Close">`; tab screens kept mounted (`unmountOnBlur: false`); a timing animation of `{ duration: 200, easing: Easing.out(Easing.quad) }`, not 800 ms linear; `Animated.loop` only for loaders.
- Modals and sheets: visible close, swipe-down on mobile, confirm before dismissing unsaved changes. In product UI a modal is usually the lazy choice: exhaust inline and progressive alternatives first (see [Components](components.md)).

## 7. Accessibility on native

- Screen-reader focus order matches visual order; labels and hints are meaningful (`accessibilityLabel`, `accessibilityHint`); roles and traits are exposed (`accessibilityRole` button, link, checkbox); states (selected, disabled, expanded) are announced.
- Async status updates are announced (`accessibilityLiveRegion="polite"` or `announceForAccessibility`).
- Colour is never the only indicator. Reduced motion and the largest dynamic type size work without layout breakage.
- Sticky UI and overlays never obscure keyboard focus. Dragging and swipe-only interactions have button or keyboard alternatives.
- Auto-rotating content has pause and stop controls and stops on focus or reduced motion.
- Respect the OS reduced-motion setting: check `reduceMotionEnabled` and simplify (a parallax that always runs is the bad example).
- Reserve infinite animation for loaders and live data; decorative elements never loop forever.
- Web equivalents (ARIA, focus, WCAG 2.2) are owned by [Accessibility](accessibility.md); the web 24 px target rule differs from the native numbers above.

## 8. The motion model

Three things change on mobile: there is no hover (affordances live in press, position or nothing); there are two runtimes (the React Native JS runtime and the UI runtime where worklets run every frame, so keep motion on the UI runtime); and the finger is on the element, so interruptibility and velocity handoff are baseline. Stance: a senior engineer decides and states the reasoning in one line, never presents motion options as a menu. The worst failures are animating something that should not animate and animating on the wrong thread.

### 8.1 Gate first: should this animate at all?

| How often the user does it | Treatment |
|---|---|
| 100 or more times a day | No animation |
| Tens of times a day | Near-imperceptible, under 150 ms |
| Occasional | Standard motion |
| Rare | Gets the delight budget |

Name the purpose; if there is none, say it should not animate (or that it needs a real device). Micro-interactions run 150 to 300 ms with ease-out in and ease-in out; a 800 ms linear animation on core UI is the bad example. Use shared timing tokens chosen for distance, complexity, platform and context, not one duration and easing copied everywhere. Stagger list entrances 30 to 80 ms; never animate entrances of virtualised rows or lists the user scrolls all day. Principles shared with the web side (open slower than close, interrupt cleanly) live in [Motion](motion.md).

### 8.2 Pick the tool (walk down, stop at the first fit)

| Need | Tool |
|---|---|
| State-driven change, no gesture | Reanimated CSS transition (`transitionProperty`) |
| Loop, multi-stage, on mount | Reanimated CSS animation (`animationName` keyframes) |
| Mount, unmount, list reflow | Layout animations (`entering`, `exiting`, `itemLayoutAnimation`) |
| Finger or scroll derived | `useSharedValue` + `Gesture` + `useAnimatedStyle` |
| Moving between screens | Expo Router's native stack options; do not build your own |

Reach for a shared value only when the value changes continuously or can be interrupted. A drag needs one; a press scale is just a CSS transition. Reaching for a worklet to flip between two states is like adding an animation library to a web page for one fade. Prefer native components over JS rebuilds: a bottom sheet that is its own screen is `presentation: 'formSheet'` (a real UISheetPresentationController); tab bar is NativeTabs from `expo-router/unstable-native-tabs`; context menu or press-and-hold preview is `Link.Menu` / `Link.Preview` (iOS only); collapsing large title is `headerLargeTitleEnabled`; pull to refresh is `RefreshControl` unless it is the signature interaction; keyboard-tracking UI is `react-native-keyboard-controller`; vector illustration, celebration or empty state is `lottie-react-native`; big scenes are `@shopify/react-native-skia`.

### 8.3 Properties and threads

- Animate transform and opacity only. Never animate height, width, margin, flex or top: they re-run layout every frame. Exception: an absolutely positioned element with no children (tab pill, progress-bar fill) is out of flow, so width is fine and avoids the corner-radius smear that `scaleX` causes.
- Heights: never animate to a hardcoded height (font scaling makes it wrong); measure with `onLayout` or animate a transform. In `translate` a percentage is measured against the element itself, so `translateY('100%')` shifts a sheet by exactly its own height, whatever it holds.
- Transform order matters: with translate first and scale second (`[{ translateY }, { scale }]`) the element moves at full size and then scales; put scale first and the translation is scaled with it. Keep translate first unless that multiplication is wanted.
- Use Reanimated, not core Animated: core Animated cannot run gesture logic on the UI thread and `useNativeDriver` accepts only transform and opacity; worklets keep running while JS is busy.
- Do not call `setState` inside a gesture or scroll handler (a React render on every frame is the largest single source of jank in RN); shared value + `useAnimatedStyle` means React never re-renders. `setState` on press-in and press-out (twice per press) is fine.
- Never read a shared value during render (stale snapshot) or write one during render (replays on unrelated re-render); touch them only in worklets, handlers and effects. Use `.get()` and `.set()` rather than `.value` (React Compiler safe); `set` takes a functional update.
- `scheduleOnRN` (react-native-worklets; replaces the deprecated `runOnJS`) never runs inside `onUpdate` or scroll handlers (60 to 120 calls a second); call it from `onEnd`, or from a `useAnimatedReaction` that triggers once a value passes a threshold. A function that a worklet calls must open with the `'worklet'` directive; without it, it runs in the debugger and throws on a device.
- Never animate `BlurView` intensity (Android re-renders blur each frame); crossfade the opacity of a static BlurView.
- On ProMotion iPhones third-party animation is capped at 60 fps unless `CADisableMinimumFrameDurationOnPhone` is true (`expo.ios.infoPlist`); recent Expo SDKs set it, confirm it. The frame budget is then 8 ms, not 16.

### 8.4 Easing and springs

| Name | Value | Use |
|---|---|---|
| EASE_OUT | `Easing.bezier(0.23, 1, 0.32, 1)` | native strong UI ease-out: entering, responding (the web house curve is 0.22, 1, 0.36, 1) |
| EASE_IN_OUT | `Easing.bezier(0.77, 0, 0.175, 1)` | movement across the screen (tab indicator) |
| EASE_SHEET | `Easing.bezier(0.32, 0.72, 0, 1)` | iOS sheet curve |

Never `Easing.in` on UI: it starts slow and delays what the user is watching; built-in easings are too weak. Define the constants once at module scope. Reanimated springs take `duration` and `dampingRatio` (not mass, stiffness, damping):

| Situation | Config |
|---|---|
| Default settle | `{ duration: 400, dampingRatio: 1 }` |
| After a drag, snapping back or settling somewhere new | `{ dampingRatio: 0.8, duration: 400, velocity }` |
| Sheets and drawers | `{ dampingRatio: 0.8, duration: 300, velocity }` |
| May never overshoot a hard edge | also set `overshootClamping: true` |

Values come from these tables, not approximation. Android: use the platform's Material easing and durations when the app is Material-styled; the curves above suit a custom-designed app.

### 8.5 Gestures

- While tracking, the element is the finger: 1:1, no easing, no spring. Release with a spring seeded with the gesture velocity so a fling does not land identically every time.
- Dismiss on distance OR velocity; a distance-only threshold fails quick flicks. Rubber-band past a boundary; a hard stop reads as a wall. Snap-back is quick.
- Wrap gestures in `useMemo` (rebuilding a gesture each render can reattach the recognizer and drop a mid-flight drag); wrap the app root in `GestureHandlerRootView` once or gestures silently do nothing. Gesture Handler v3 moves to hooks with one config (`usePanGesture({ activeOffsetY: [-10, 10], onActivate, onUpdate, onDeactivate })`): `onStart` becomes `onActivate`, `onEnd` becomes `onDeactivate`, the success flag becomes the inverted `event.canceled`, and `useMemo` is dropped. Never `PanResponder`: use `Gesture.Pan()`.
- Threshold crossings (a detent, a snap, arming pull-to-refresh) go through a reaction: `useAnimatedReaction(() => pull.get() >= ARM_AT, (now, before) => { if (now !== before) { isArmed.set(now); scheduleOnRN(Haptics.impactAsync, ImpactFeedbackStyle.Light); } })`. The comparison runs on the UI thread every frame, and JS is called only twice per pull. Use the same shape whenever something must happen as an animation passes a point.
- Keyboard: do not drive tracking with a timing animation started from `Keyboard.addListener`. The keyboard moves on a system curve you cannot read, and the JS event lands after it has started, so any duration you pick runs early or late. Install `react-native-keyboard-controller`, wrap the root layout in `KeyboardProvider` beside `GestureHandlerRootView`, and drive `translateY: height.get()` from `useReanimatedKeyboardAnimation()` (0 to minus the keyboard height, on the UI thread).
- Tab switches never slide (tabs are peers, sliding implies depth, and users switch dozens of times a session): `animation: 'none'`. Tab indicator: measure tabs once with `onLayout` into state, then animate `x` and `w` shared values with `withTiming({ duration: 250, easing: EASE_IN_OUT })`; ease-in-out because it moves across the screen; the haptic (`Haptics.selectionAsync()`) fires at the press, not when the indicator arrives.

### 8.6 Haptics

| Event | Call |
|---|---|
| Snaps home, sheet detent catches, drag commits | `Haptics.impactAsync(ImpactFeedbackStyle.Light)` |
| Heavy object lands, destructive action fires | `Haptics.impactAsync(ImpactFeedbackStyle.Medium)` |
| Operation succeeded or failed | `Haptics.notificationAsync(NotificationFeedbackType.Success / Error)` |
| Value ticks past a step (picker, slider detent, segmented control) | `Haptics.selectionAsync()` |

Rules: one haptic per semantic event (step, snap, commit); never on scroll, per frame, or on an entrance the user did not cause. It fires on the same frame as the visual at the causal moment, not when the animation finishes: a lagging haptic reads as a glitch. Haptics are never the only feedback (off system-wide for many users, silent on most Android hardware); the visual stands alone. From a worklet, schedule the call back to the RN runtime with `scheduleOnRN(Haptics.selectionAsync)`. Use haptics for confirmations and important actions; avoid overuse.

### 8.7 Recipes, screens and lists

- Pressable scale: `scale: 0.97` over 100 to 150 ms on any pressable, so scale carries label and icons and reads physical. The recipe: `Pressable` with `hitSlop` 12 and `pressRetentionOffset` 16, `setPressed` on `onPressIn` and `onPressOut`, an `Animated.View` whose style transitions `transform` over 120 ms on `cubic-bezier(0.23, 1, 0.32, 1)` (set with `transitionProperty`, `transitionDuration` and `transitionTimingFunction`), scaling to 0.97 while pressed. It passes the frequency gate only as a near-imperceptible 120 ms, 3 percent scale. Never scale(0) for an entrance: use 0.95 plus opacity.
- Screen transitions: configure the native stack and never rebuild them in JS (native runs platform-side and keeps the interactive back gesture). Deeper in hierarchy: `animation: 'default'`. Abandonable self-contained task: `presentation: 'modal'`. Short interruption (picker, filter, share): `'formSheet'` with detents. Between tabs: `'none'`. Reduced motion: `'fade'` (for example `animation: reduced ? 'fade' : 'slide_from_right'` with `animationMatchesGesture`).
- Form-sheet platform differences: Android caps detents at three (longer arrays truncate silently); `sheetGrabberVisible` is iOS only; Android form sheets cannot host native headers or nested stacks (use `presentation: 'modal'` if it needs navigation); `fitToContents` needs explicitly sized content (a `flex: 1` root has no intrinsic height). Example options: `presentation: 'formSheet'`, `sheetAllowedDetents: 'fitToContents'`, `sheetGrabberVisible: true`.
- Collapsing header (when not using the native large title): `useAnimatedScrollHandler` writes `scrollY`; title opacity interpolates `[0, 60]` to `[1, 0]` and `translateY` `[0, 60]` to `[0, -12]`, both with `Extrapolation.CLAMP` (without it scrolling past 60 keeps driving the title out of its container); `Animated.ScrollView` `scrollEventThrottle` 16.
- Lists: never put `entering` on a row in FlatList, FlashList or any virtualised list (rows recycle and replay on scroll-back, flickering); give the list container one entrance when it mounts, and use `itemLayoutAnimation` only to reflow rows. Closing a gap is the list's job: `const ROW_CLOSE = LinearTransition.duration(200)` at module scope (builders rebuilt in render cost every re-render), passed as `itemLayoutAnimation` on `Animated.FlatList`.
- Toast: `TOAST_ENTER = FadeInDown.duration(300).easing(EASE_OUT)`, `TOAST_EXIT = FadeOutDown.duration(250).easing(EASE_OUT)` at module scope; positioned absolute at `bottom: insets.bottom + 16`, `left` and `right` 16.
- Press-and-hover: the web habit of gating hover does not exist here; see section 12 for the web equivalent.
- GSAP's PixiJS integration is not a native tool; GSAP on a web page is [Motion with GSAP](motion-gsap.md).

### 8.8 Reduced motion on native

Use `useReducedMotion()` (for example initial `y = reduced ? 0 : SHEET_HEIGHT`) or per-animation `reduceMotion: ReduceMotion.System`. Reduced means fewer and gentler: keep opacity and colour changes that explain state, drop translation, scale, parallax and overshoot; screen transitions become `animation: 'fade'`. On iOS honour Reduce Motion with a crossfade instead of parallax and large slides; on Android honour "Remove animations" with a crossfade or instant cut.

### 8.9 The never list (Expo and React Native)

`PanResponder`; `setState` in gesture or scroll handlers; `runOnJS` (use `scheduleOnRN`); `scheduleOnRN` per frame; shared-value read or write during render; core Animated for anything a finger touches; animating height, width, margin, flex or top (childless absolute exempt); animating BlurView intensity or Android elevation; `entering` on a virtualised row; a screen transition rebuilt in JS; sliding between tabs; `Easing.in` on UI; `scale(0)` entrance (use 0.95 plus opacity); a distance-only dismissal threshold; a hard stop at a boundary (rubber-band instead); a haptic per frame or as sole feedback; judging feel in Expo Go or a simulator.

## 9. Performance

- Startup: no heavy launch work before the first frame. Long lists virtualised and recycled. Main-thread jank in scroll and gesture paths at 60 and 120 Hz is a defect; wasted rendering (RN re-renders, Compose recompositions, missing memoisation or keys) is the usual cause.
- Images: sized to their use, cached, never full-size decodes for thumbnails; mind JS bundle and binary size.
- Heights and layout properties are not animated (section 8.3). Judge feel on a release build: a dev build's slow JS thread hides the problems you are looking for; use the slowest supported device, flick, interrupt mid-flight, reverse, and check the slowest Android.
- After the code, report in a few lines: the gate result (frequency tier, named purpose, what was rejected and why), the ingredients (tool, properties, spring or curve plus duration, thread), and what to feel-check on device (flick, interrupt mid-flight, reverse, slowest Android). Be opinionated and brief.

## 10. Swift and SwiftUI practice

Baseline is Swift 6.3; guidance assumes the Swift 6.2 concurrency model (the `@concurrent` and async rules do not apply on 6.1 or earlier). Items marked unreleased here are Swift 6.4: plan around them, do not write them on 6.3 targets (task cancellation shield, `mapKeyedValues`, `@available(anyAppleOS ...)`, `@diagnose` per declaration, `weak let` or `~Sendable` in place of `@unchecked Sendable`). Through-line: begin with whatever is simplest, most static and single-threaded and still works; dynamism (concurrency, reference semantics, existentials, unsafe pointers) is a cost, taken on only for a reason you can name.

**Defaults ladder.** Data: struct or enum (class only for identity, sharing, inheritance, resource lifetime: a window, a DB connection, a rendering entity; not `Point` or `Drink`). Abstraction: concrete type first, generalise on repetition. Polymorphism: `some P` (`any P` for heterogeneous storage). Execution: main actor, synchronous (profiled hang, then async, then `@concurrent`, then an actor). Memory: Array and String (`InlineArray` or `Span` when profiled). Safety: safe API (`Unsafe*` only for C interop or a measured hot path).

**Value types and state.**
- `let` by default, `var` only when mutating. When every stored property of a struct is itself a value type, the struct gets value semantics at no cost (undo, diffing and restoration become one code path). A struct holding a mutable reference-type property is neither value nor reference: keep the referenced type immutable or put it behind copy-on-write.
- Copy-on-write: keep the storage in a final class held by a struct; before any mutation call `isKnownUniquelyReferenced(&buffer)`, and copy first when it returns false (Array, String and Dictionary work this way).
- Enums for fixed sets and mutually exclusive state (one `enum State` replaces piles of optionals and makes invalid combinations unrepresentable). Make illegal states unspellable: private setters plus a validating mutating method, a strongly typed UUID not a String. `~Copyable` types express unique ownership (file descriptor, bank transfer): mark finishing methods `consuming`; parameter ownership is `borrowing` (read), `consuming` (takes away), `inout`/`mutating` (temporary write); a `~Copyable` parameter has no default and must declare one.
- Composition over inheritance (monolithic, intrusive, unwritten override contracts); a forced downcast is a smell. Access control is documentation: be explicit at the boundary (private, fileprivate, internal default, package, public). API clarity at the point of use outranks every other API goal; no type prefixes in Swift-only APIs; drop a leading `get` from async alternatives and from anything returning its result directly (`persistentPosts`, not `getPersistentPosts`).
- Errors: recoverable errors throw; programmer mistakes use `precondition` or `fatalError` (an out-of-bounds index must halt before it becomes a security issue). Enums with associated values make the best error types (`duplicateFriend(String)`). Typed throws (`throws(MyError)`) for internal functions, error-forwarding generics and constrained environments where boxing `any Error` is costly; public API keeps untyped throws so the type can change. `guard` for error conditions, `if let` for ordinary unwrap. Force-unwrap only where the invariant can be stated; prefer a failing `#require` or `precondition` with a message to a bare `!`.

**Protocols and generics.**
- Do not start with a class or a protocol: write concrete types, notice repeated code, factor the shared capability into a protocol, then write generic code (near-identical overloads signal time to generalise).
- A protocol with no per-type customisation is wasted: use a constrained extension on an existing protocol; elaborate hierarchies cost compile time and binary size. If only some of a protocol's operations suit your type, do not refine it: wrap it in a generic struct exposing the intended API (`GeometricVector<Storage: SIMD>`, not `: SIMD`).
- A protocol requirement is a dynamically dispatched customisation point; a method that exists only in an extension dispatches statically, so a conforming type's own version merely shadows it, and code holding an any-`P` still calls the extension's. Make it a requirement if customisation is intended.
- Write `some P` by default and `any P` when storing arbitrary types; `some` keeps type relationships and allows specialisation. You cannot call a method taking an associated type on an `any P` (erasure works in producing position, not consuming): pass the existential into a function taking `some P`. Constrained existentials and opaque types (`some Collection<Element>`, `any Collection<any Animal>`) hide concrete types while exposing the element type; declare primary associated types for what callers supply, not implementation details like `Iterator`; same-type `where` clauses pin cross-protocol relationships. Homogeneous `[MyModel]` beats `[any Model]`; constraining a generic to a class (`T: AnyObject`) gives a known representation.
- Property wrappers factor an access policy into one word at the declaration (combine with `@dynamicMemberLookup` for `$binding.title`); result builders for declarative DSLs; macros only for code the compiler could derive: macros are type-checked before expansion so misuse is a clean call-site error; freestanding (`#foo`) produce expressions or declarations, attached (`@Foo`) augment declarations in roles member, peer, accessor, member-attribute, extension, body (`@Observable` is member plus member-attribute plus extension). Test macros as pure syntax transforms with `assertMacroExpansion`; emit real diagnostics (throw, or `context.addDiagnostic` with fix-its) when not applicable, never silently generate non-compiling code; expansion is inspectable via Expand Macro; breakpoint in the expansion and `po` the syntax node.
- Interop is bidirectional and incremental (C, Objective-C, C++ types map in, C++ move-only as `~Copyable`; Swift 6.3 `@c` exposes Swift to C, with `@implementation` for existing header declarations). Adopt Swift one file at a time; do not rewrite.
- Regex: Swift Regex can embed Foundation's parsers (`.date(...)`, `.currency(...)`), so do not write your own date or number matching inside a pattern; state the locale, and use `NegativeLookahead` or local atomic groups to stop backtracking.

**Concurrency.**
- Progression, no skipping: (1) single-threaded main actor; (2) async/await to hide latency (SDK APIs offload for you); (3) `@concurrent` to move your expensive work off main only after Instruments shows a hang; (4) an actor to move state off the main actor only when main-actor state forces constant hops. Profile before offloading; make code faster without concurrency first, since concurrency costs task allocation, scheduling and reasoning. Start every app entirely on the main thread; most never need to leave it. Do not make a function async that has nothing to await (state lives on a per-task slab and splits at each suspension point). Do not spawn a task for trivial work.
- Settings: enable Approachable Concurrency in every project; for app and UI modules also set Default Actor Isolation to MainActor (default for new Xcode 26 apps, removes most `@MainActor` annotations; package setting `.defaultIsolation(MainActor.self)`); not for general-purpose libraries, which ship nonisolated APIs. With it, a nonisolated async function does not leave the caller's actor; `@concurrent` always switches to the thread pool (use on CPU-heavy work); `nonisolated` runs where called (the right default for library APIs; on a type it applies to all members since 6.1). A `View` is `@MainActor` including `@State`: rarely write `@MainActor` on a view or view model, and delete existing ones under main-actor-by-default. Most model classes should be neither `@MainActor` nor `Sendable` (so half the model does not mutate on main and half in the background); when they must leave the main actor, mark them `nonisolated`, not `Sendable`.
- Await is a suspension point that breaks atomicity: state can change and you may resume on another thread. After each await, check your assumptions again. No lock may be held across an await, and no thread-local storage relied on across one. The classic bug: check the cache, await a download, write the cache lets two tasks both miss and both download, with the second clobbering; re-check after the await or dedupe in-flight work. Actors give mutual exclusion, not transactions: mutate actor state in synchronous methods (they run to completion), keep async actor methods thin and leave state consistent at every await. Actors are not FIFO (highest priority first); for ordering use a task or `AsyncStream`. Hops to and from the main actor cost a real context switch: batch by pushing the loop into functions that take arrays instead of hopping twice per iteration.
- Structured tasks first (`async let`, task groups): scoped like locals, auto-awaited, inheriting cancellation, priority and task-locals. `async let` for a fixed known number of children; `withTaskGroup` when dynamic (a group is an AsyncSequence); `withDiscardingTaskGroup` when children return nothing (frees resources immediately); `withThrowingDiscardingTaskGroup` also cancels siblings on first error. Do not fan out one child per item over an unbounded list: start N children and add one as each finishes. `Task { }` only when the lifetime does not fit a scope (a delegate callback, a button tap, a view appearing): it inherits isolation and priority and you manage cancellation; `Task.detached` almost never (inherits nothing); if a detached root is needed, put a task group inside it. One task per end-to-end operation: ordered work in one task, independent operations in separate tasks.
- Cancellation is cooperative: check `Task.isCancelled` or `try Task.checkCancellation()` before expensive work and in synchronous helpers; for suspended work use `withTaskCancellationHandler` (runs immediately and concurrently, so state needs an atomic or lock, not an actor). `@TaskLocal` propagates context (request ID, trace span) down the task tree without threading parameters; make them optional so unbound reads have a default.
- Iterate with `for await` and `for try await`; adapt handler and delegate APIs with `AsyncStream` or `AsyncThrowingStream` (register the callback inside the build closure, yield from the handler, clean up in `onTermination`). `withCheckedContinuation` and the throwing variant must resume exactly once on every path (never resuming hangs, twice is fatal); for delegate APIs store the continuation and nil it on resume (Swift 6.4, unreleased, adds a type that checks single resumption at compile time).
- Data races, fix in order: (1) do not share it (local per job fixes most real errors); (2) make it a `Sendable` value type; (3) isolate it to an actor; (4) only then `Mutex` or `Atomic` from Synchronization (in `let` properties) or `@unchecked Sendable`. `@unchecked Sendable` only for types with real internal synchronisation; `nonisolated(unsafe)` on a global is a last resort, not a warning silencer. Value types are Sendable when their storage is (inferred for non-public types; public types never get inferred sendability, since marking is a promise to clients); actors and `@MainActor` classes are implicitly Sendable. Mark a function type `@Sendable` only if it genuinely crosses domains. A non-Sendable object can be sent between domains if the sender stops using it: make all mutations before handoff.
- Globals and statics are the commonest source of errors: prefer `let`, then `@MainActor`, then `Mutex`, then `nonisolated(unsafe)` (Swift globals are initialised lazily and atomically, unlike C).
- Callback APIs: annotate owned delegate protocols `@MainActor`; for foreign ones mark the method `nonisolated` and use `MainActor.assumeIsolated { }` (traps loudly rather than racing); `@preconcurrency` on the conformance is shorthand; `@preconcurrency import` temporarily silences unmigrated modules.
- SwiftUI specifics: some SwiftUI code runs off the main thread, signalled by `@Sendable` in the signature (`visualEffect`, `Shape.path(in:)`, `Layout`, `onGeometryChange`); on an isolation error copy the one needed value into the capture list instead of sending `self` (`.visualEffect { [pulse] effect, proxy in effect.blur(radius: pulse ? 2 : 0) }`). Action callbacks are synchronous on purpose: a time-sensitive UI update (starting an animation from a gesture or scroll) must occur on the same frame, so put the `withAnimation` state change in the synchronous callback and open a `Task` only for the long-running work that follows. Where UI meets async work, let a single piece of state sit between them: the view starts a task, the async layer changes that state synchronously when it finishes, and the UI responds. View logic stays synchronous, and the async logic can be tested without SwiftUI.
- Migration to Swift 6: build with the new compiler in Swift 5 mode; per target enable complete concurrency checking starting with the UI and app layer; fix warnings cheapest first (var globals to `let`, free functions to `@MainActor`, one public struct needing `Sendable`); flip the target to Swift 6 mode; next target; refactor afterwards, never combined with data-race enabling. Enable Approachable Concurrency and main-actor-by-default before starting (fewer errors; strict checking can be turned back off and fixes survive).

**Memory and cost.**
- Cycles: better than `weak`, do not build the cycle (factor shared data into a third type, so the cycle becomes a tree); next, redesign so the object is reachable only through a strong reference; `withExtendedLifetime` is a patch, not a design. `weak` and `unowned` only break cycles; reading a weak after the owner's last use may legitimately be nil, and optional-binding there is worse than a force-unwrap (silent wrong answer, not loud crash). An object's guaranteed lifetime ends at its last use, not the closing brace; observed lifetimes are optimiser dependent, so code depending on when `deinit` runs is a latent bug. Keep `deinit` side effects local (no metrics or global effects), use `defer` at the call site and leave `deinit` for verification; Xcode's Optimize Object Lifetimes setting surfaces these bugs.
- Four costs of low-level Swift: function calls (copies, static vs dynamic dispatch, blocked optimisation), memory layout (inline vs out-of-line), allocation (global free, stack cheap, heap expensive) and copies (retain/release, recursive struct copies). Struct storage is inline and class storage out-of-line: a large struct with three reference fields costs three retains per copy versus one for a class (use copy-on-write if copied often). An `any P` existential has a three-word inline buffer; larger values heap-allocate per copy; give the large type indirect storage with copy-on-write. `final` on classes not meant to be subclassed makes dispatch static and unlocks inlining (whole-module optimisation often proves this and enables generic specialisation). Runtime exclusivity checks disappear when stored properties move from a nested class up into the struct that held it. Available in 6.3, for measured hot paths: `@inline(always)` (with methods marked `final`) and `@specialized(where T == ...)`, from SE-0460; landing in unreleased 6.4: borrow and mutate accessors, `UniqueArray`, `UniqueBox`, `Ref` and `MutableRef` to hoist repeated lookups. `InlineArray<N, T>` (Swift 6.2) stores elements inline with the size in the type, with no heap, refcounting or exclusivity checks; wrong if copied or shared.
- Do algorithmic work first and try replacing loops with algorithms: `Array.remove(at:)` is O(n), O(n squared) in a loop (`removeAll(where:)` is O(n)); re-slicing `Data` per byte is O(n squared) (`popFirst()` is O(1)); chained `map`, `flatMap`, `filter` allocate an array per stage, so size the output once in hot per-element loops.
- Profile with Instruments (Time Profiler, Allocations, hangs) against a test (secondary-click the run button, Profile): `platform_memmove` dominant means accidental copying; millions of transient allocations mean intermediate arrays; `swift_beginAccess` means exclusivity checks; `swift_retain`/`swift_release` means reference-counting traffic.
- Unsafe means the API cannot validate input, so violating preconditions is undefined behaviour, not a crash (safe APIs trap deliberately). Prefer `Span`, `RawSpan` and `OutputSpan` (6.2) to `withUnsafeBufferPointer`: non-escapable, so lifetime is tied to the container, with pointer speed and no lifetime bugs; reserve raw pointers for C interop. If pointers are needed, keep the unsafe region minimal, use buffer pointers (address plus count), never let a pointer escape its closure, run Address Sanitizer; enable strict memory safety in security-critical modules (6.4 `@diagnose` per function, unreleased).

**Testing, logging and modern syntax.**
- Swift Testing for new tests; XCTest remains for UI automation (`XCUIApplication`), performance metrics (`XCTMetric`) and Objective-C tests and exception catching. `@Test` on any function (async, throws, actor-isolated); `#expect` takes ordinary expressions and shows subexpression values; `try #require` stops the test and unwraps optionals (replaces `continueAfterFailure = false`). Parameterise with `@Test(arguments: [...])` instead of loops or copy-paste (independent, parallel, individually re-runnable, the failing argument named); two collections give a cross product, `zip()` gives pairs. Suites are structs (a fresh instance per test, no state leak); `init` for setup, a class or actor only when `deinit` teardown is needed; nest to group. Tests run in parallel in randomised order by default (surfacing hidden dependencies): refactor rather than reach for `.serialized`. Traits: `.enabled(if:)`, `.disabled("reason")` (never comment a test out), `.bug(url)`, `.tags(...)`, `.timeLimit`, `.serialized` only when genuinely needed; `@available` not runtime `#available`; `withKnownIssue { }` for failures outside your control (tells you when it is fixed); `confirmation` for callbacks firing N times; `withCheckedContinuation` for one-shot callbacks. `#expect(processExitsWith: .failure) { ... }` covers precondition and `fatalError` paths in a child process (macOS, Linux, FreeBSD, Windows only). Both frameworks coexist in a target: migrate incrementally, write new tests in Swift Testing; set test-framework interoperability (ST-0021, check the Xcode version) to complete or strict, never limited or none.
- Logging: use `os.Logger` (one per subsystem and category), not `print`: messages are stored optimised and rendered only when displayed, cheap enough to leave in. Levels, from least to most persistent: debug (never kept, quickest, its construction compiled away), info, notice (the default), error, then fault (kept longest, slowest); log error and fault for things you would want in a bug report. Non-numeric interpolations are redacted by default; opt in with `privacy: .public` only for non-personal data; `.private(mask: .hash)` correlates without exposing. Log a correlation ID (task or request UUID) to filter a whole failure out of a device log archive (`log collect --device --start ...`, filter by subsystem in Console); `format:` and `align:` are free; in LLDB, stepping follows an `await` onto another thread and `swift task info` prints a task's priority and children; named tasks appear in Instruments' Swift Concurrency template.
- Modern syntax over older forms: if and switch expressions (5.9) over nested ternaries or closure inits; parameter packs (`each T`) over arity overloads; `@Observable` over `ObservableObject` plus `@Published`; `Observations { }` AsyncSequence (6.2) over polling; `MainActorMessage` and `AsyncMessage` notifications (6.2); the Subprocess package (1.0 with 6.4) over `Process` plus pipes; Swift Regex (5.7) over string-index math; `InlineArray` (6.2); `.span`, `.bytes`, `OutputSpan` (6.2); module selector `Rocket::SaturnV` (6.3); Swift Binary Parsing (6.2); raw-identifier test names (6.2).
- Quick reference pairs: struct or enum, not class; an actor or `@MainActor` class, not class plus lock; `@concurrent`, not `Task.detached` or `DispatchQueue.global`; library isolation `nonisolated`; `async let` for fixed parallel work; bounded `withTaskGroup` for dynamic; `withDiscardingTaskGroup` for void children; `Task` inside a UI callback, not an async callback; stop sharing, not `@unchecked Sendable`; `some P`, not `any P`; `[any P]` over a class hierarchy; a constrained extension over a new protocol; a requirement over an extension-only method; a tree over `weak`; `removeAll(where:)` over a `remove(at:)` loop. Two independent jobs run side by side like this: `nonisolated struct ThumbnailMaker { @concurrent func make(from bytes: Data) async -> Thumbnail { async let small = scaled(bytes, to: 128); async let palette = dominantColours(in: bytes); return await Thumbnail(image: small, palette: palette) } }`.


## 11. Expo and React Native setup

- Packages are added with `npx expo install <package>` (it resolves the SDK-matching version; `npm install` does not). The user runs it or asks for it; the skill installs nothing by itself. Packages: `react-native-reanimated` + `react-native-worklets` for animation; `react-native-gesture-handler` for gestures; `expo-router` for navigation, sheets, native tabs and menus; `expo-haptics` for haptics; `react-native-keyboard-controller` for the keyboard (needs `KeyboardProvider` at the root); `lottie-react-native` for illustration; `@shopify/react-native-skia` for big scenes.
- Recipes assume: `npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler expo-haptics` and the root `_layout` Stack wrapped once in `GestureHandlerRootView` with a style of `flex: 1`. Shared imports from reanimated: `useSharedValue`, `withTiming`, `withSpring`, `useAnimatedStyle`, `useAnimatedReaction`, `useAnimatedScrollHandler`, `cancelAnimation`, `interpolate`, `Extrapolation`, `Easing`, `LinearTransition`, `FadeInDown`, `FadeOutDown`; `Gesture`, `GestureDetector`; `scheduleOnRN` from `react-native-worklets`; `expo-haptics`; plus the three bezier constants.
- If the animation does not run: install `react-native-reanimated` and `react-native-worklets` via `expo install`; `babel-preset-expo` adds the worklets Babel plugin automatically (bare RN adds it by hand, last in the list; a missing plugin throws "Failed to create a worklet"); `GestureHandlerRootView` must wrap the app; Reanimated 4 requires the New Architecture.
- Hard rules: run the sequence in order (gate, then tool choice, gate everything); Reanimated, not core Animated; no approximated values (use the tables); reduced motion ships with the animation; feel is judged on a release build on the slowest supported device. Expo Go is not a performance environment.

## 12. The mobile-web floor (applies to pages)

This is the part of this module that a landing, pricing or waitlist page uses. It is the web counterpart of "feels installed"; [Responsive](responsive.md) owns the full mobile-web chapter and [Interaction](interaction.md) the press and hover model. The floor, each with its reason:

| Problem | Rule |
|---|---|
| Hover stuck after a tap (touch fakes hover) | Every `:hover` rule lives inside a `(hover: hover) and (pointer: fine)` media query, and touch users get `:active` feedback instead. Tailwind v4 already wraps its `hover:` variant in `@media (hover: hover)` |
| Grey or blue flash on tap | `-webkit-tap-highlight-color: transparent` once on `html`, then give every tappable its own `:active` state |
| Wrong height under the URL bar | `100dvh` for an app shell that tracks visible area; `min-height: 100svh` for a hero (stable, never overflows); almost never `lvh` |
| iOS zooms into an input | Input, textarea and select `font-size: 16px` minimum (or `@media (pointer: coarse)`); never disable zoom (`user-scalable=no`, `maximum-scale=1` are accessibility failures) |
| Laggy tap | `touch-action: manipulation` on buttons and links; press feedback on `pointerdown` or `:active`: the house press, scale 0.97 in 100 ms, no ripple |
| Pull-to-refresh hijacks scroll | `overscroll-behavior: none` on `html, body`; `contain` on inner scrollers; never a `touchmove` + `preventDefault()` |
| Content under the notch | A viewport meta tag whose content is `width=device-width, initial-scale=1, viewport-fit=cover`, plus `env(safe-area-inset-*)` with a fallback (`env(safe-area-inset-bottom, 0px)`) on fixed bars |
| Long-press selects control text | `user-select: none` and `-webkit-touch-callout: none` on buttons, tabs, chips and drag handles only; never on `body` |
| Carousel scrolls the page | `touch-action: pan-y` on a horizontal carousel; `none` only on a surface that owns every axis; prefer `scroll-snap-type: x mandatory` for native scroll |
| Status bar colour mismatch | `theme-color` per scheme with `media="(prefers-color-scheme: ...)"` matching the colour at the very top of the page |
| Right in Chrome, wrong on a phone | Emulation never reproduces sticky hover, tap delay, safe areas or the keyboard: test on a real phone (LAN IP, Safari Web Inspector or `chrome://inspect`), a few years old, keyboard open, landscape once |

Also: detect capability with media queries (`dvh`, `env()`, `(pointer: fine)`, `(hover: hover)`), never user-agent or screen-width sniffing, because touch and mouse coexist on one device. Web targets follow the house numbers, not the native 44 pt and 48 dp: buttons 44 px (48 in the hero, on close, and for the main action on a coarse pointer); inline links and icon buttons 24 px with 8 px between, their hit area extended to 44 on touch. Web motion follows the house values, not the native tables in section 8: ease-out `cubic-bezier(0.22, 1, 0.36, 1)` for entering, opening, responding and exits; ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` for travel on screen; `linear` for loops, progress and scroll-linked motion; durations by kind (press 100 ms, hover 150, menus and switches 200, dialogs and layout 300, entrances 500, one focal moment 700); hover inside `(hover: hover)` only, no ripple. The native curve `(0.23, 1, 0.32, 1)` and the 80 to 150 ms native press window are for Reanimated and native apps only; see [Motion](motion.md). Prefer press, position or nothing to hover for any meaning.

## 13. A final pass per stack

When the work is done, review it once more against the stack named in the brief. The rules in sections 2 to 12 carry the substance; this pass is a lookup, not a new set of instructions. Rate each finding Critical, High, Medium or Low, and give it a do, a don't and, where it helps, a short good and bad snippet.

| Stack | Baseline | Areas to pass over |
|---|---|---|
| SwiftUI | iOS 16 and later; Observation APIs from iOS 17 | views, state, `@Observable`, layout, modifiers, navigation, lists, forms, async work, animation, previews, performance, accessibility, testing |
| Jetpack Compose | Compose 1.11.4 stable | composables, state, side effects, architecture, lifecycle, navigation, performance, theming, layout (the largest area), testing, previews, dependency injection, accessibility, animation |
| Flutter | Flutter 3.44.x stable | widgets, state, layout, lists, navigation, async work, theming, animation, forms, performance, accessibility, testing, platform integration, packages |
| React Native | React Native 0.86.x | components, styling, navigation, state, lists, performance, images, forms, touch, animation, async work, accessibility, testing, native modules |

Across every native stack (iOS, Android, React Native, Flutter), the pass weighs accessibility and forms most heavily, then touch, navigation, feedback, performance and animation, then type, state, safe areas, theming and anti-patterns. A pre-delivery check for native or mobile app UI, or for an app that "does not look professional" for no clear reason, looks at icon discipline, interaction feedback, contrast in light and dark, safe-area layout and accessibility. It assumes touch targets, safe areas and platform gestures, so it does not carry over to desktop web, where the page checks apply.

## 14. Verifying and reviewing native work

**Evidence.**
- Take iOS screenshots in the Simulator, not a browser: build, run, and use the Simulator's screenshot command for the booted device (with several running, address the device by UDID, which never collides, rather than by name). Capture every shipped device class: at least one iPhone and, when iPad is a target, one iPad. Include dark mode and a large Dynamic Type size to catch truncation a fixed layout hides.
- Android screenshots come from an emulator or device with `adb exec-out screencap -p`, one capture per shipped device class (a phone and a tablet if targeted), including dark theme and a font scale of 1.3 to catch clipped labels; read the current settings first and restore them afterwards.
- Simulators and emulators give breadth; posture, gestures, refresh rates and performance need hardware. State which produced the evidence. On a Mac with a USB phone, use real-device testing for touch (Safari remote devtools; the Simulator is the fallback).

**Review method.** The web detector reads HTML and CSS only, so on a native platform it is skipped entirely: an empty result would read as clean. The floor check (the fluency test) is the only gate; native inspection captures one screenshot per device class. The web live-edit overlay has no native equivalent; on a native project decline it and offer bolder or quieter on the code instead.

**Native audit: five dimensions scored 0 to 4**, read from source (SwiftUI, UIKit, Compose, React Native, Flutter) and scored against the iOS and Android rules in sections 2 to 8 (both for adaptive):

| Dimension | Looks for |
|---|---|
| Accessibility (VoiceOver, TalkBack) | missing labels, traits, state announcements; reading and focus order; fixed point sizes defeating Dynamic Type, or px instead of `sp`, clipping at large sizes; touch targets under 44 pt or 48 dp, or crammed; Reduce Motion ignored; contrast failing in light or dark |
| Performance | slow startup; unvirtualised long lists; main-thread jank at 60 and 120 Hz; wasted rendering; full-size images decoded for thumbnails, no caching; bloated bundle or binary |
| Appearance and theming | raw hex instead of semantic system colours, Material roles or tokens; missing dark variants or quick inverts; no static fallback for Dynamic Color on Android 12 and later; hand-rolled materials where system materials or tonal elevation are expected |
| Platform conformance (critical) | broken system gestures (edge-swipe back disabled, predictive Back hijacked); inset violations (notch, Dynamic Island, home indicator, status bar, keyboard); off-platform navigation (custom global nav, overloaded tab bars, cross-platform transplants); web-shaped controls (HTML-style buttons, custom toggles, hover affordances); icon drift (mixed sets instead of SF Symbols or Material Symbols); system drift |
| Adaptivity | stretched phone layouts on tablet instead of size classes; orientation breakage; keyboard and IME handling (inputs hidden, no inset adjustment); iPad Split View or Android multi-window breaking layout; hinge-unaware foldable layouts |

Platform conformance is scored from 0 (web port) to 4 (fully native). The verdict opens the report: native app or ported website, listing the violations, honestly.

## Checks

| ID | What to verify | How to tell | Fix | Type |
|---|---|---|---|---|
| NAT-01 | iOS touch targets at least 44 x 44 pt | Measure frame plus `hitSlop`; Accessibility Inspector | Add `hitSlop` or padding; do not enlarge the glyph | machine |
| NAT-02 | Android touch targets at least 48 x 48 dp with 8 dp between | Layout Inspector; Accessibility Scanner | Pad the hit area; add a `gap` of 8 | machine |
| NAT-03 | iOS text never below 11 pt; body 17 pt; critical text at least 12 pt cross-platform | Search for fixed sizes; text styles in use | Use system text styles; `sp` on Android | machine |
| NAT-04 | Type follows system scaling | Set the largest Dynamic Type or font scale 1.3; look for clipping | Remove fixed heights; keep `allowFontScaling` on | judgement |
| NAT-05 | Text contrast 4.5:1 in light and in dark; meaningful icons and control edges 3:1 | Measure each theme separately | Use semantic roles; do not reuse light greys in dark | machine |
| NAT-06 | No raw hex in screens; semantic system colours or Material roles | Grep for hex literals | Map to tokens or roles | machine |
| NAT-07 | Safe areas and insets respected; nothing under notch, Dynamic Island, home indicator, system bars or keyboard | Screenshot per device class; keyboard open | Apply insets; pad scroll content | judgement |
| NAT-08 | Layout driven by size classes, tested on small phone, large phone, tablet, portrait and landscape | Device list in the evidence | Restructure for wide; remove model checks | judgement |
| NAT-09 | System gestures intact (edge-swipe back, predictive Back, Control Center) | Try each on device | Remove overlay or custom pan that blocks it | judgement |
| NAT-10 | Every gesture action has a visible control; drag has a non-drag path | Disable gestures mentally; find the button | Add button or menu | judgement |
| NAT-11 | Navigation uses the platform model (tab bar 2 to 5 sections, or nav bar 3 to 5, rail or drawer on expanded) | Count top-level items; check tablet | Move extras to More; use rail or sidebar | judgement |
| NAT-12 | Animation passes the frequency gate (100 or more a day: none; tens a day: under 150 ms) | List interactions by frequency | Remove or shorten | judgement |
| NAT-13 | Only transform and opacity animate (childless absolute exempt); no BlurView intensity or Android elevation animation | Search animated styles for layout props | Animate a transform or crossfade a pre-shadowed layer | machine |
| NAT-14 | No `setState` per frame, no `PanResponder`, no `runOnJS`, no shared-value access in render | Grep and read handlers | Move to shared value, `Gesture.Pan()`, `scheduleOnRN` | machine |
| NAT-15 | Easing and springs from the tables; no `Easing.in` on UI; no `scale(0)` entrance | Search for easings | Use EASE_OUT, EASE_IN_OUT, EASE_SHEET; 0.95 plus opacity | machine |
| NAT-16 | Press feedback within 80 to 150 ms; pressable scale 0.97 over 100 to 150 ms; no layout shift on press | Tap on device with slow-motion capture | Use opacity, colour or transform | judgement |
| NAT-17 | One haptic per semantic event, same frame, never alone, never on scroll | Read call sites | Drop duplicates; add a visual | judgement |
| NAT-18 | Reduced motion handled: opacity and colour kept, translation, scale, parallax, overshoot dropped; fades for screens | Enable Reduce Motion or Remove animations | `useReducedMotion()` or `ReduceMotion.System` | machine |
| NAT-19 | Dismissal is distance OR velocity; rubber-band at edges; 1:1 tracking | Fling a sheet short and fast | Add velocity test; remove tracking spring | judgement |
| NAT-20 | No `entering` on virtualised rows; long lists virtualised past about 50 items | Scroll a list back and forth | Container animation or `itemLayoutAnimation` | judgement |
| NAT-21 | Feel judged on a release build on the slowest supported device; evidence names its source | Report states device and build | Retest on hardware | judgement |
| NAT-22 | Icons from one family and style; no emoji as structure; icon-only controls named | Inspect accessibility tree | Replace; add `accessibilityLabel` | judgement |
| NAT-23 | Forms: visible label plus accessibility label; paste and password managers allowed; validate on blur or submit | Try paste, autofill | Fix labels; remove paste blocking | judgement |
| NAT-24 | Mobile-web floor (section 12) applied on pages: hover gated, 16 px inputs, `dvh` or `svh`, `viewport-fit=cover` with safe-area insets, zoom not disabled | Inspect CSS and meta | Apply the row from section 12 | machine |
| NAT-25 | Swift: no `Task.detached` or `DispatchQueue.global` where `@concurrent` fits; no bare `!`; `os.Logger` not `print` | Grep | Replace per section 10 | machine |
| NAT-26 | Native report opens with a verdict (native app or ported website) and a 0 to 4 platform-conformance score | Read the report | Add it | judgement |

## Other approaches

- **Touch target size.** House: separate numbers per platform: a native app uses 44 pt on iOS and 48 dp on Android; a page uses the house floor (24 CSS px, 44 for primary touch actions). Another approach: one blended number for every platform; never right.
- **Platform idiom or one custom look.** House: conform to iOS and Material by default and carry the brand through them. Another approach: one coherent custom look with the same press scale on both platforms (a ripple then belongs only in a Material-styled app), right when the brief asks for a custom-designed cross-platform identity; the brief wins.
- **Easing.** House: the native tables in section 8.4 for Reanimated work; `dampingRatio: 1` for plain settles, 0.8 only for a drag release or a sheet with velocity; Material patterns on Android when the app is Material-styled; no bounce by reflex. Another approach: an exponential ease-out `(0.16, 1, 0.3, 1)` with springs avoided, right for an app that wants no spring character at all.
- **Animation duration.** House: the frequency gate decides whether something animates; 150 to 300 ms then applies to occasional interactions. Another approach: 150 to 300 ms for every micro-interaction, right only after the gate has said yes.
- **Brand type.** House: on iOS a brand face only in display moments, system fonts for body and controls; on Android a brand face themed through the scale with body, labels and controls kept legible. Another approach: the brand face for body text, right when the brief mandates it, with Dynamic Type or `sp` still honoured.
- **Icons.** House: the native symbol sets (SF Symbols, Material Symbols) on native platforms, never a web icon set on iOS; on pages, the house icon set. Another approach: Lucide or a vector-icon set in React Native, right for a cross-platform app whose brief asks for one family on both.
- **Verifying.** House: simulators and emulators for breadth, hardware for behaviour; state which produced the evidence; no verdict on feel from a simulator or Expo Go. Another approach: the simulator as the main test bed, right only for layout breadth.
- **Web-only tools on native.** House: skip the live-edit overlay and the web detector, and review against the platform rules in sections 2 to 8. Another approach: running the web detector anyway; never right, because an empty result reads as clean when it checked nothing.
