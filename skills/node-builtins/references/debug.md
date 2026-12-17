---
package: debug
builtin: util.debuglog()
min-node-version: 0.11.3
stability: stable
docs: https://nodejs.org/api/util.html#utildebuglogsection-callback
---

# debug -> util.debuglog()

Stable since Node 0.11.3.
Docs: [util.debuglog()](https://nodejs.org/api/util.html#utildebuglogsection-callback)

```js
// before                                  DEBUG=app:* node app.js
import createDebug from 'debug';
const debug = createDebug('app:db');
debug('query took %d ms', ms);

// after                                   NODE_DEBUG=app:* node app.js
import { debuglog } from 'node:util';
const debug = debuglog('app:db');
debug('query took %d ms', ms);
```

## Gotchas

- The environment variable is `NODE_DEBUG`, not `DEBUG`. Update docs, scripts and deployment config. Wildcards (`app:*`) and comma lists work.
- `NODE_DEBUG` is read at process start. There is no `debug.enable()` at runtime.
- Output goes to stderr as `APP:DB 12345: message` (upper-cased section and pid). No colors, no millisecond diff, no `debug.extend()`.
- `NODE_DEBUG` also switches on Node's own sections (`http`, `net`, `module`), so pick section names that do not collide.

## Keep debug if

- The package is a library whose users expect `DEBUG=...`.
- The code also runs in browsers.
