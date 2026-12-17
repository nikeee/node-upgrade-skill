---
package: fs-extra
builtin: node:fs/promises
min-node-version: 22.3.0
stability: stable
docs: https://nodejs.org/api/fs.html#promises-api
---

# fs-extra -> node:fs/promises

Min version 22.3.0 comes from `fs.cp()` (stable there, added in 16.7.0). Everything else below is stable since 14.14.0 or earlier.
Docs: [fs promises API](https://nodejs.org/api/fs.html#promises-api)

| fs-extra | node:fs/promises |
|---|---|
| `copy(src, dest)` | `cp(src, dest, { recursive: true })` |
| `remove(path)` | `rm(path, { recursive: true, force: true })` |
| `ensureDir(path)`, `mkdirp(path)` | `mkdir(path, { recursive: true })` |
| `emptyDir(path)` | `rm(...)` then `mkdir(...)` |
| `move(src, dest)` | `rename(src, dest)` |
| `pathExists(path)` | `access(path).then(() => true, () => false)` |
| `readJson(path)` | `JSON.parse(await readFile(path, 'utf8'))` |
| `writeJson(path, obj, { spaces: 2 })` | `writeFile(path, JSON.stringify(obj, null, 2) + '\n')` |
| `outputFile(path, data)` | `mkdir(dirname(path), { recursive: true })` then `writeFile(path, data)` |

## Gotchas

- fs-extra re-exports all of `fs` with promise support. `import fs from 'fs-extra'` plus `fs.readFile()` becomes `node:fs/promises`.
- `cp()` on a directory without `recursive: true` throws `ERR_FS_EISDIR`.
- `rename()` fails with `EXDEV` across filesystems, where `move()` falls back to copy and delete.

## Keep fs-extra if

- `move()` across devices or the symlink helpers (`ensureSymlink`, `ensureLink`) are used.
