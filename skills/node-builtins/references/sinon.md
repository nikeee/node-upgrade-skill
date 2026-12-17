---
package: sinon
builtin: node:test mock
min-node-version: 20.0.0
stability: stable
docs: https://nodejs.org/api/test.html#mocking
---

# sinon -> node:test mock

Stable since Node 20.0.0 together with the test runner. Timer mocking is stable since 23.1.0 (experimental in 20.x and 22.x).
Docs: [mocking](https://nodejs.org/api/test.html#mocking)

```js
import { mock } from 'node:test';
```

| sinon | node:test |
|---|---|
| `sinon.spy()`, `sinon.stub().returns(1)` | `mock.fn()`, `mock.fn(() => 1)` |
| `sinon.stub(obj, 'method').returns(1)` | `mock.method(obj, 'method', () => 1)` |
| `spy.callCount` | `fn.mock.callCount()` |
| `spy.firstCall.args` | `fn.mock.calls[0].arguments` |
| `stub.onFirstCall().returns(1)` | `fn.mock.mockImplementationOnce(() => 1)` |
| `sinon.restore()` | `mock.restoreAll()` |
| `sinon.useFakeTimers()`, `clock.tick(ms)` | `mock.timers.enable()`, `mock.timers.tick(ms)` |

## Gotchas

- Inside a test use `t.mock` instead of the global `mock`: everything is restored when the test ends.
- No matchers (`calledWith`, `sinon.match`) and no `sinon.assert`: assert on `fn.mock.calls` with `node:assert`.
- No fake XHR or fake server.
- Module mocking (`mock.module()`) needs `--experimental-test-module-mocks`.

## Keep sinon if

- The suite stays on another test runner, or relies on matchers and sandboxes.
