---
package: rimraf
builtin: fs.rm()
min-node-version: 14.14.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesrmpath-options
---

# rimraf -> fs.rm()

Stable since Node 14.14.0.
Docs: [fsPromises.rm()](https://nodejs.org/api/fs.html#fspromisesrmpath-options)

```js
// before
import { rimraf } from 'rimraf';
await rimraf('dist');

// after
import { rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
```

```json
"clean": "node -e \"fs.rmSync('dist', { recursive: true, force: true })\""
```

## Gotchas

- Both options are needed: without `recursive` a directory throws `ERR_FS_EISDIR`, without `force` a missing path throws `ENOENT`.
- In `node -e` the core modules are predefined, so `fs` needs no `require`.
- One path per call, no glob patterns. For `rimraf --glob 'dist/**/*.map'` combine with `fs.glob()` (see [del.md](del.md)).
- Windows `EBUSY` / `EPERM` retries are off by default: set `maxRetries` and `retryDelay`.
- Do not use `fs.rmdir(path, { recursive: true })`. The option was removed in Node 25.0.0.

## Keep rimraf if

- Its CLI is used with glob patterns in many scripts.
