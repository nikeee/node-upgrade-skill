---
package: tmp
builtin: fs.mkdtemp()
min-node-version: 10.0.0
stability: stable
docs: https://nodejs.org/api/fs.html#fspromisesmkdtempprefix-options
---

# tmp -> fs.mkdtemp()

Promise version stable since Node 10.0.0 (callback version since 5.10.0).
Docs: [fsPromises.mkdtemp()](https://nodejs.org/api/fs.html#fspromisesmkdtempprefix-options)

```js
// before
import tmp from 'tmp';
const dir = tmp.dirSync({ unsafeCleanup: true });
// ... use dir.name ...
dir.removeCallback();

// after
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dir = await mkdtemp(join(tmpdir(), 'myapp-'));
try {
  // ... use dir ...
} finally {
  await rm(dir, { recursive: true, force: true });
}
```

## Gotchas

- The prefix must contain the full path (`join(tmpdir(), 'myapp-')`). Six random characters are appended.
- No cleanup on process exit (`tmp.setGracefulCleanup()`): remove the directory in `finally`.
- No helper for temporary files (`tmp.file()`): create a directory and a file inside it.
- `mkdtempDisposable()` from `node:fs/promises` (24.4.0) with `await using` removes the directory automatically.
- Same replacement for `tempy`, `temp` and `tmp-promise`.

## Keep tmp if

- Cleanup on exit must also cover crashes and signals.
