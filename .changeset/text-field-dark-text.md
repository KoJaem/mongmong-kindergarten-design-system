---
"@kojaem/text-field": patch
"@kojaem/mongmong": patch
---

Fix unreadable `TextField` text in the dark theme: the field background is light in both themes, so the value now uses `text.inversePrimary` and the placeholder `text.inverseTertiary`.
