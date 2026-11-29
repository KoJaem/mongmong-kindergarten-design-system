# @kojaem/chip

## 0.1.4

### Patch Changes

- Updated dependencies [f9278a5]
  - @kojaem/tokens@0.2.2

## 0.1.3

### Patch Changes

- Updated dependencies [a085892]
  - @kojaem/tokens@0.2.1

## 0.1.2

### Patch Changes

- 189c9fa: Close Figma design gaps: Popover `fixedWidth` prop (Figma `Fixed Width`, default `true`; `false` hugs content for `kind="popover"`); DatePicker `unit` prop (`"day" | "month"`, default `"day"`; `"month"` hides the wheel day column and `onChange` receives the 1st of the month); BottomSheet and Modal title/description preserve `\n` line breaks (`white-space: pre-line`); Chip selected label colors match Figma dark mode (fill → `background.default`, weak → `text.brand`). DatePicker wheel items use Figma inverse text tokens (`text.inverseTertiary`, selected `text.inverseSecondary`) and the calendar selected day uses `text.strong`.

## 0.1.1

### Patch Changes

- f5e2457: Fix the notification dot to match Figma: it's now a 6px badge absolutely positioned at the chip's top-right corner instead of an inline 8px dot that stretched the chip's width. (Figma audit otherwise confirmed the existing fill/weak/selected/action color logic already matches the design exactly.)
- e8143dc: Fix invisible text on `kind="select" selected variant="weak"` chips: used `text.brand` (#f9f8ff, near-white) on the near-white `fill.brandWeak` background — same bug found in `@kojaem/button`'s weak variant. Switched to `text.brandWeak`, the readable purple Figma actually shows for this state.
- 66cc9a7: Add a `wrap` prop matching Figma's `Wrap` property axis — the label was previously always forced to `white-space: nowrap` with no way to opt into wrapping.

## 0.1.0

### Minor Changes

- 9377bc6: Implement Asset, BottomSheet, Card, Checkbox, Chip, DatePicker, GridList (+ GridListItem),
  ListRow, Modal, Popover, Result, TabBar (+ TabBarItem), Toast, and TopNavigation components
  from the Figma design file, replacing their scaffolds. `@kojaem/mongmong` now re-exports all
  of them alongside Button and tokens.

### Patch Changes

- Updated dependencies [a652930]
  - @kojaem/tokens@0.2.0
