---
package: mocha
builtin: node:test
min-node-version: 20.0.0
stability: stable
docs: https://nodejs.org/api/test.html
---

# mocha -> node:test

Stable since Node 20.0.0. Added in 18.0.0 / 16.17.0 as experimental.
Docs: [node:test](https://nodejs.org/api/test.html)

```js
// before: describe, it, before, after are globals
// after: import them, the test bodies stay             package.json: "test": "node --test"
import { describe, it, before, after, beforeEach, afterEach } from 'node:test';
```

## Gotchas

- Codemod: `npx codemod @nodejs/mocha-to-node-test-runner`.
- `this.timeout(500)` becomes an option: `it('name', { timeout: 500 }, fn)`. `this.skip()` becomes `t.skip()`. There is no `this.retries()`.
- The `done` callback is the second parameter: `it('name', (t, done) => { ... })`.
- `.mocharc.*` is ignored. `--grep` becomes `--test-name-pattern`, `spec` globs become arguments (`node --test "test/**/*.spec.js"`, glob arguments need 21.0.0), `--require` stays a Node flag.
- Discovery differs: `*.test.js`, `*-test.js`, `*_test.js`, `test-*.js` and everything under `test/`. `*.spec.js` outside `test/` is not found by default.
- Every test file runs in its own process, so state shared between files through globals is gone.
- Mocha has no assertions: an existing `chai` setup keeps working, or see [chai.md](chai.md).

## Keep mocha if

- Tests run in browsers, or custom reporters and plugins are required.
