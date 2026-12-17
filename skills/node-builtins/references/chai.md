---
package: chai
builtin: node:assert/strict
min-node-version: 15.0.0
stability: stable
docs: https://nodejs.org/api/assert.html#strict-assertion-mode
---

# chai -> node:assert/strict

Stable. `node:assert/strict` is importable since Node 15.0.0 (before that: `require('assert').strict`, 9.9.0).
Docs: [strict assertion mode](https://nodejs.org/api/assert.html#strict-assertion-mode)

```js
import assert from 'node:assert/strict';
```

| chai | node:assert/strict |
|---|---|
| `expect(a).to.equal(b)` | `assert.equal(a, b)` |
| `expect(a).to.deep.equal(b)`, `.eql(b)` | `assert.deepEqual(a, b)` |
| `expect(a).to.be.ok` | `assert.ok(a)` |
| `expect(fn).to.throw(TypeError)` | `assert.throws(fn, TypeError)` |
| `expect(s).to.match(/re/)` | `assert.match(s, /re/)` |
| `expect(a).to.include(x)` | `assert.ok(a.includes(x))` |
| `expect(a).to.have.lengthOf(n)` | `assert.equal(a.length, n)` |
| `expect(o).to.deep.include({ k: 1 })` | `assert.partialDeepStrictEqual(o, { k: 1 })` (22.17.0 / 24.0.0) |
| chai-as-promised `.to.be.rejectedWith(Err)` | `await assert.rejects(promise, Err)` |

## Gotchas

- Import the `strict` variant. Plain `node:assert` makes `equal` and `deepEqual` use loose `==`.
- `assert.deepEqual` in strict mode also compares prototypes: a class instance never equals a plain object.
- There is no chainable language (`.not`, `.and`, `.all.keys`). Negations have their own functions: `notEqual`, `notDeepEqual`, `doesNotThrow`, `doesNotMatch`.

## Keep chai if

- Plugins such as chai-http or sinon-chai carry much of the test suite.
- The BDD style is a team requirement.
