---
package: lodash.clonedeep
builtin: structuredClone()
min-node-version: 17.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#structuredclonevalue-options
---

# lodash.clonedeep -> structuredClone()

Stable since Node 17.0.0.
Docs: [structuredClone()](https://nodejs.org/api/globals.html#structuredclonevalue-options)

```js
// before
import cloneDeep from 'lodash.clonedeep';
const copy = cloneDeep(value);

// after: structuredClone is a global
const copy = structuredClone(value);
```

## Gotchas

- Functions anywhere in the value throw a `DataCloneError`. lodash keeps nested functions by reference.
- Class instances come back as plain objects: the prototype, getters and methods are lost. lodash keeps the prototype.
- Symbol-keyed properties are dropped.
- `Date`, `RegExp`, `Map`, `Set`, typed arrays, `Error` and circular references are handled.
- Same replacement for `clone`, `clone-deep` and `rfdc`.

## Keep lodash.clonedeep if

- Cloned values contain functions or class instances.
