---
package: jest
builtin: node:test
min-node-version: 20.0.0
stability: stable
docs: https://nodejs.org/api/test.html
---

# jest -> node:test

Stable since Node 20.0.0. Added in 18.0.0 / 16.17.0 as experimental.
Docs: [node:test](https://nodejs.org/api/test.html), [node:assert](https://nodejs.org/api/assert.html)

```js
// before (globals)
describe('sum', () => {
  it('adds', () => {
    expect(sum(1, 2)).toBe(3);
  });
});

// after                                   package.json: "test": "node --test"
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('sum', () => {
  it('adds', () => {
    assert.equal(sum(1, 2), 3);
  });
});
```

| Jest | Builtin |
|---|---|
| `toBe(x)` | `assert.equal(a, x)` |
| `toEqual(x)`, `toStrictEqual(x)` | `assert.deepEqual(a, x)` |
| `toMatchObject(x)` | `assert.partialDeepStrictEqual(a, x)` (22.17.0 / 24.0.0) |
| `toThrow()`, `rejects.toThrow()` | `assert.throws(fn)`, `await assert.rejects(promise)` |
| `jest.fn()`, `jest.spyOn(obj, 'm')` | `mock.fn()`, `mock.method(obj, 'm')` |
| `jest.useFakeTimers()` | `mock.timers.enable()` (stable since 23.1.0) |
| `toMatchSnapshot()` | `t.assert.snapshot(value)` (stable since 22.13.0 / 23.4.0) |
| `test.each(rows)` | a plain loop around `it()` |

## Gotchas

- No globals: import `describe`, `it`, hooks and `mock` from `node:test`.
- `toEqual` ignores `undefined` properties, `assert.deepEqual` does not.
- Module mocking (`jest.mock()`) needs `mock.module()` behind `--experimental-test-module-mocks` (early development).
- Coverage needs `--experimental-test-coverage` (experimental). `node --test --watch` is experimental until 26.14.0.
- No transforms (Babel, ts-jest), `moduleNameMapper` or jsdom environment.
- Discovery differs: `*.test.js`, `*-test.js`, `*_test.js`, `test-*.js` and everything under `test/`. `__tests__` folders are not found: pass globs, for example `node --test "src/**/__tests__/*.js"` (glob arguments need 21.0.0).

## Keep jest if

- Tests rely on `jest.mock()`, jsdom or React component testing.
- Stable coverage thresholds are required in CI.
