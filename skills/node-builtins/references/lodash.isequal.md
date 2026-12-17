---
package: lodash.isequal
builtin: util.isDeepStrictEqual()
min-node-version: 9.0.0
stability: stable
docs: https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options
---

# lodash.isequal -> util.isDeepStrictEqual()

Stable since Node 9.0.0. The `lodash.isequal` package is deprecated on npm.
Docs: [util.isDeepStrictEqual()](https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options)

```js
// before
import isEqual from 'lodash.isequal';
isEqual(a, b);

// after
import { isDeepStrictEqual } from 'node:util';
isDeepStrictEqual(a, b);
```

## Gotchas

- The builtin is stricter in edge cases: `0` and `-0` differ (lodash treats them as equal), and prototypes must match.
- Both treat `NaN` as equal to `NaN` and `{ a: undefined }` as different from `{}`.

## Keep lodash.isequal if

- Never, unless the `-0` or prototype edge cases matter.
