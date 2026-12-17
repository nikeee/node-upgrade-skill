---
package: deep-equal
builtin: util.isDeepStrictEqual()
min-node-version: 9.0.0
stability: stable
docs: https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options
---

# deep-equal -> util.isDeepStrictEqual()

Stable since Node 9.0.0.
Docs: [util.isDeepStrictEqual()](https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options)

```js
// before
import deepEqual from 'deep-equal';
deepEqual(a, b, { strict: true });

// after
import { isDeepStrictEqual } from 'node:util';
isDeepStrictEqual(a, b);
```

## Gotchas

- deep-equal is loose by default (`1` equals `'1'`). Calls without `{ strict: true }` change behavior. There is no loose builtin that returns a boolean.
- The builtin is strict about details: `0` and `-0` differ, `NaN` equals `NaN`, prototypes must match, `{ a: undefined }` differs from `{}`.
- Same replacement for `fast-deep-equal` and `dequal`.

## Keep deep-equal if

- The code depends on loose comparison.
