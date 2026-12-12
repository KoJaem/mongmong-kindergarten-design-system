# @kojaem/mongmong

## 0.0.12

### Patch Changes

- b2a6355: GridList columns use `minmax(0, 1fr)` so a long item label is cut with an ellipsis instead of widening its column and pushing the grid past the screen edge.
- Updated dependencies [b2a6355]
  - @kojaem/grid-list@0.1.5

## 0.0.11

### Patch Changes

- d6b742d: Match Figma dark mode: Modal title/description use `text.inversePrimary`/`text.inverseSecondary`, and the neutral weak Button label uses `text.inverseSecondary`, so they stay readable on their light backgrounds.
- f9278a5: Use the Figma font `MonaS12` (with system font fallbacks) for `typography.fontFamily` instead of overriding it with system fonts. Apps load the font file themselves. DatePicker calendar buttons and the TopNavigation text button no longer fall back to the browser default button font.
- Updated dependencies [d6b742d]
- Updated dependencies [f9278a5]
  - @kojaem/modal@0.1.4
  - @kojaem/button@1.1.3
  - @kojaem/tokens@0.2.2
  - @kojaem/date-picker@0.2.2
  - @kojaem/top-navigation@0.1.3
  - @kojaem/bottom-sheet@0.1.5
  - @kojaem/result@0.1.3
  - @kojaem/asset@0.1.2
  - @kojaem/card@0.1.3
  - @kojaem/checkbox@0.1.2
  - @kojaem/chip@0.1.4
  - @kojaem/grid-list@0.1.4
  - @kojaem/list-row@0.1.2
  - @kojaem/popover@0.2.2
  - @kojaem/tab-bar@0.1.3
  - @kojaem/text-field@0.2.3
  - @kojaem/toast@0.1.2

## 0.0.10

### Patch Changes

- 38d8481: Fix unreadable `TextField` text in the dark theme: the field background is light in both themes, so the value now uses `text.inversePrimary` and the placeholder `text.inverseTertiary`.
- Updated dependencies [38d8481]
  - @kojaem/text-field@0.2.2

## 0.0.9

### Patch Changes

