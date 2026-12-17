---
package: del
builtin: fs.glob() + fs.rm()
min-node-version: 22.17.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesrmpath-options
---

# del -> fs.glob() + fs.rm()

`fs.glob()` is stable since Node 22.17.0 (24.x: 24.0.0). Without glob patterns only `fs.rm()` is needed (14.14.0).
Docs: [fs.rm()](https://nodejs.org/api/fs.html#fspromisesrmpath-options), [fs.glob()](https://nodejs.org/api/fs.html#fspromisesglobpattern-options)

```js
// before
import { deleteAsync } from 'del';
await deleteAsync(['dist/**/*.map', '!dist/keep.map']);

// after
import { glob, rm } from 'node:fs/promises';
for await (const file of glob('dist/**/*.map', { exclude: ['dist/keep.map'] })) {
  await rm(file, { recursive: true, force: true });
}
```

## Gotchas

- Negated patterns (`'!dist/keep.map'`) are not supported in the pattern list. Move them to `exclude`.
- del refuses to delete the working directory or anything outside it unless `force` is set. `fs.rm()` has no such guard.
- No `dryRun`, and no list of deleted paths is returned.
- Dotfiles are not matched by `*` or `**`.

## Keep del if

- Its safety guard or `dryRun` matters.
