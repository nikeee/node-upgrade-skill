---
package: fast-glob
builtin: fs.glob()
min-node-version: 22.17.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesglobpattern-options
---

# fast-glob -> fs.glob()

Stable since Node 22.17.0 (24.x: 24.0.0). Added in 22.0.0 as experimental.
Docs: [fsPromises.glob()](https://nodejs.org/api/fs.html#fspromisesglobpattern-options)

```js
// before
import fg from 'fast-glob';
const files = await fg(['src/**/*.ts', '!**/*.d.ts']);

// after
import { glob } from 'node:fs/promises';
const files = await Array.fromAsync(glob('src/**/*.ts', { exclude: ['**/*.d.ts'] }));
```

## Gotchas

- Negated patterns (`'!**/*.d.ts'`) in the pattern list are silently ignored. Move them to `exclude` (glob patterns in `exclude` need 22.14.0).
- fast-glob returns files only. `fs.glob()` also returns matching directories: filter with `withFileTypes: true` and `entry.isFile()`.
- The result is an async iterator. `fg.sync()` becomes `globSync()` from `node:fs`, `fg.stream()` becomes the iterator itself.
- No `dot`, `absolute`, `onlyFiles`, `deep`, `ignore`, `caseSensitiveMatch`, `stats`. Dotfiles are never matched by `*` or `**`.
- Same replacement for `globby` (which adds `.gitignore` support, not available in the builtin) and `tiny-glob`.

## Keep fast-glob if

- Those options are used, or `.gitignore` handling is needed.