- a085892: Dark theme `text.brand` now uses `Purple.400` (#8E87F7) to match the Figma `Text/Brand` variable in Dark mode (was `Purple.300` #6A62EA).
- Updated dependencies [a085892]
  - @kojaem/tokens@0.2.1
  - @kojaem/asset@0.1.1
  - @kojaem/bottom-sheet@0.1.4
  - @kojaem/button@1.1.2
  - @kojaem/card@0.1.2
  - @kojaem/checkbox@0.1.1
  - @kojaem/chip@0.1.3
  - @kojaem/date-picker@0.2.1
  - @kojaem/grid-list@0.1.3
  - @kojaem/list-row@0.1.1
  - @kojaem/modal@0.1.3
  - @kojaem/popover@0.2.1
  - @kojaem/result@0.1.2
  - @kojaem/tab-bar@0.1.2
  - @kojaem/text-field@0.2.1
  - @kojaem/toast@0.1.1
  - @kojaem/top-navigation@0.1.2

## 0.0.8

### Patch Changes

- 189c9fa: Close Figma design gaps: Popover `fixedWidth` prop (Figma `Fixed Width`, default `true`; `false` hugs content for `kind="popover"`); DatePicker `unit` prop (`"day" | "month"`, default `"day"`; `"month"` hides the wheel day column and `onChange` receives the 1st of the month); BottomSheet and Modal title/description preserve `\n` line breaks (`white-space: pre-line`); Chip selected label colors match Figma dark mode (fill → `background.default`, weak → `text.brand`). DatePicker wheel items use Figma inverse text tokens (`text.inverseTertiary`, selected `text.inverseSecondary`) and the calendar selected day uses `text.strong`.
- Updated dependencies [189c9fa]
  - @kojaem/popover@0.2.0
  - @kojaem/date-picker@0.2.0
  - @kojaem/bottom-sheet@0.1.3
  - @kojaem/modal@0.1.2
  - @kojaem/chip@0.1.2

## 0.0.7

### Patch Changes

- 6359348: Match Figma text tokens (Figma screens use the dark variable mode): Button brand fill → `text.strong`, brand weak → `text.brand`; BottomSheet and Popover title/description → `text.inversePrimary`/`text.inverseSecondary`; GridListItem label → `text.inverseSecondary`. Storybook now defaults to the dark theme with a toolbar toggle.
- b4a9f2d: Add `TextArea` (Figma Text Field / Box, Field Type=Text Area) with the same `label`, `helperText`, `error` props as `TextField`.
- Updated dependencies [6359348]
- Updated dependencies [b4a9f2d]
  - @kojaem/button@1.1.1
  - @kojaem/bottom-sheet@0.1.2
  - @kojaem/popover@0.1.2
  - @kojaem/grid-list@0.1.2
  - @kojaem/text-field@0.2.0
  - @kojaem/modal@0.1.1
  - @kojaem/result@0.1.1

## 0.0.6

### Patch Changes

- 6884ca8: Add Button `isFullWidth` option that stretches the button with horizontal `padding.2xl` inset.
- 6884ca8: Update TextField default background to a tinted surface (`#F4F4F9` + brand overlay) and drop the focus background swap; disabled still clears the overlay.
- Updated dependencies [6884ca8]
- Updated dependencies [6884ca8]
  - @kojaem/button@1.1.0
  - @kojaem/text-field@0.1.3
  - @kojaem/bottom-sheet@0.1.1
  - @kojaem/modal@0.1.1
  - @kojaem/result@0.1.1

## 0.0.5

### Patch Changes

- Updated dependencies [cd27b7f]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
- Updated dependencies [e8143dc]
- Updated dependencies [c9dc419]
- Updated dependencies [f5e2457]
- Updated dependencies [e8143dc]
- Updated dependencies [66cc9a7]
- Updated dependencies [169e028]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
- Updated dependencies [f5e2457]
  - @kojaem/bottom-sheet@0.1.1
  - @kojaem/modal@0.1.1
  - @kojaem/button@1.0.1
  - @kojaem/card@0.1.1
  - @kojaem/chip@0.1.1
  - @kojaem/date-picker@0.1.1
  - @kojaem/grid-list@0.1.1
  - @kojaem/popover@0.1.1
  - @kojaem/result@0.1.1
  - @kojaem/tab-bar@0.1.1
  - @kojaem/text-field@0.1.2
  - @kojaem/top-navigation@0.1.1

## 0.0.4

### Patch Changes

- 037bc48: styles.css 안 하위 패키지 import 경로에서 `~` prefix 제거. Tailwind v4 / Turbopack 등 최신 postcss 파서가 webpack tilde-alias 문법을 인식 못 해 `CssSyntaxError`로 빌드가 깨지던 문제 수정.

## 0.0.3

### Patch Changes

- ab87c85: Publish @kojaem/text-field (was skipped due to private: true) so @kojaem/mongmong installs successfully.
- Updated dependencies [ab87c85]
  - @kojaem/text-field@0.1.1

## 0.0.2

### Patch Changes

- a652930: Add Button component and design tokens build pipeline (light/dark themes).
- 218970d: Add TextField component (label, helperText, error states) matching the Figma "Text Field" spec.
- 9377bc6: Implement Asset, BottomSheet, Card, Checkbox, Chip, DatePicker, GridList (+ GridListItem),
  ListRow, Modal, Popover, Result, TabBar (+ TabBarItem), Toast, and TopNavigation components
  from the Figma design file, replacing their scaffolds. `@kojaem/mongmong` now re-exports all
  of them alongside Button and tokens.
- Updated dependencies [a652930]
- Updated dependencies [218970d]
- Updated dependencies [9377bc6]
- Updated dependencies [44e3033]
  - @kojaem/button@1.0.0
  - @kojaem/tokens@0.2.0
  - @kojaem/text-field@0.1.0
  - @kojaem/asset@0.1.0
  - @kojaem/bottom-sheet@0.1.0
  - @kojaem/card@0.1.0
  - @kojaem/checkbox@0.1.0
  - @kojaem/chip@0.1.0
  - @kojaem/date-picker@0.1.0
  - @kojaem/grid-list@0.1.0
  - @kojaem/list-row@0.1.0
  - @kojaem/modal@0.1.0
  - @kojaem/popover@0.1.0
  - @kojaem/result@0.1.0
  - @kojaem/tab-bar@0.1.0
  - @kojaem/toast@0.1.0
  - @kojaem/top-navigation@0.1.0
