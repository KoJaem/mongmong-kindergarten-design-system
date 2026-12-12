---
"@kojaem/grid-list": patch
"@kojaem/mongmong": patch
---

GridList columns use `minmax(0, 1fr)` so a long item label is cut with an ellipsis instead of widening its column and pushing the grid past the screen edge.
