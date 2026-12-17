---
package: mkdirp
builtin: fs.mkdir()
min-node-version: 10.12.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesmkdirpath-options
---

# mkdirp -> fs.mkdir()

The `recursive` option is stable since Node 10.12.0.
Docs: [fsPromises.mkdir()](https://nodejs.org/api/fs.html#fspromisesmkdirpath-options)

```js
// before
import { mkdirp } from 'mkdirp';
await mkdirp('build/assets/images');

// after
import { mkdir } from 'node:fs/promises';
await mkdir('build/assets/images', { recursive: true });
```

```json
"prebuild": "node -e \"fs.mkdirSync('dist', { recursive: true })\""
```

## Gotchas

- No error when the directory exists. Like mkdirp, the call resolves with the first directory created or `undefined`.
- `mkdirp.sync()` becomes `mkdirSync()` from `node:fs`.
- The `mkdirp` CLI in npm scripts becomes the `node -e` one-liner above (`fs` is predefined in `node -e`).

## Keep mkdirp if

- Never.
