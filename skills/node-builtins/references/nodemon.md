---
package: nodemon
builtin: node --watch
min-node-version: 20.13.0
stability: stable
docs: https://nodejs.org/api/cli.html#--watch
---

# nodemon -> node --watch

Stable since Node 20.13.0 and 22.0.0 (never stable in 21.x). Added in 16.19.0 / 18.11.0 as experimental.
Docs: [--watch](https://nodejs.org/api/cli.html#--watch), [--watch-path](https://nodejs.org/api/cli.html#--watch-path)

```json
// before
"dev": "nodemon src/server.js"

// after
"dev": "node --watch src/server.js"
```

## Gotchas

- Only the entry file and the modules it imports are watched. Files read at runtime (`.env`, JSON, templates) need `--watch-path=./config`.
- `--watch-path` switches off the tracking of imported modules, so list the source directory too: `--watch-path=./src --watch-path=./config`.
- `nodemon.json` and `nodemonConfig` are ignored: no `ext`, `ignore`, `delay`, `exec`, and no manual `rs` restart.
- The console is cleared on restart. Use `--watch-preserve-output` to keep it.
- `--watch` is ignored together with `node --run`. Put the flag inside the script.

## Keep nodemon if

- It runs non-Node commands (`--exec`), or extension filters, ignore patterns or restart delays are needed.
