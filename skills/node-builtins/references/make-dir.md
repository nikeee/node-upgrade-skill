---
package: make-dir
builtin: fs.mkdir()
min-node-version: 10.12.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesmkdirpath-options
---

# make-dir -> fs.mkdir()

The `recursive` option is stable since Node 10.12.0.
Docs: [fsPromises.mkdir()](https://nodejs.org/api/fs.html#fspromisesmkdirpath-options)

```js
// before
import { makeDirectory } from 'make-dir';
await makeDirectory('build/assets/images');

// after
import { mkdir } from 'node:fs/promises';
await mkdir('build/assets/images', { recursive: true });
```

## Gotchas

- `mkdir()` resolves with the first directory it had to create, or `undefined` when everything existed. Do not use the return value as the target path.
- `makeDirectorySync()` becomes `mkdirSync()` from `node:fs`.

## Keep make-dir if

- Never.
