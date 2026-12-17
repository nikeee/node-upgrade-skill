---
package: pify
builtin: util.promisify()
min-node-version: 8.0.0
stability: stable
docs: https://nodejs.org/api/util.html#utilpromisifyoriginal
---

# pify -> util.promisify()

Stable since Node 8.0.0.
Docs: [util.promisify()](https://nodejs.org/api/util.html#utilpromisifyoriginal)

```js
// before
import pify from 'pify';
const data = await pify(fs.readFile)(path, 'utf8');

// after: most core modules ship a promise API
import { readFile } from 'node:fs/promises';
const data = await readFile(path, 'utf8');

// after, for other callback functions
import { promisify } from 'node:util';
const result = await promisify(legacyFunction)(arg);
```

## Gotchas

- Prefer the builtin promise APIs: `node:fs/promises`, `node:dns/promises`, `node:timers/promises`, `node:stream/promises`, `node:readline/promises`.
- `promisify()` takes a single function. There is no whole-module mode (`pify(fs)`), `multiArgs`, `include` or `exclude`.
- Methods lose `this`: `promisify(obj.method).bind(obj)`.
- `promisify(child_process.exec)` resolves with `{ stdout, stderr }`.
- Same replacement for `es6-promisify`, `util.promisify` (the polyfill), `thenify`, `mz` and bluebird's `promisify()`.

## Keep pify if

- Whole objects are promisified dynamically and listing the functions is not practical.
