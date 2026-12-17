---
package: sqlite3
builtin: node:sqlite
min-node-version: 24.15.0
stability: release-candidate
docs: https://nodejs.org/api/sqlite.html
---

# sqlite3 -> node:sqlite

Not stable yet. Release candidate since Node 24.15.0 (25.x: 25.7.0). Usable without a flag since 22.13.0 / 23.4.0, but under active development there and with an `ExperimentalWarning`. Added in 22.5.0.
Docs: [node:sqlite](https://nodejs.org/api/sqlite.html)

```js
// before (asynchronous callbacks)
import sqlite3 from 'sqlite3';
const db = new sqlite3.Database('app.db');
db.all('SELECT * FROM notes WHERE id > ?', [1], (err, rows) => { /* ... */ });
db.run('INSERT INTO notes (body) VALUES (?)', ['hi'], function () { this.lastID; });

// after (synchronous)
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('app.db');
const rows = db.prepare('SELECT * FROM notes WHERE id > ?').all(1);
const { lastInsertRowid } = db.prepare('INSERT INTO notes (body) VALUES (?)').run('hi');
```

## Gotchas

- `node:sqlite` is synchronous only: a query blocks the event loop while it runs. sqlite3 runs queries on a thread pool. Fine for CLIs and small services, a risk for slow queries in a busy server.
- Errors are thrown instead of passed to a callback. `this.lastID` and `this.changes` become the return value of `run()`.
- `db.serialize()` and `db.parallelize()` are no longer needed.
- Rows are objects with a `null` prototype.
- The `node:` prefix is required.

## Keep sqlite3 if

- The project needs a stable API, runs on Node below 24.15.0, or runs long queries that must not block.
