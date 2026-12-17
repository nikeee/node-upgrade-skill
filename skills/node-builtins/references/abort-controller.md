---
package: abort-controller
builtin: AbortController
min-node-version: 15.4.0
stability: stable
docs: https://nodejs.org/api/globals.html#class-abortcontroller
---

# abort-controller -> AbortController

Stable since Node 15.4.0. Added in 15.0.0 / 14.17.0 as experimental.
Docs: [AbortController](https://nodejs.org/api/globals.html#class-abortcontroller)

```js
// before
import AbortController from 'abort-controller';

// after: delete the import, AbortController and AbortSignal are globals
const controller = new AbortController();
```

## Gotchas

- Also builtin: `AbortSignal.timeout(ms)` (17.3.0 / 16.14.0) and `AbortSignal.any([a, b])` (20.3.0 / 18.17.0). They replace most hand-written timeout wiring.
- Same replacement for `node-abort-controller`.

## Keep abort-controller if

- Never. It is a pure polyfill.
