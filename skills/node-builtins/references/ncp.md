---
package: ncp
builtin: fs.cp()
min-node-version: 22.3.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisescpsrc-dest-options
---

# ncp -> fs.cp()

Stable since Node 22.3.0. Added in 16.7.0 as experimental.
Docs: [fsPromises.cp()](https://nodejs.org/api/fs.html#fspromisescpsrc-dest-options)

```js
// before
import ncp from 'ncp';
ncp('assets', 'dist/assets', (err) => { /* ... */ });

// after
import { cp } from 'node:fs/promises';
await cp('assets', 'dist/assets', { recursive: true });
```

```json
"copy": "node -e \"fs.cpSync('assets', 'dist/assets', { recursive: true })\""
```

## Gotchas

- `recursive: true` is required for directories, otherwise `ERR_FS_EISDIR`.
- `clobber: false` becomes `force: false` (add `errorOnExist: true` to fail instead of skipping).
- `filter` must be a function `(src, dest) => boolean`. ncp also accepts a RegExp.
- No `limit` (concurrency) or `stopOnErr`.
- Same replacement for `cpy`, `cpx` and `copyfiles` when no glob patterns are involved. With globs combine `fs.glob()` and `cp()`.

## Keep ncp if

- Never.
