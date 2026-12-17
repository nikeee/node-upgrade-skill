---
package: ws
builtin: WebSocket
min-node-version: 22.4.0
stability: stable
docs: https://nodejs.org/api/globals.html#class-websocket
---

# ws -> WebSocket (client only)

Stable since Node 22.4.0. Available without a flag since 22.0.0. Added in 20.10.0 / 21.0.0 behind `--experimental-websocket`.
Docs: [WebSocket](https://nodejs.org/api/globals.html#class-websocket)

```js
// before
import WebSocket from 'ws';
const ws = new WebSocket(url);
ws.on('open', () => ws.send('hi'));
ws.on('message', (data) => console.log(data.toString()));

// after: no import, WebSocket is a global
const ws = new WebSocket(url);
ws.addEventListener('open', () => ws.send('hi'));
ws.addEventListener('message', (event) => console.log(event.data));
```

## Gotchas

- Client only. There is no `WebSocketServer`: servers keep `ws`.
- Browser API instead of `EventEmitter`: `on('message', (data, isBinary) => ...)` becomes `addEventListener('message', (event) => ...)`. Text frames arrive as strings, binary frames as `Blob` unless `ws.binaryType = 'arraybuffer'`.
- No `ping()`, `pong()`, `terminate()` and no `'ping'` / `'pong'` events.
- The standard constructor takes `(url, protocols)`: no `headers`, `agent`, `perMessageDeflate` or `maxPayload` options.

## Keep ws if

- The code accepts connections, or needs custom headers, ping/pong heartbeats or `createWebSocketStream()`.
