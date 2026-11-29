# @kojaem/tokens

## 0.2.2

### Patch Changes

- f9278a5: Use the Figma font `MonaS12` (with system font fallbacks) for `typography.fontFamily` instead of overriding it with system fonts. Apps load the font file themselves. DatePicker calendar buttons and the TopNavigation text button no longer fall back to the browser default button font.

## 0.2.1

### Patch Changes

- a085892: Dark theme `text.brand` now uses `Purple.400` (#8E87F7) to match the Figma `Text/Brand` variable in Dark mode (was `Purple.300` #6A62EA).

## 0.2.0

### Minor Changes

- a652930: Add Button component and design tokens build pipeline (light/dark themes).
