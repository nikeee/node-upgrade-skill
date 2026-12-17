---
package: glob
builtin: fs.glob()
min-node-version: 22.17.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesglobpattern-options
---

# glob -> fs.glob()

Stable since Node 22.17.0 (24.x: 24.0.0). Added in 22.0.0 as experimental.
Docs: [fsPromises.glob()](https://nodejs.org/api/fs.html#fspromisesglobpattern-options)

```js
// before
import { glob } from 'glob';
const files = await glob('src/**/*.js', { ignore: 'src/**/*.test.js' });

// after
import { glob } from 'node:fs/promises';
const files = await Array.fromAsync(glob('src/**/*.js', { exclude: ['src/**/*.test.js'] }));
```

## Gotchas

- `glob()` from `node:fs/promises` returns an async iterator, not a promise of an array. Use `Array.fromAsync()` or `for await`. `globSync()` from `node:fs` returns an array.
- `ignore` is called `exclude`. Glob patterns in `exclude` need 22.14.0 / 23.7.0.
- Options are limited to `cwd`, `exclude`, `withFileTypes`, plus `followSymlinks` (24.16.0 / 26.1.0) and `maxDepth` (26.9.0). No `dot`, `nodir`, `absolute`, `nocase`.
- Dotfiles and dot-directories are never matched by `*` or `**` (glob's `dot: false`). Name them explicitly, for example `**/.*`.
- Directories are part of the result. For files only use `withFileTypes: true` and filter on `entry.isFile()`.

## Keep glob if

- `dot`, `nodir`, `absolute` or `nocase` are used.
- The `glob` CLI is called from npm scripts.
