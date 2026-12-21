# Attribution

The files under `source/` are the [AndroidX](https://github.com/androidx/androidx)
Material3 Compose and `androidx.graphics.shapes` sources, copied unmodified from
the commit recorded in [`snapshot.json`](snapshot.json).

- Upstream: <https://github.com/androidx/androidx>, `androidx-main`, pinned commit in `snapshot.json` (`upstream.commitUrl`)
- Paths vendored: `compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3` → `source/androidx-material3`, `graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes` → `source/androidx-graphics-shapes`
- License: [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0), see [`source/LICENSE.txt`](source/LICENSE.txt); every vendored file carries its original copyright header
- Changes: none to the file contents. Only the directory layout is relabeled, two subtrees are selected instead of the whole repository, and generated indexes (`INDEX.md`, `snapshot.json`) are added alongside.
- Regenerate with `pnpm crawl source`; do not edit the vendored files by hand.

`SKILL.md`, `ATTRIBUTION.md`, and `INDEX.md`'s layout are this repository's own work and are
licensed under [`Apache-2.0`](source/LICENSE.txt), matching the vendored sources; everything
under `skills/material-implementation/` is Apache-2.0 only.

Android, AndroidX, Material Design, and Google are trademarks of Google LLC.
This mirror is not affiliated with or endorsed by Google.
