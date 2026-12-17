---
package: recursive-readdir
builtin: fs.readdir()
min-node-version: 18.17.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesreaddirpath-options
---

# recursive-readdir -> fs.readdir()

The `recursive` option is stable since Node 18.17.0 and 20.1.0 (not available in 19.x).
Docs: [fsPromises.readdir()](https://nodejs.org/api/fs.html#fspromisesreaddirpath-options)

```js
// before
import recursive from 'recursive-readdir';
const files = await recursive('src'); // files only: ['src/a.js', 'src/b/c.js']

// after: names relative to 'src', directories included: ['a.js', 'b', 'b/c.js']
import { readdir } from 'node:fs/promises';
const names = await readdir('src', { recursive: true });

// after: files only, like recursive-readdir
import { join } from 'node:path';
const entries = await readdir('src', { recursive: true, withFileTypes: true });
const files = entries
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));
```

## Gotchas

- `entry.parentPath` is stable since 22.17.0 / 24.0.0 (added in 18.20.0 / 20.12.0 as experimental).
- The ignore list (second argument) has no equivalent: filter the result, or use `fs.glob()` with `exclude` (see [glob.md](glob.md)).
- Symlinked directories are not followed.
- Same replacement for `klaw`, `walkdir` and `readdirp`.

## Keep recursive-readdir if

- Never.
