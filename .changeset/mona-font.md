---
"@kojaem/tokens": patch
"@kojaem/date-picker": patch
"@kojaem/top-navigation": patch
"@kojaem/mongmong": patch
---

Use the Figma font `MonaS12` (with system font fallbacks) for `typography.fontFamily` instead of overriding it with system fonts. Apps load the font file themselves. DatePicker calendar buttons and the TopNavigation text button no longer fall back to the browser default button font.
